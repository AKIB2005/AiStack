"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { updateTag } from "next/cache";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db-pool";
import { assertAdmin } from "@/lib/admin";
import { CATALOG_TAG, STATIC_BY_KIND } from "@/content/catalog";
import { adminCatalog, filterAdminItems, type ResourceFilter } from "./resources/data";
import { getKind, KIND_IDS, type Kind } from "@/content";

export type ActionResult = { ok: true; message?: string } | { ok: false; error: string };

const KindSchema = z.enum(KIND_IDS as [Kind, ...Kind[]]);
const Ref = z.object({ kind: KindSchema, slug: z.string().min(1).max(200) });

async function run(fn: () => Promise<string | void>): Promise<ActionResult> {
  try {
    const message = await fn();
    return { ok: true, message: message ?? undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Something went wrong." };
  }
}

/**
 * After a catalog change, request the affected pages once in the background.
 * A page whose cache was just invalidated is rebuilt by its next request, and
 * that request may still get the old copy; doing it here means visitors don't.
 */
async function warm(items: { kind: Kind; slug: string; category?: string }[]) {
  const h = await headers();
  const host = h.get("host");
  if (!host) return;
  const origin = `${h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https")}://${host}`;
  const cookie = h.get("cookie") ?? "";
  // Only the changed items' own pages: warming listings and teasers nobody may visit
  // would add cache writes for nothing (those refresh on their next visit anyway).
  const paths = new Set<string>();
  for (const i of items.slice(0, 5)) paths.add(`/${i.kind}/${i.slug}`);
  after(async () => {
    for (const path of paths) {
      await fetch(origin + path, { headers: { cookie }, cache: "no-store", redirect: "manual" }).catch(() => {});
    }
  });
}

const repoItem = (kind: Kind, slug: string) => STATIC_BY_KIND[kind].find((r) => r.slug === slug);

async function customExists(kind: Kind, slug: string) {
  const { rowCount } = await pool.query(`select 1 from custom_resource where kind = $1 and slug = $2`, [kind, slug]);
  return Boolean(rowCount);
}

/* ---------- Resources ---------- */

/** Hide or show items (repo or admin-added). Hidden items disappear from every page, search, MCP and install URL. */
export async function setHidden(items: { kind: Kind; slug: string }[], hidden: boolean): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const refs = z.array(Ref).min(1).max(10_000).parse(items);
    await applyHidden(refs, hidden, admin.id);
    updateTag(CATALOG_TAG);
    await warm(refs);
    return `${refs.length} item${refs.length === 1 ? "" : "s"} ${hidden ? "hidden" : "visible again"}.`;
  });
}

const Details = z.object({
  kind: KindSchema,
  slug: z.string().min(1).max(200),
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(10).max(400),
  category: z.string().min(1),
  tags: z.array(z.string().trim().toLowerCase().min(1).max(40)).max(12),
  featured: z.boolean(),
});

function checkCategory(kind: Kind, category: string) {
  if (!getKind(kind)?.categories.some((c) => c.id === category)) throw new Error(`"${category}" is not a ${kind} category.`);
}

/** Edit the title, summary, category, tags or featured flag of a repo item. Values equal to the repo's are not stored. */
export async function saveOverride(input: z.input<typeof Details>): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const d = Details.parse(input);
    checkCategory(d.kind, d.category);
    const base = repoItem(d.kind, d.slug);
    if (!base) throw new Error("That item is not in the repo catalog.");
    const same = <T,>(a: T, b: T) => JSON.stringify(a) === JSON.stringify(b);
    await pool.query(
      `insert into resource_override (kind, slug, title, summary, category, tags, featured, updated_by)
       values ($1, $2, $3, $4, $5, $6, $7, $8)
       on conflict (kind, slug) do update set title = excluded.title, summary = excluded.summary, category = excluded.category,
         tags = excluded.tags, featured = excluded.featured, updated_by = excluded.updated_by, updated_at = now()`,
      [
        d.kind,
        d.slug,
        same(d.title, base.title) ? null : d.title,
        same(d.summary, base.summary) ? null : d.summary,
        same(d.category, base.category) ? null : d.category,
        same(d.tags, base.tags) ? null : d.tags,
        d.featured === Boolean(base.featured) ? null : d.featured,
        admin.id,
      ],
    );
    updateTag(CATALOG_TAG);
    await warm([{ kind: d.kind, slug: d.slug }, { kind: d.kind, slug: d.slug, category: d.category }]);
    return "Changes saved. They are live now.";
  });
}

/** Drop every admin change to a repo item, back to what the repo ships. */
export async function resetOverride(kind: Kind, slug: string): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const ref = Ref.parse({ kind, slug });
    await pool.query(`delete from resource_override where kind = $1 and slug = $2`, [ref.kind, ref.slug]);
    updateTag(CATALOG_TAG);
    await warm([ref]);
    return "Restored the original item.";
  });
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const Custom = Details.extend({
  slug: z.string().min(2).max(80).regex(SLUG, "Use lowercase letters, numbers and single dashes."),
  published: z.boolean(),
  data: z.object({
    prompt: z.string().max(40_000).optional(),
    worksWith: z.array(z.string().max(40)).max(10).optional(),
    skillMd: z.string().max(100_000).optional(),
    content: z.string().max(100_000).optional(),
    tools: z.array(z.string().max(60)).max(30).optional(),
    model: z.string().max(40).optional(),
    filename: z.string().max(120).optional(),
    html: z.string().max(60_000).optional(),
    cssCode: z.string().max(60_000).optional(),
  }),
});
export type CustomInput = z.input<typeof Custom>;

function checkData(d: z.output<typeof Custom>) {
  const need = (v: string | undefined, what: string) => {
    if (!v?.trim()) throw new Error(`${what} is required.`);
  };
  switch (d.kind) {
    case "components":
      need(d.data.html, "HTML");
      if (/<script\b/i.test(d.data.html ?? "")) throw new Error("Scripts are not allowed in HTML elements.");
      break;
    case "prompts":
      need(d.data.prompt, "The prompt text");
      break;
    case "skills":
      need(d.data.skillMd, "SKILL.md");
      break;
    case "agents":
      need(d.data.content, "The agent file");
      break;
    case "rules":
      need(d.data.content, "The rules text");
      need(d.data.filename, "The file name");
      break;
  }
}

/** Add a new item from the admin panel, or update one added earlier. */
export async function saveCustom(input: CustomInput, mode: "create" | "update"): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const d = Custom.parse(input);
    checkCategory(d.kind, d.category);
    checkData(d);
    const exists = await customExists(d.kind, d.slug);
    if (mode === "create" && (exists || repoItem(d.kind, d.slug))) throw new Error(`The slug "${d.slug}" is already used by another ${d.kind} item.`);
    if (mode === "update" && !exists) throw new Error("That item no longer exists.");
    await pool.query(
      `insert into custom_resource (kind, slug, title, summary, category, tags, data, published, featured, created_by)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       on conflict (kind, slug) do update set title = excluded.title, summary = excluded.summary, category = excluded.category,
         tags = excluded.tags, data = excluded.data, published = excluded.published, featured = excluded.featured, updated_at = now()`,
      [d.kind, d.slug, d.title, d.summary, d.category, d.tags, JSON.stringify(d.data), d.published, d.featured, admin.id],
    );
    updateTag(CATALOG_TAG);
    await warm([{ kind: d.kind, slug: d.slug, category: d.category }]);
    return mode === "create" ? (d.published ? "Item added and live." : "Item saved as a draft.") : "Item updated.";
  });
}

/* ---------- Recycle bin ---------- */

const Refs = z.array(Ref).min(1).max(10_000);
const cols = (refs: { kind: Kind; slug: string }[]) => [refs.map((r) => r.kind), refs.map((r) => r.slug)];

/** Hide or show many items in two queries: admin-added rows are (un)published, repo items get an override. */
async function applyHidden(refs: { kind: Kind; slug: string }[], hidden: boolean, adminId: string) {
  const [kinds, slugs] = cols(refs);
  await pool.query(
    `update custom_resource c set published = $3, updated_at = now()
     from unnest($1::text[], $2::text[]) as t(kind, slug) where c.kind = t.kind and c.slug = t.slug`,
    [kinds, slugs, !hidden],
  );
  const repo = refs.filter((r) => repoItem(r.kind, r.slug));
  if (repo.length) {
    const [rk, rs] = cols(repo);
    await pool.query(
      `insert into resource_override (kind, slug, hidden, updated_by) select k, s, $3, $4 from unnest($1::text[], $2::text[]) as t(k, s)
       on conflict (kind, slug) do update set hidden = excluded.hidden, updated_by = excluded.updated_by, updated_at = now()`,
      [rk, rs, hidden, adminId],
    );
  }
}

/** Put many items in the recycle bin in one query. */
async function applyBin(refs: { kind: Kind; slug: string }[], adminId: string) {
  const [kinds, slugs] = cols(refs);
  await pool.query(
    `insert into resource_override (kind, slug, deleted_at, updated_by) select k, s, now(), $3 from unnest($1::text[], $2::text[]) as t(k, s)
     on conflict (kind, slug) do update set deleted_at = now(), updated_by = excluded.updated_by, updated_at = now()`,
    [kinds, slugs, adminId],
  );
}
const plural = (n: number) => `${n} item${n === 1 ? "" : "s"}`;

/** Move items to the recycle bin: off every page, search, MCP and install URL, restorable from the bin. */
export async function moveToBin(items: { kind: Kind; slug: string }[]): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const asked = Refs.parse(items);
    const custom = await pool.query<{ kind: string; slug: string }>(
      `select kind, slug from custom_resource where (kind, slug) in (select * from unnest($1::text[], $2::text[]))`,
      cols(asked),
    );
    const customKeys = new Set(custom.rows.map((r) => `${r.kind}/${r.slug}`));
    const refs = asked.filter((r) => repoItem(r.kind, r.slug) || customKeys.has(`${r.kind}/${r.slug}`));
    if (!refs.length) throw new Error("Those items no longer exist.");
    await applyBin(refs, admin.id);
    updateTag(CATALOG_TAG);
    await warm(refs);
    return `${plural(refs.length)} moved to the recycle bin.`;
  });
}

/** Take items out of the recycle bin, back to how they were before (live, hidden or draft). */
export async function restoreFromBin(items: { kind: Kind; slug: string }[]): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const refs = Refs.parse(items);
    await pool.query(
      `update resource_override o set deleted_at = null, updated_at = now()
       from unnest($1::text[], $2::text[]) as t(kind, slug) where o.kind = t.kind and o.slug = t.slug and not o.purged`,
      cols(refs),
    );
    updateTag(CATALOG_TAG);
    await warm(refs);
    return `${plural(refs.length)} restored.`;
  });
}

/**
 * Delete items in the recycle bin for good, with their likes, saves and views.
 * Admin-added items are erased; repo items are marked purged, so they never
 * come back on the site or in the admin panel.
 */
async function purge(refs: { kind: Kind; slug: string }[]) {
  const client = await pool.connect();
  try {
    await client.query("begin");
    for (const { kind, slug } of refs) {
      for (const t of ["item_like", "saved_item", "item_event"]) {
        await client.query(`delete from ${t} where kind = $1 and slug = $2`, [kind, slug]);
      }
      if (repoItem(kind, slug)) {
        await client.query(
          `update resource_override set purged = true, hidden = true, title = null, summary = null, category = null, tags = null, featured = null, updated_at = now()
           where kind = $1 and slug = $2`,
          [kind, slug],
        );
      } else {
        await client.query(`delete from custom_resource where kind = $1 and slug = $2`, [kind, slug]);
        await client.query(`delete from resource_override where kind = $1 and slug = $2`, [kind, slug]);
      }
    }
    await client.query("commit");
  } catch (e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
}

export async function deleteForever(items: { kind: Kind; slug: string }[]): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const refs = Refs.parse(items);
    const { rows: inBin } = await pool.query<{ kind: Kind; slug: string }>(
      `select kind, slug from resource_override where deleted_at is not null and not purged and (kind, slug) in (select * from unnest($1::text[], $2::text[]))`,
      [refs.map((r) => r.kind), refs.map((r) => r.slug)],
    );
    if (!inBin.length) throw new Error("Only items in the recycle bin can be deleted for good.");
    await purge(inBin);
    updateTag(CATALOG_TAG);
    await warm(inBin);
    return `${plural(inBin.length)} deleted for good.`;
  });
}

export async function emptyBin(): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const { rows: inBin } = await pool.query<{ kind: Kind; slug: string }>(`select kind, slug from resource_override where deleted_at is not null and not purged`);
    if (!inBin.length) return "The recycle bin is already empty.";
    await purge(inBin);
    updateTag(CATALOG_TAG);
    return `Recycle bin emptied: ${plural(inBin.length)} deleted for good.`;
  });
}

/**
 * Act on every resource matching the resources page's filters (all pages, not just the visible one).
 * The filter is re-applied on the server, so it covers exactly what the admin was looking at.
 */
export async function bulkByFilter(filter: ResourceFilter, op: "bin" | "hide" | "show"): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const f = z.object({ q: z.string().max(200).optional(), kind: z.string().max(40).optional(), category: z.string().max(80).optional(), status: z.string().max(20).optional() }).parse(filter);
    const refs = filterAdminItems(await adminCatalog(), f).map(({ kind, slug }) => ({ kind, slug }));
    if (!refs.length) throw new Error("Nothing matches these filters.");
    if (op === "bin") await applyBin(refs, admin.id);
    else await applyHidden(refs, op === "hide", admin.id);
    updateTag(CATALOG_TAG);
    const n = `${refs.length.toLocaleString("en-US")} item${refs.length === 1 ? "" : "s"}`;
    return op === "bin" ? `${n} moved to the recycle bin.` : op === "hide" ? `${n} hidden.` : `${n} visible again.`;
  });
}

/* ---------- Users ---------- */

const UserId = z.string().min(1).max(100);

function notSelf(admin: { id: string }, userId: string, what: string) {
  if (admin.id === userId) throw new Error(`You can't ${what} your own account.`);
}

async function emailOf(userId: string) {
  const { rows } = await pool.query<{ email: string }>(`select email from "user" where id = $1`, [userId]);
  if (!rows[0]) throw new Error("User not found.");
  return rows[0].email;
}

export async function banUser(userId: string, reason: string, days: number | null): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const id = UserId.parse(userId);
    notSelf(admin, id, "ban");
    await emailOf(id); // 404s for an unknown user
    const banReason = z.string().trim().max(300).parse(reason) || "Banned by an admin";
    const banExpiresIn = days ? z.number().int().min(1).max(3650).parse(days) * 86_400 : undefined;
    // Block every address this person has signed in from (read before the ban ends their sessions).
    const { rows: ips } = await pool.query<{ ip: string }>(
      `select distinct "ipAddress" as ip from "session" where "userId" = $1 and coalesce("ipAddress", '') <> ''`,
      [id],
    );
    await auth.api.banUser({ body: { userId: id, banReason, banExpiresIn }, headers: await headers() });
    for (const { ip } of ips) {
      await pool.query(
        `insert into banned_ip (ip, user_id, reason) values ($1, $2, $3) on conflict (ip) do update set user_id = excluded.user_id, reason = excluded.reason`,
        [ip, id, banReason],
      );
    }
    const ipNote = ips.length ? ` ${ips.length} IP address${ips.length === 1 ? "" : "es"} blocked.` : "";
    return (days ? `Banned for ${days} day${days === 1 ? "" : "s"} and signed out everywhere.` : "Banned and signed out everywhere.") + ipNote;
  });
}

export async function unbanUser(userId: string): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const id = UserId.parse(userId);
    await emailOf(id); // 404s for an unknown user
    await auth.api.unbanUser({ body: { userId: id }, headers: await headers() });
    const { rowCount } = await pool.query(`delete from banned_ip where user_id = $1`, [id]);
    return rowCount ? `Ban lifted and ${rowCount} IP address${rowCount === 1 ? "" : "es"} unblocked.` : "Ban lifted.";
  });
}

export async function revokeSessions(userId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const id = UserId.parse(userId);
    notSelf(admin, id, "sign out every session of");
    await emailOf(id); // 404s for an unknown user
    await auth.api.revokeUserSessions({ body: { userId: id }, headers: await headers() });
    return "Signed out of every device.";
  });
}

export async function revokeSession(userId: string, sessionId: string): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const id = UserId.parse(userId);
    const sid = z.string().min(1).max(200).parse(sessionId);
    await emailOf(id); // 404s for an unknown user
    const { rowCount } = await pool.query(`delete from "session" where id = $1 and "userId" = $2`, [sid, id]);
    if (!rowCount) throw new Error("That session has already ended.");
    return "Session ended.";
  });
}

export async function deleteUser(userId: string, confirmEmail: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await assertAdmin();
    const id = UserId.parse(userId);
    notSelf(admin, id, "delete");
    const email = await emailOf(id);
    if (confirmEmail.trim().toLowerCase() !== email.toLowerCase()) throw new Error("Type the user's email exactly to confirm.");
    // Likes, saves, activity, sessions and accounts are removed by the foreign keys (on delete cascade).
    await auth.api.removeUser({ body: { userId: id }, headers: await headers() });
    return "User and all their data deleted.";
  });
}

/* ---------- Data ---------- */

export async function purgeEvents(days: number): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const keep = z.number().int().min(7).max(3650).parse(days);
    const { rowCount } = await pool.query(`delete from item_event where created_at < now() - make_interval(days => $1)`, [keep]);
    return `Deleted ${rowCount ?? 0} activity events older than ${keep} days.`;
  });
}

export async function purgeExpiredSessions(): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    const { rowCount } = await pool.query(`delete from "session" where "expiresAt" < now()`);
    return `Removed ${rowCount ?? 0} expired sessions.`;
  });
}

/** Re-read admin changes everywhere, for example after editing the tables by hand. */
export async function refreshCatalog(): Promise<ActionResult> {
  return run(async () => {
    await assertAdmin();
    updateTag(CATALOG_TAG);
    return "Catalog refreshed on every page.";
  });
}
