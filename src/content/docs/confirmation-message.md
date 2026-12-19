### When to use

- An animated success message with a check, a name and a short description.

### Usage

```tsx
import ConfirmationMessage from "@/components/ui/confirmation-message";

export function Example() {
  return (
    <ConfirmationMessage
      successMessage="Process Successful"
      labelName="AiStack"
      labelMessage={`The Confirmation Message component is a sleek, animated UI element that displays a checkmark with a success message.
      It expands to reveal a personalized detailed description of the process.`}
    />
  );
}
```
