# Contributing

Thanks for helping improve AiStack.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in DATABASE_URL, BETTER_AUTH_SECRET and OAuth keys
pnpm dev
```

Before opening a pull request, run:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Adding content

- Follow `docs/IMPORT_SPEC.md` to add a pack of components, prompts, skills,
  subagents or rules. Only import content whose license allows copying and
  modification (MIT, Apache-2.0, BSD, ISC, CC0, CC-BY), and add its license to
  `third-party/`.
- Every imported item needs an `origin` record (repo, path, commit, license).
- Never put upstream project or author names in anything visitors see.

## Code style

TypeScript in strict mode, Tailwind CSS for styling, server components by
default. Keep components accessible (keyboard, focus, reduced motion).

## License

By contributing you agree that your contributions are licensed under the MIT
License (see LICENSE).
