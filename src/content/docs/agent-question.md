### When to use

The `Question` component presents a human-in-the-loop question as an immediately actionable form. Use it when an AI workflow pauses for structured input instead of hiding the prompt inside a tool details view.

### Usage

```tsx
import {
  Question,
  QuestionActions,
  QuestionDescription,
  QuestionInput,
  QuestionOption,
  QuestionOptions,
  QuestionPrompt,
  QuestionSubmit,
} from "@/components/ui/agent-question";

<Question
  onSubmit={async ({ selectedValues, text }) => {
    await respondToQuestion({ selectedValues, text });
  }}
  selectionMode="multiple"
>
  <QuestionPrompt>What should the project include?</QuestionPrompt>
  <QuestionDescription>
    Choose any features and add details if needed.
  </QuestionDescription>
  <QuestionOptions aria-label="Project features">
    <QuestionOption value="authentication">Authentication</QuestionOption>
    <QuestionOption value="database">Database</QuestionOption>
    <QuestionOption value="payments">Payments</QuestionOption>
  </QuestionOptions>
  <QuestionInput
    aria-label="Additional requirements"
    placeholder="Add any other requirements…"
  />
  <QuestionActions>
    <QuestionSubmit>Answer</QuestionSubmit>
  </QuestionActions>
</Question>;
```

Render only the parts the question supports. `QuestionSubmit` remains disabled until the user selects an option or enters non-whitespace text. The component trims freeform text before calling `onSubmit`.

### Props

#### `<Question />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `QuestionValue` |  | The controlled question draft. |
| defaultValue | `QuestionValue` | `{ selectedValues: [], text: "" }` | The initial question draft when the component is uncontrolled. |
| selectionMode | `"single" \| "multiple"` | `"single"` | Whether options behave as a single-choice radio group or multiple-choice checkboxes. |
| disabled | `boolean` | `false` | Disables the input, options, and submit action. |
| onValueChange | `(value: QuestionValue) => void` |  | Called whenever the draft selection or text changes. |
| onSubmit | `(response: QuestionResponse, event: React.FormEvent<HTMLFormElement>) => void \| Promise<void>` |  | Called with the selected values, optional trimmed text, and original form event. May return a promise for asynchronous responses. |

Other props are passed to `ComponentProps<"form">`.

#### `<QuestionPrompt />`

Displays the question text. Props extend `React.HTMLAttributes<HTMLParagraphElement>`.

#### `<QuestionDescription />`

Displays supporting instructions. Props extend `React.HTMLAttributes<HTMLParagraphElement>`.

#### `<QuestionOptions />`

Groups `QuestionOption` children and applies radio-group or checkbox-group semantics based on `selectionMode`. Props extend `React.HTMLAttributes<HTMLDivElement>`.

#### `<QuestionOption />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string` |  | The stable value included in selectedValues when the option is selected. |

Other props are passed to `ComponentProps<typeof Button>`.

#### `<QuestionInput />`

A controlled textarea backed by the question draft's `text` value. Props extend `React.ComponentProps<typeof Textarea>`.

#### `<QuestionActions />`

A container for the submit action or other controls. Props extend `React.HTMLAttributes<HTMLDivElement>`.

#### `<QuestionSubmit />`

Submits the current response and disables itself while the response is empty or the question is disabled. Props extend `React.ComponentProps<typeof Button>`.
