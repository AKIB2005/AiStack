### When to use

The `PackageInfo` component displays package dependency information including version changes and change type badges.

### Features

- Version change display (current → new)
- Color-coded change type badges
- Dependencies list
- Description support

### Props

#### `<PackageInfo />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name | `string` |  | Package name. |
| currentVersion | `string` |  | Current installed version. |
| newVersion | `string` |  | New version being installed. |
| changeType | `"major" \| "minor" \| "patch" \| "added" \| "removed"` |  | Type of version change. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<PackageInfoHeader />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<PackageInfoName />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` |  | Custom name content. Defaults to the name from context. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<PackageInfoChangeType />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` |  | Custom change type label. Defaults to the changeType from context. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<PackageInfoVersion />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` |  | Custom version content. Defaults to version transition display. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<PackageInfoDescription />`

Other props are passed to `HTMLAttributes<HTMLParagraphElement>`.

#### `<PackageInfoContent />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<PackageInfoDependencies />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<PackageInfoDependency />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name | `string` |  | Dependency name. |
| version | `string` |  | Dependency version. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.
