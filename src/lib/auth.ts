import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { pool } from "./db-pool";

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
  trustedOrigins: process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : [],
  // Admin plugin: user roles, bans, session revocation and impersonation for /admin.
  // Grant the first admin with: update "user" set "role" = 'admin' where id = '<user id>';
  plugins: [admin({ defaultRole: "user", adminRoles: ["admin"], impersonationSessionDuration: 60 * 60 }), nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
