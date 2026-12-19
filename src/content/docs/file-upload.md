### When to use

- Attaching files to a prompt
- Any area that should accept dropped files

### Usage

```tsx
import { FileUpload, FileUploadTrigger, FileUploadContent } from "@/components/ui/file-upload";

<FileUpload onFilesAdded={(files) => setFiles(files)} accept=".pdf,.png">
  <FileUploadTrigger asChild><button>Attach</button></FileUploadTrigger>
  <FileUploadContent>Drop files to upload</FileUploadContent>
</FileUpload>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| onFilesAdded | `(files: File[]) => void` |  | Required. Called with picked or dropped files |
| accept | `string` |  | Accepted file types |
| multiple | `boolean` | `true` | Allow several files |
| disabled | `boolean` | `false` | Turn off picking and dropping |
| asChild (Trigger) | `boolean` | `false` | Use the child as the trigger |
