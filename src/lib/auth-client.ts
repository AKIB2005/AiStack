"use client";

import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";

/** Browser-side auth: sign in, sign out, the current session and the admin endpoints. */
export const authClient = createAuthClient({ plugins: [adminClient()] });
