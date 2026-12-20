### When to use

Use it above a hero heading or in a changelog to point people at something new.

### Usage

Compose `Announcement`, `AnnouncementTag` and `AnnouncementTitle`. Set `themed` when you give the badge your own background and text colors, so the tag picks up a translucent background.

```tsx
<Announcement>
  <AnnouncementTag>New</AnnouncementTag>
  <AnnouncementTitle>Agent runs now stream live</AnnouncementTitle>
</Announcement>
```
