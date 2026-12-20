# Security policy

## Reporting a vulnerability

Please do not open a public issue for security problems. Use GitHub's private
vulnerability reporting ("Security" tab → "Report a vulnerability") on this
repository, with steps to reproduce and the impact you expect.

We aim to acknowledge reports within 3 working days and to fix confirmed issues
promptly. Please give us reasonable time to fix a problem before disclosing it.

## Scope

- The website and its API routes (`/api/*`), sign-in (Better Auth), and saved
  items and likes.
- The MCP server (`/api/mcp`) and install endpoints (`/r/*`, `/raw/*`).

Out of scope: rate-limit thresholds, missing security headers without a
demonstrated impact, and issues in third-party services (Vercel, Neon, Google,
GitHub).
