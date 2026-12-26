import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { pool } from "./db-pool";
import { adminEmail, isAdminEmail } from "./admin-identity";

/**
 * Sign-in with Google or GitHub only. Accounts and sessions live in Neon
 * Postgres (tables in db/schema.sql).
 */
export const auth = betterAuth({
  appName: "AiStack",
  baseURL: process.env.BETTER_AUTH_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  secret: process.env.BETTER_AUTH_SECRET,
  database: pool,
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      prompt: "select_account",
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  // IP bans: a sign-in from an address recorded for a banned user is refused,
  // so the same person can't come back with a new Google or GitHub account.
  databaseHooks: {
    // The admin role belongs to the ADMIN_EMAIL account only.
    user: {
      create: {
        before: async (user) => ({ data: { ...user, role: isAdminEmail(user.email) ? "admin" : "user" } }),
      },
    },
    session: {
      create: {
        before: async (session) => {
          const ip = (session as { ipAddress?: string | null }).ipAddress;
          if (ip) {
            // Only while that ban is still in force (time-limited bans release the address when they end).
            const { rowCount } = await pool.query(
              `select 1 from banned_ip b join "user" u on u.id = b.user_id
               where b.ip = $1 and u.banned and (u."banExpires" is null or u."banExpires" > now())`,
              [ip],
            );
            if (rowCount) throw new APIError("FORBIDDEN", { message: "This network has been blocked from AiStack." });
          }
          // Keep roles in step with ADMIN_EMAIL on every sign-in (grants it to that account, removes it from any other).
          await pool.query(
            `update "user" set role = case when lower(email) = $2 then 'admin' else 'user' end
             where id = $1 and role is distinct from (case when lower(email) = $2 then 'admin' else 'user' end)`,
            [session.userId, adminEmail() || "-"],
          );
          return { data: session };
        },
      },
    },
  },
  // The admin plugin also serves its actions at /api/auth/admin/*, where only the session is checked, not the
  // admin PIN. Nothing on the site calls those URLs, so they answer 404 to every web request (ctx.request is only
  // set for those). The panel's server actions call auth.api directly, after assertAdmin() has checked the PIN.
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.request && ctx.path.startsWith("/admin/")) throw new APIError("NOT_FOUND");
    }),
  },
  trustedOrigins: process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : [],
  // Admin plugin: user roles, bans, session revocation and impersonation for /admin.
  // The admin is the ADMIN_EMAIL account (see lib/admin-identity.ts); roles are synced on sign-in.
  plugins: [admin({ defaultRole: "user", adminRoles: ["admin"], impersonationSessionDuration: 60 * 60 }), nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
