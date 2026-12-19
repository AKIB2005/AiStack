A button or link with a spinning neon conic border.

### When to use

- CosmicButton is a polymorphic React button and link component for shadcn/ui
- Use it for landing page calls to action or launch announcements, rendering an anchor by default or a button through the as prop

### Usage

As a link (default):

```tsx
<CosmicButton href="/about">About</CosmicButton>
```

As a button:

```tsx
<CosmicButton as="button" onClick={handleClick}>
  Submit
</CosmicButton>
```
