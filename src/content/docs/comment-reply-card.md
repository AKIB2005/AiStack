### When to use

- Type a comment and it animates in at the top of the thread.

### Usage

```tsx
import CommentReplyCard from "@/components/ui/comment-reply-card";

const initialComments = [
  {
    id: 1,
    user: "Mike",
    text: [
      "Is it just me, or is the font size on this page designed for ants?",
    ],
    time: "13 hours ago",
    avatarColor: "#e8824b",
  },
];

export function Example() {
  return <CommentReplyCard initialComments={initialComments} />;
}
```
