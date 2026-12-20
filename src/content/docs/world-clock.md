### When to use

Use it on team pages, scheduling tools and support dashboards so people can see what time it is for everyone.

### Usage

`RelativeTime` ticks every second unless you pass `time`. Add a `RelativeTimeZone` per `zone` (an IANA name like `Europe/London`) with `RelativeTimeZoneLabel`, `RelativeTimeZoneDate` and `RelativeTimeZoneDisplay`. `dateFormatOptions` and `timeFormatOptions` change the formatting.

```tsx
<RelativeTime>
  <RelativeTimeZone zone="Asia/Tokyo">
    <RelativeTimeZoneLabel>TYO</RelativeTimeZoneLabel>
    <RelativeTimeZoneDisplay />
  </RelativeTimeZone>
</RelativeTime>
```
