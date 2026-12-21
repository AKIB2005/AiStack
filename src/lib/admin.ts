import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getSessionCookie } from "better-auth/cookies";
import { auth } from "./auth";
import { pool } from "./db-pool";
import { isAdminUser } from "./admin-identity";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

async function currentAdmin(): Promise<AdminUser | null> {
  const h = await headers();
  if (!getSessionCookie(h)) return null;
  const session = await auth.api.getSession({ headers: h });
  const user = session?.user as (AdminUser & { role?: string | null }) | undefined;
  return isAdminUser(user) && user ? { id: user.id, name: user.name, email: user.email, image: user.image } : null;
}

/* ---------- PIN ---------- */

/**
 * The panel needs the admin's account AND a PIN (env ADMIN_PIN). A correct PIN
 * sets a signed, httpOnly cookie for 12 hours, bound to the admin's user id.
 * Without ADMIN_PIN set, the panel stays locked.
 */
export const PIN_COOKIE = "aistack_admin_pin";
export const PIN_HOURS = 12;
export const PIN_MAX_TRIES = 5;
export const PIN_LOCK_MINUTES = 15;

function sign(value: string) {
  return createHmac("sha256", `${process.env.BETTER_AUTH_SECRET ?? ""}:admin-pin`).update(value).digest("base64url");
}

export function pinToken(userId: string) {
  const exp = Date.now() + PIN_HOURS * 3_600_000;
  return `${exp}.${sign(`${userId}.${exp}`)}`;
}

async function pinUnlocked(userId: string) {
  const raw = (await cookies()).get(PIN_COOKIE)?.value ?? "";
  const [exp, sig] = raw.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const want = Buffer.from(sign(`${userId}.${exp}`));
  const got = Buffer.from(sig);
  return want.length === got.length && timingSafeEqual(want, got);
}

/** Constant-time PIN comparison. Always false when ADMIN_PIN is not set. */
export function pinMatches(pin: string) {
  const expected = process.env.ADMIN_PIN ?? "";
  if (!expected) return false;
  const a = createHmac("sha256", "pin").update(pin).digest();
  const b = createHmac("sha256", "pin").update(expected).digest();
  return timingSafeEqual(a, b);
}

/** Failed PIN attempts in the lock window, from the audit log (shared by every server instance). */
export async function recentPinFailures(userId: string) {
  const { rows } = await pool.query<{ n: number; last: string | null }>(
    `select count(*)::int as n, max(created_at) as last from admin_audit
     where actor_id = $1 and action = 'admin.pin-failed' and created_at > now() - make_interval(mins => $2)
       and created_at > coalesce((select max(created_at) from admin_audit where actor_id = $1 and action = 'admin.pin-ok'), 'epoch')`,
    [userId, PIN_LOCK_MINUTES],
  );
  return rows[0];
}

/** The signed-in admin account, PIN or not. Used only by the unlock page. */
export async function requireAdminAccount(): Promise<AdminUser> {
  const admin = await currentAdmin();
  if (!admin) notFound();
  return admin;
}

/** For admin pages: the signed-in admin with the PIN entered; others get a 404, a missing PIN goes to the unlock page. */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await currentAdmin();
  if (!admin) notFound();
  if (!(await pinUnlocked(admin.id))) redirect("/admin/unlock");
  return admin;
}

/** For server actions and admin route handlers: throws unless the caller is an admin who entered the PIN. */
export async function assertAdmin(): Promise<AdminUser> {
  const admin = await currentAdmin();
  if (!admin || !(await pinUnlocked(admin.id))) throw new Error("Admins only.");
  return admin;
}

/** Records one admin change in admin_audit. */
export async function audit(actor: AdminUser, action: string, target: string | null, meta: Record<string, unknown> = {}) {
  await pool.query(`insert into admin_audit (actor_id, action, target, meta) values ($1, $2, $3, $4)`, [actor.id, action, target, JSON.stringify(meta)]);
}

/** Runs a query and returns its rows. Admin pages only. */
export async function rows<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  return (await pool.query(sql, params)).rows as T[];
}

export async function one<T>(sql: string, params: unknown[] = []): Promise<T> {
  return (await rows<T>(sql, params))[0];
}
