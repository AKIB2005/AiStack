import type { Origin, PromptResource } from "./types";
import { PACKS } from "./packs.generated";

const AGENTS = ["Claude Code", "Cursor", "Codex", "v0"];

const p = (x: Omit<PromptResource, "kind" | "source" | "variables" | "worksWith"> & { worksWith?: string[] }): PromptResource => ({
  kind: "prompts",
  source: "aistack",
  worksWith: x.worksWith ?? AGENTS,
  variables: [...new Set([...x.prompt.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]))],
  ...x,
});

const OWN: PromptResource[] = [
  p({
    slug: "build-component-from-description",
    title: "Build a component that doesn't look templated",
    summary: "Turn a one-line idea into a polished, accessible React component with real states.",
    category: "ui-generation",
    tags: ["react", "tailwind", "design"],
    added: "2026-12-19",
    featured: true,
    prompt: `Build a React + TypeScript component: {{component}}.

Context: it is used in {{where_it_is_used}}. The project uses Tailwind CSS and shadcn/ui.

Requirements:
- Pick one clear visual direction before writing code and say it in one sentence. Avoid default "AI look" choices (purple gradients, glassmorphism everywhere, emoji icons).
- Cover every state: empty, loading, error, long content, and disabled.
- Keyboard: every action reachable with Tab, visible focus ring, Escape closes anything that opens.
- Respect prefers-reduced-motion for every animation.
- Props are typed, documented with a one-line comment each, and have sensible defaults.
- No new dependencies unless you ask me first.

Finish with: the file, a usage example, and a list of the decisions you made that I might want to change.`,
  }),
  p({
    slug: "install-from-registry",
    title: "Add a component from a registry",
    summary: "Ask your agent to install a registry component and wire it into an existing screen.",
    category: "ui-generation",
    tags: ["shadcn", "mcp", "registry"],
    added: "2026-12-19",
    featured: true,
    prompt: `Install the "{{component}}" component with:

{{install_command}}

Then use it in {{file_or_screen}}:
1. Read the installed file first and list its props. Do not guess props.
2. Replace the placeholder UI in that screen with it, wired to real state, not hard-coded demo data.
3. Match the surrounding spacing, colours and font sizes; change tokens, not the component's internals, unless there is no other way.
4. Run the type checker and fix any errors.
Tell me what you changed and anything you could not wire up.`,
  }),
  p({
    slug: "restyle-to-design-system",
    title: "Restyle a screen to match our design system",
    summary: "Bring an off-brand screen in line with existing tokens, spacing and components.",
    category: "ui-generation",
    tags: ["design-system", "tokens", "consistency"],
    added: "2026-12-19",
    prompt: `Restyle {{screen_path}} so it matches the rest of the app.

First, find the design system: theme tokens, the shared components folder, and two screens that look "right". Summarise what you found (colours, radius, spacing scale, type scale, button and card variants) before changing anything.

Then:
- Replace one-off colours, sizes and shadows with existing tokens.
- Replace hand-built buttons, inputs and cards with the shared components.
- Keep behaviour identical. No copy changes.
Show a before/after list of every replacement.`,
  }),
  p({
    slug: "landing-page-hero",
    title: "Hero section with one strong idea",
    summary: "A landing-page hero built around a single message, with a real visual and a clear call to action.",
    category: "landing-pages",
    tags: ["hero", "marketing", "copy"],
    added: "2026-12-19",
    featured: true,
    prompt: `Design and build the hero section for {{product}}, which helps {{audience}} {{outcome}}.

1. Write three headline options (max 8 words each) and pick one, saying why.
2. One supporting sentence, one primary CTA ("{{cta}}") and at most one secondary link.
3. The visual must show the product doing its job (a UI mock, animated demo or illustration built in code), not a stock gradient blob.
4. Mobile first; the CTA must be visible without scrolling on a 375×667 screen.
5. Use the project's existing stack and components.`,
  }),
  p({
    slug: "pricing-section",
    title: "Pricing section that is easy to compare",
    summary: "Plans, a monthly/yearly toggle, a highlighted plan and an FAQ, all accessible.",
    category: "landing-pages",
    tags: ["pricing", "marketing", "toggle"],
    added: "2026-12-19",
    prompt: `Build a pricing section with these plans: {{plans}}.

- Monthly/yearly toggle (a real radio group, keyboard accessible); show the yearly saving.
- Highlight "{{recommended_plan}}" without making the others look disabled.
- Feature rows line up across plans so they are easy to compare on desktop; stack cleanly on mobile.
- Add a 4-question FAQ under the table using an accordion.
Put prices in one data array so they are easy to change.`,
  }),
  p({
    slug: "safe-refactor",
    title: "Refactor without changing behaviour",
    summary: "Split a large file into smaller pieces with tests guarding behaviour first.",
    category: "refactoring",
    tags: ["refactor", "tests", "cleanup"],
    added: "2026-12-19",
    featured: true,
    prompt: `Refactor {{file}}. Goal: {{goal}}.

Rules:
1. Before changing anything, list what this file does (inputs, outputs, side effects) and check what tests cover it. If coverage is thin, write characterization tests first and run them.
2. Make the change in small steps; run tests after each step.
3. Do not change public names, behaviour, or copy. Do not "improve" unrelated code.
4. At the end: a summary of the new structure, and anything suspicious you noticed but did not change.`,
  }),
  p({
    slug: "modernize-react-component",
    title: "Modernise an old React component",
    summary: "Class components, legacy lifecycles or prop drilling to modern hooks and types.",
    category: "refactoring",
    tags: ["react", "hooks", "typescript"],
    added: "2026-12-19",
    prompt: `Modernise {{component_path}}:
- Convert to a function component with hooks if it is a class.
- Add strict TypeScript types for props and state; no \`any\`.
- Replace derived state with values computed during render; remove effects that only sync state.
- Keep the same props API so callers do not change. If a change is truly needed, list the callers and update them.
Run lint, typecheck and tests, and report the results.`,
  }),
  p({
    slug: "root-cause-first",
    title: "Find the root cause before fixing",
    summary: "Make the agent reproduce, explain and prove a bug before touching code.",
    category: "debugging",
    tags: ["bug", "reproduce", "investigation"],
    added: "2026-12-19",
    featured: true,
    prompt: `Bug: {{bug_description}}
Seen at: {{where}}
Expected: {{expected}}

Do this in order and show me each step:
1. Reproduce it (a failing test, a script, or exact steps). If you cannot, stop and tell me what you tried.
2. Explain the root cause in two or three sentences, pointing at file:line.
3. Propose the smallest fix, and say what else could be affected.
4. Apply it, make the reproduction pass, and run the related tests.
Do not refactor or tidy unrelated code.`,
  }),
  p({
    slug: "explain-error",
    title: "Explain this error and fix it",
    summary: "Paste a stack trace; get the cause, the fix and how to stop it coming back.",
    category: "debugging",
    tags: ["error", "stack-trace"],
    added: "2026-12-19",
    prompt: `Here is an error from {{environment}}:

\`\`\`
{{error_output}}
\`\`\`

1. Which line in our code (not the library) is the real starting point? Open it.
2. What is the cause, in plain words?
3. Fix it, and add a guard or test so it cannot silently come back.`,
  }),
  p({
    slug: "review-diff",
    title: "Review my diff like a senior engineer",
    summary: "Bugs and risks first, style last, every point tied to a line.",
    category: "code-review",
    tags: ["review", "pull-request", "quality"],
    added: "2026-12-19",
    featured: true,
    prompt: `Review the changes on this branch against {{base_branch}}.

Report in this order, each item with file:line and a concrete failure scenario:
1. Bugs: wrong behaviour, crashes, data loss, race conditions.
2. Security: injection, auth gaps, secrets, unsafe input handling.
3. Risky changes: migrations, API contract changes, performance cliffs.
4. Missing tests for the behaviour that changed.
Skip pure style unless it hides a bug. If something is fine, do not mention it. Do not edit files.`,
  }),
  p({
    slug: "write-tests-that-catch-bugs",
    title: "Write tests that would catch real bugs",
    summary: "Tests for behaviour and edge cases, not for implementation details.",
    category: "testing",
    tags: ["vitest", "unit-tests", "edge-cases"],
    added: "2026-12-19",
    prompt: `Write tests for {{module}} using the project's existing test setup.

- Start by listing the behaviours and edge cases worth testing (empty input, boundaries, invalid data, async failures, time zones if dates are involved).
- Test through the public API only; no testing private functions or mocking what you own.
- Each test name says the behaviour, e.g. "returns an empty list when the user has no repos".
- Run them. For each test, briefly say which bug it would catch.`,
  }),
  p({
    slug: "e2e-happy-path",
    title: "End-to-end test for the main user flow",
    summary: "A Playwright test of the flow that makes you money, with stable selectors.",
    category: "testing",
    tags: ["playwright", "e2e"],
    added: "2026-12-19",
    prompt: `Write a Playwright test for this flow: {{flow}}.

- Use role- and label-based locators (getByRole, getByLabel); add data-testid only where there is no accessible name.
- No fixed sleeps; wait on visible state.
- Mock only third-party network calls; hit our real dev server.
- Run it three times to check it is not flaky, and report the results.`,
  }),
  p({
    slug: "readme-that-gets-used",
    title: "README people actually read",
    summary: "What it is, a 30-second quickstart, and nothing that goes stale.",
    category: "documentation",
    tags: ["readme", "docs", "onboarding"],
    added: "2026-12-19",
    prompt: `Write the README for this repository.

Read package.json, the main entry points and any existing docs first. Then write:
1. One sentence on what it is and who it is for.
2. Quickstart: the exact commands to run it locally, tested by you.
3. Project structure: only the folders a newcomer needs, one line each.
4. How to contribute (link CONTRIBUTING.md if it exists).
No badges you cannot verify, no feature lists that repeat the code, no marketing words.`,
  }),
  p({
    slug: "document-component-api",
    title: "Document a component's API",
    summary: "Props table, examples and do/don't notes generated from the actual code.",
    category: "documentation",
    tags: ["docs", "props", "components"],
    added: "2026-12-19",
    prompt: `Document {{component_path}} for other developers (and for AI agents that will use it).

From the code, produce:
- One-sentence purpose and when NOT to use it.
- A props table: name, type, default, description.
- Three usage examples from simple to advanced.
- Accessibility notes (keyboard, ARIA, motion).
Write it as {{output_format}}.`,
  }),
  p({
    slug: "accessibility-audit",
    title: "Accessibility audit and fix",
    summary: "WCAG 2.2 AA pass over a page: keyboard, screen reader, contrast and motion.",
    category: "accessibility",
    tags: ["a11y", "wcag", "audit"],
    added: "2026-12-19",
    featured: true,
    prompt: `Audit {{page_or_component}} for WCAG 2.2 AA and fix what you find.

Check, and list findings with file:line:
- Keyboard: tab order, focus visibility, traps, Escape behaviour.
- Semantics: headings in order, landmarks, buttons vs links, labels for every input.
- Screen readers: accessible names, live regions for async updates, alt text.
- Contrast: text and UI elements against their background.
- Motion: prefers-reduced-motion respected.
Fix the issues in order of impact, then list anything that needs a design decision.`,
  }),
  p({
    slug: "make-it-keyboard-friendly",
    title: "Make a custom widget keyboard-friendly",
    summary: "Add the right roles, keys and focus handling to a menu, tabs or listbox.",
    category: "accessibility",
    tags: ["keyboard", "aria", "focus"],
    added: "2026-12-19",
    prompt: `{{widget_path}} is a custom {{widget_type}}. Make it fully keyboard and screen-reader accessible following the WAI-ARIA Authoring Practices pattern for that widget:
- Correct roles and aria-* states.
- Arrow keys, Home/End, Enter/Space and Escape as the pattern specifies.
- Roving tabindex or aria-activedescendant, whichever fits.
Keep the visual design the same. Add a test that drives it with the keyboard only.`,
  }),
];

interface PackPrompt { slug: string; title: string; summary: string; category: string; tags: string[]; featured?: boolean; prompt: string; origin?: Origin }

const OWN_SLUGS = new Set(OWN.map((x) => x.slug));

/** Imported prompt packs (src/content/data/prompts/*.json). */
export const PROMPTS: PromptResource[] = [
  ...OWN,
  ...(PACKS.prompts as PackPrompt[])
    .filter((x) => !OWN_SLUGS.has(x.slug))
    .map((x) => p({ slug: x.slug, title: x.title, summary: x.summary, category: x.category, tags: x.tags ?? [], featured: x.featured, added: "2026-12-19", prompt: x.prompt, origin: x.origin })),
];
