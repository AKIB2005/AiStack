/**
 * Lets contributors browse the site with `pnpm dev` without OAuth keys or a database.
 * Only under `next dev` and only while DATABASE_URL is unset: production builds always require sign-in.
 */
export const DEV_PREVIEW = process.env.NODE_ENV === "development" && !process.env.DATABASE_URL;
