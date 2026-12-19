Text that types, deletes and cycles through a list with a blinking cursor.

### When to use

- Typewriter is a React text component for shadcn/ui built with Motion
- Use it for landing page headlines, hero taglines, or AI product intros

### Usage

```tsx
const texts = [
  "Testing 124",
  "Look at AiStack",
  "and check gnow.io",
  "Sick af",
];

export default function TypewriterDemo() {
  return (
    <IosOgShellCard>
      <div className="ml-auto px-4 py-2 mb-3 text-white bg-blue-500 rounded-2xl">
        <p className="text-sm md:text-base font-semibold text-base-900 truncate">
          <Typewriter texts={texts} delay={1} baseText="Yo " />
        </p>
      </div>
    </IosOgShellCard>
  );
}
```
