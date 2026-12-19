"use client";

import CommentReplyCard from "@/registry/aistack/anim/comment-reply-card";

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

export default function CommentReplyCardDemo() {
  return <CommentReplyCard initialComments={initialComments} />;
}
