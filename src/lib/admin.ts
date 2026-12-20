import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getSessionCookie } from "better-auth/cookies";
import { auth } from "./auth";
import { pool } from "./db-pool";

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
  return user?.role === "admin" ? { id: user.id, name: user.name, email: user.email, image: user.image } : null;
}

/** For admin pages: the signed-in admin, or a 404 so the panel does not reveal itself to others. */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await currentAdmin();
  if (!admin) notFound();
  return admin;
}

/** For server actions and admin route handlers: throws unless the caller is an admin. */
export async function assertAdmin(): Promise<AdminUser> {
  const admin = await currentAdmin();
  if (!admin) throw new Error("Admins only.");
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
