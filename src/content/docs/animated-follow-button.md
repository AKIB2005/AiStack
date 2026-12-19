### When to use

- A follow button that animates in and swaps its label when pressed.

### Usage

```tsx
import AnimatedFollowButton from "@/components/ui/animated-follow-button";

export function Example() {
  return (
    <div className="flex h-40 items-center justify-center">
      <AnimatedFollowButton
        initialText="Follow"
        changeText="Following!"
        className="bg-green-600 text-white dark:bg-green-500 dark:text-green-950"
        changeTextClassName="bg-green-900 text-green-50 dark:bg-green-200 dark:text-green-900"
        animationType="up-to-down"
      />
    </div>
  );
}
```
