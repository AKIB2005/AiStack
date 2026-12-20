### When to use

The `Commit` component displays commit details including hash, message, author, timestamp, and changed files.

### Features

- Commit hash display with copy button
- Author avatar with initials
- Relative timestamp formatting
- Collapsible file changes list
- Color-coded file status (added/modified/deleted/renamed)
- Line additions/deletions count

### Props

#### `<Commit />`

Other props are passed to `ComponentProps<typeof Collapsible>`.

#### `<CommitHeader />`

Other props are passed to `ComponentProps<typeof CollapsibleTrigger>`.

#### `<CommitAuthor />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitAuthorAvatar />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initials | `string` |  | Author initials to display. |

Other props are passed to `ComponentProps<typeof Avatar>`.

#### `<CommitInfo />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitMessage />`

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<CommitMetadata />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitHash />`

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<CommitSeparator />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` | `"•"` | Custom separator content. |

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<CommitTimestamp />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| date | `Date` |  | Commit date. |
| children | `React.ReactNode` |  | Custom timestamp content. Defaults to relative time. |

Other props are passed to `HTMLAttributes<HTMLTimeElement>`.

#### `<CommitActions />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitCopyButton />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| hash | `string` |  | Commit hash to copy. |
| onCopy | `() => void` |  | Callback after successful copy. |
| onError | `(error: Error) => void` |  | Callback if copying fails. |
| timeout | `number` | `2000` | Duration to show copied state (ms). |

Other props are passed to `ComponentProps<typeof Button>`.

#### `<CommitContent />`

Other props are passed to `ComponentProps<typeof CollapsibleContent>`.

#### `<CommitFiles />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitFile />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitFileInfo />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitFileStatus />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| status | `"added" \| "modified" \| "deleted" \| "renamed"` |  | File change status. |
| children | `React.ReactNode` |  | Custom status label. |

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<CommitFileIcon />`

Other props are passed to `ComponentProps<typeof FileIcon>`.

#### `<CommitFilePath />`

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<CommitFileChanges />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<CommitFileAdditions />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| count | `number` |  | Number of lines added. |

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<CommitFileDeletions />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| count | `number` |  | Number of lines deleted. |

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.
