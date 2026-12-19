A frosted glass band using SVG noise filters to blur and warp what sits behind it.

### When to use

- DistortedGlass is an SVG filter component for React and shadcn/ui
- Use it as a divider between landing page sections or under a sticky header to soften the transition

### Usage

```tsx
import { DistortedGlass } from "@/components/ui/distorted-glass";
```

#### Basic Usage

```tsx
<DistortedGlass />
```

### Props

The `DistortedGlass` component is a presentational component with no props. It creates a glass morphism effect using SVG filters.

### Features

- **Glass Morphism Effect**: Uses SVG filters with fractal noise to create a unique glass-like appearance
- **Responsive**: Automatically hidden on smaller screens for optimal mobile experience
- **Performance Optimized**: Lightweight implementation using CSS and SVG filters
- **Visual Transitions**: Perfect for creating smooth transitions between sections
- **No Dependencies**: Pure CSS and SVG, no external dependencies required

### Notes

- The component is hidden on screens smaller than `xl` breakpoint for better mobile experience
- Use negative margin (`-mt-[17px]`) to overlap the glass effect with the content above
- The effect works best with contrasting backgrounds
- Ensure proper z-index layering when using with other elements
