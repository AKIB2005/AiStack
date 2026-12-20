### When to use

Use it in articles, docs and chat where links point off-site and a quick preview saves a click.

### Usage

It is a hover card. Wrap the link in `LinkPreviewTrigger` and fill `LinkPreviewContent` with `LinkPreviewImage`, `LinkPreviewTitle` and `LinkPreviewDescription`. Fetch the page's title, description and image on the server and pass them in.

```tsx
<LinkPreview>
  <LinkPreviewTrigger asChild><a href={url}>Read more</a></LinkPreviewTrigger>
  <LinkPreviewContent>
    <LinkPreviewImage src={meta.image} />
    <LinkPreviewTitle>{meta.title}</LinkPreviewTitle>
  </LinkPreviewContent>
</LinkPreview>
```
