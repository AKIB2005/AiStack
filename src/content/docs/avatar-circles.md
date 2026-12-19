A row of overlapping avatar circles with a count of extra people.

### When to use

- Social proof next to a call to action
- Showing who is in a team or project

### Usage

```tsx
import { AvatarCircles } from "@/components/ui/avatar-circles"
```

```tsx
<AvatarCircles
  numPeople={99}
  avatarUrls={[
    {
      imageUrl: "/avatars/maya.png",
      profileUrl: "/team/maya",
    },
  ]}
/>
```

### Props

| Prop         | Type                                                       | Default | Description                                                          |
| ------------ | ---------------------------------------------------------- | ------- | -------------------------------------------------------------------- |
| `avatarUrls` | `{ imageUrl: string; profileUrl: string; alt?: string }[]` | `-`     | List of avatars with image URL, profile URL, and optional alt.       |
| `numPeople`  | `number`                                                   | `-`     | Extra count shown in the trailing `+N` circle when greater than `0`. |
| `className`  | `string`                                                   | `-`     | The class name to be applied to the component.                       |
