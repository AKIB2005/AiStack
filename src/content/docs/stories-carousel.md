### When to use

Use it for a row of stories, featured posts or short videos that people swipe through.

### Usage

`Stories` is a carousel. Inside `StoriesContent`, each `Story` holds a `StoryImage` or `StoryVideo`, optional `StoryOverlay`s for contrast, a `StoryTitle` and a `StoryAuthor` with `StoryAuthorImage` and `StoryAuthorName`.

```tsx
<Stories>
  <StoriesContent>
    <Story className="aspect-[3/4] w-40">
      <StoryImage src={src} alt="" />
      <StoryOverlay side="bottom" />
      <StoryTitle>Blue hour</StoryTitle>
    </Story>
  </StoriesContent>
</Stories>
```
