### When to use

- Product and gallery cards that open into detail views
- Anywhere the dialog should feel connected to what was clicked

### Usage

```tsx
import { MorphingDialog, MorphingDialogTrigger, MorphingDialogContainer, MorphingDialogContent, MorphingDialogTitle, MorphingDialogImage, MorphingDialogClose } from "@/components/ui/morphing-dialog";

<MorphingDialog>
  <MorphingDialogTrigger>
    <MorphingDialogImage src="/lamp.jpg" alt="Lamp" />
    <MorphingDialogTitle>Arc Lamp</MorphingDialogTitle>
  </MorphingDialogTrigger>
  <MorphingDialogContainer>
    <MorphingDialogContent>
      <MorphingDialogImage src="/lamp.jpg" alt="Lamp" />
      <MorphingDialogTitle>Arc Lamp</MorphingDialogTitle>
      <MorphingDialogClose />
    </MorphingDialogContent>
  </MorphingDialogContainer>
</MorphingDialog>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| transition | `Transition` |  | Morph timing |
| MorphingDialogImage / Title / Subtitle |  |  | Parts shared between card and dialog, animated between both |
| disableLayoutAnimation (Description) | `boolean` |  | Animate the description with variants instead of layout |
| variants (Description) | `{ initial; animate; exit }` |  | Description enter and exit |
