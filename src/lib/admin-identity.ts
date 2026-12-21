/**
 * The one admin account. Only the email in the ADMIN_EMAIL environment variable
 * can open /admin; every other account is a normal viewer, whatever its role says.
 * Without ADMIN_EMAIL set, nobody is an admin.
 */
export function adminEmail() {
  return (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
}

export function isAdminEmail(email: string | null | undefined) {
  const want = adminEmail();
  return Boolean(want && email && email.trim().toLowerCase() === want);
}

/** True only for the admin account (email match) that also holds the admin role. */
export function isAdminUser(user: { email?: string | null; role?: string | null } | null | undefined) {
  return Boolean(user && user.role === "admin" && isAdminEmail(user.email));
}
