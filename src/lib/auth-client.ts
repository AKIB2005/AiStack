"use client";

import { createAuthClient } from "better-auth/react";

/** Browser-side auth: sign in, sign out and the current session. */
export const authClient = createAuthClient();
