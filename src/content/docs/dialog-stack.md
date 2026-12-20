### When to use

Use it for short multi-step flows, such as onboarding or setup wizards, where seeing the previous step behind the current one helps.

### Usage

Put a `DialogStackContent` per step inside `DialogStackBody`. `DialogStackNext` and `DialogStackPrevious` move between steps, and `DialogStackOverlay` closes the stack when clicked. Pass `open` and `onOpenChange` to control it.

```tsx
<DialogStack>
  <DialogStackTrigger asChild><Button>Start</Button></DialogStackTrigger>
  <DialogStackOverlay />
  <DialogStackBody>
    <DialogStackContent>{/* step 1 */}</DialogStackContent>
    <DialogStackContent>{/* step 2 */}</DialogStackContent>
  </DialogStackBody>
</DialogStack>
```
