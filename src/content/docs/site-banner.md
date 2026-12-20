### When to use

Use it for site-wide notices: launches, maintenance windows or a required action.

### Usage

Compose `Banner` with `BannerIcon`, `BannerTitle`, `BannerAction` and `BannerClose`. Visibility can be controlled with `visible` and `onClose`, or left to the component with `defaultVisible`. `inset` rounds the corners for use inside a page.

```tsx
<Banner>
  <BannerIcon icon={CircleAlert} />
  <BannerTitle>Scheduled maintenance on Sunday.</BannerTitle>
  <BannerClose />
</Banner>
```
