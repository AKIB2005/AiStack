### When to use

Use it in a header or settings page when you support light, dark and system themes.

### Usage

Pass `value` and `onChange` to control it (for example with your theme provider's `theme` and `setTheme`), or `defaultValue` to let it manage its own state.

```tsx
const { theme, setTheme } = useTheme();
<ThemeSwitcher value={theme as "light" | "dark" | "system"} onChange={setTheme} />
```
