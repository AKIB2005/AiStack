### When to use

The `VoiceSelector` component provides a flexible and composable interface for selecting AI voices. Built on shadcn/ui's Dialog and Command components, it features a searchable voice list with support for metadata display (gender, accent, age), grouping, and customizable layouts. The component includes a context provider for accessing voice selection state from any nested component.

### Features

- Fully composable architecture with granular control components
- Built on shadcn/ui Dialog and Command components
- React Context API for accessing state in nested components
- Searchable voice list with real-time filtering
- Support for voice metadata with icons and emojis (gender icons, accent flags, age)
- Voice preview button with play/pause/loading states
- Voice grouping with separators and bullet dividers
- Keyboard navigation support
- Controlled and uncontrolled component patterns
- Full TypeScript support with proper types for all components

### Props

#### `<VoiceSelector />`

Root Dialog component that provides context for all child components. Manages both voice selection and dialog open states.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string` |  | The selected voice ID (controlled). |
| defaultValue | `string` |  | The default selected voice ID (uncontrolled). |
| onValueChange | `(value: string \| undefined) => void` |  | Callback fired when the selected voice changes. |
| defaultOpen | `boolean` | `false` | The default open state (uncontrolled). |
| open | `boolean` |  | The open state (controlled). |
| onOpenChange | `(open: boolean) => void` |  | Callback fired when the open state changes. |
| modal | `boolean` | `true` | Whether the dialog is modal (blocks interaction with the rest of the page). |

Other props are passed to `ComponentProps<typeof Dialog>`.

#### `<VoiceSelectorTrigger />`

Button or element that opens the voice selector dialog.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| asChild | `boolean` | `false` | Change the default rendered element for the one passed as a child, merging their props and behavior. |

Other props are passed to `ComponentProps<typeof DialogTrigger>`.

#### `<VoiceSelectorContent />`

Container for the Command component and voice list, rendered inside the dialog.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `ReactNode` | `"Voice Selector"` | The title for screen readers. Hidden visually but accessible to assistive technologies. |
| className | `string` |  | Additional CSS classes to apply to the dialog content. |

Other props are passed to `ComponentProps<typeof DialogContent>`.

#### `<VoiceSelectorDialog />`

Alternative dialog implementation using CommandDialog for a full-screen command palette style.

Other props are passed to `ComponentProps<typeof CommandDialog>`.

#### `<VoiceSelectorInput />`

Search input for filtering voices.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| placeholder | `string` |  | Placeholder text for the search input. |
| className | `string` |  | Additional CSS classes to apply. |

Other props are passed to `ComponentProps<typeof CommandInput>`.

#### `<VoiceSelectorList />`

Scrollable container for voice items and groups.

Other props are passed to `ComponentProps<typeof CommandList>`.

#### `<VoiceSelectorEmpty />`

Message shown when no voices match the search query.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | The message to display. |

Other props are passed to `ComponentProps<typeof CommandEmpty>`.

#### `<VoiceSelectorGroup />`

Groups related voices together with an optional heading.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| heading | `string` |  | The heading text for the group. |

Other props are passed to `ComponentProps<typeof CommandGroup>`.

#### `<VoiceSelectorItem />`

Selectable item representing a voice.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string` |  | The unique identifier for this voice. Used for search filtering. |
| onSelect | `(value: string) => void` |  | Callback fired when the voice is selected. |

Other props are passed to `ComponentProps<typeof CommandItem>`.

#### `<VoiceSelectorSeparator />`

Visual separator between voice groups.

Other props are passed to `ComponentProps<typeof CommandSeparator>`.

#### `<VoiceSelectorName />`

Displays the voice name with proper styling.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply. |

Other props are passed to `ComponentProps<"span">`.

#### `<VoiceSelectorGender />`

Displays the voice gender metadata with icons from Lucide. Supports multiple gender identities with corresponding icons.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `"male" \| "female" \| "transgender" \| "androgyne" \| "non-binary" \| "intersex"` |  | The gender value that determines which icon to display. Supported values: "male" (Mars), "female" (Venus), "transgender", "androgyne", "non-binary", "intersex". Defaults to a small circle if no value matches. |
| className | `string` |  | Additional CSS classes to apply. |
| children | `ReactNode` |  | Override the icon with custom content. |

Other props are passed to `ComponentProps<"span">`.

#### `<VoiceSelectorAccent />`

Displays the voice accent metadata with emoji flags representing different countries/regions.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `"american" \| "british" \| "australian" \| "canadian" \| "irish" \| "scottish" \| "indian" \| "south-african" \| "new-zealand" \| "spanish" \| "french" \| "german" \| "italian" \| "portuguese" \| "brazilian" \| "mexican" \| "argentinian" \| "japanese" \| "chinese" \| "korean" \| "russian" \| "arabic" \| "dutch" \| "swedish" \| "norwegian" \| "danish" \| "finnish" \| "polish" \| "turkish" \| "greek" \| string` |  | The accent value that determines which flag emoji to display. Supports 27 different accents including: "american" 🇺🇸, "british" 🇬🇧, "australian" 🇦🇺, "canadian" 🇨🇦, "irish" 🇮🇪, "scottish" 🏴󠁧󠁢󠁳󠁣󠁴󠁿, "indian" 🇮🇳, "south-african" 🇿🇦, "new-zealand" 🇳🇿, "spanish" 🇪🇸, "french" 🇫🇷, "german" 🇩🇪, "italian" 🇮🇹, "portuguese" 🇵🇹, "brazilian" 🇧🇷, "mexican" 🇲🇽, "argentinian" 🇦🇷, "japanese" 🇯🇵, "chinese" 🇨🇳, "korean" 🇰🇷, "russian" 🇷🇺, "arabic" 🇸🇦, "dutch" 🇳🇱, "swedish" 🇸🇪, "norwegian" 🇳🇴, "danish" 🇩🇰, "finnish" 🇫🇮, "polish" 🇵🇱, "turkish" 🇹🇷, "greek" 🇬🇷. Also accepts any custom string value. |
| className | `string` |  | Additional CSS classes to apply. |
| children | `ReactNode` |  | Override the flag emoji with custom content. |

Other props are passed to `ComponentProps<"span">`.

#### `<VoiceSelectorAge />`

Displays the voice age metadata with muted styling and tabular numbers for consistent alignment.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply. |

Other props are passed to `ComponentProps<"span">`.

#### `<VoiceSelectorDescription />`

Displays a description for the voice with muted styling.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply. |

Other props are passed to `ComponentProps<"span">`.

#### `<VoiceSelectorAttributes />`

Container for grouping voice attributes (gender, accent, age) together. Use with `VoiceSelectorBullet` for separation.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply. |

Other props are passed to `ComponentProps<"div">`.

#### `<VoiceSelectorBullet />`

Displays a bullet separator (•) between voice attributes. Hidden from screen readers via `aria-hidden`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply. |

Other props are passed to `ComponentProps<"span">`.

#### `<VoiceSelectorShortcut />`

Displays keyboard shortcuts for voice items.

Other props are passed to `ComponentProps<typeof CommandShortcut>`.

#### `<VoiceSelectorPreview />`

A button that allows users to preview/play a voice sample before selecting it. Shows play, pause, or loading icons based on state.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| playing | `boolean` |  | Whether the voice is currently playing. Shows pause icon when true. |
| loading | `boolean` |  | Whether the voice preview is loading. Shows loading spinner and disables the button. |
| onPlay | `() => void` |  | Callback fired when the preview button is clicked. |
| className | `string` |  | Additional CSS classes to apply. |

Other props are passed to `Omit<React.ComponentProps<"button">, "children">`.

### Hooks

#### `useVoiceSelector()`

A custom hook for accessing the voice selector context. This hook allows you to access and control the voice selection state from any component nested within `VoiceSelector`.

```tsx
import { useVoiceSelector } from "@/components/ui/voice-selector";

export default function CustomVoiceDisplay() {
  const { value, setValue, open, setOpen } = useVoiceSelector();

  return (
    <div>
      <p>Selected voice: {value ?? "None"}</p>
      <button onClick={() => setOpen(!open)}>Toggle Dialog</button>
    </div>
  );
}
```

#### Return Value

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string \| undefined` |  | The currently selected voice ID. |
| setValue | `(value: string \| undefined) => void` |  | Function to update the selected voice ID. |
| open | `boolean` |  | Whether the dialog is currently open. |
| setOpen | `(open: boolean) => void` |  | Function to control the dialog open state. |
