### When to use

Use it in docs and READMEs to show one command for several package managers or tools.

### Usage

`Snippet` is a tabs root, so it takes `value` and `onValueChange`. Put `SnippetTabsTrigger`s in `SnippetTabsList`, a `SnippetCopyButton` with the active command as `value`, and one `SnippetTabsContent` per command.

```tsx
<Snippet value={tab} onValueChange={setTab}>
  <SnippetHeader>
    <SnippetTabsList><SnippetTabsTrigger value="npm">npm</SnippetTabsTrigger></SnippetTabsList>
    <SnippetCopyButton value="npm install date-fns" />
  </SnippetHeader>
  <SnippetTabsContent value="npm">npm install date-fns</SnippetTabsContent>
</Snippet>
```
