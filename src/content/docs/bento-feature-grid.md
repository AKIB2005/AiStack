A responsive bento layout of feature cards with icon, description, background and a hover call to action.

### When to use

- Feature overviews on landing pages
- Dashboards of product highlights

### Usage

```tsx
import { FileTextIcon } from "@radix-ui/react-icons"

import { BentoCard, BentoGrid } from "@/components/ui/bento-feature-grid"
```

```tsx
<BentoGrid>
  <BentoCard
    name="Save your files"
    description="We automatically save your files as you type."
    Icon={FileTextIcon}
    href="#"
    cta="Learn more"
    background={<div />}
    className="col-span-3 lg:col-span-1"
  />
</BentoGrid>
```

### Props

#### BentoGrid

`BentoGrid` also accepts all standard `div` props.

| Prop        | Type        | Default | Description                                        |
| ----------- | ----------- | ------- | -------------------------------------------------- |
| `children`  | `ReactNode` | `-`     | The `BentoCard` elements rendered inside the grid. |
| `className` | `string`    | `-`     | Additional CSS classes for the grid container.     |

#### BentoCard

`BentoCard` also accepts all standard `div` props.

| Prop          | Type                | Default | Description                                         |
| ------------- | ------------------- | ------- | --------------------------------------------------- |
| `name`        | `string`            | `-`     | The heading title of the card.                      |
| `description` | `string`            | `-`     | Supporting copy displayed below the title.          |
| `Icon`        | `React.ElementType` | `-`     | Icon component rendered above the title.            |
| `background`  | `ReactNode`         | `-`     | Background visual rendered behind the card content. |
| `href`        | `string`            | `-`     | Destination URL for the call-to-action link.        |
| `cta`         | `string`            | `-`     | Label for the call-to-action link.                  |
| `className`   | `string`            | `-`     | Additional CSS classes for sizing and placement.    |
