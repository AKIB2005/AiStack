### When to use

- An FAQ that reads like a chat: questions open into reply bubbles with smooth animation.

### Usage

```tsx
import Faq from "@/components/ui/chat-faq";

const faqData = [
  {
    id: 1,
    question: "How late does the internet close?",
    answer: "The internet doesn't close. It's available 24/7.",
    icon: "❤️",
    iconPosition: "right",
  },
  {
    id: 2,
    question: "Do I need a license to browse this website?",
    answer: "No, you don't need a license to browse this website.",
  },
  {
    id: 3,
    question: "What flavour are the cookies?",
    answer:
      "Our cookies are digital, not edible. They're used for website functionality.",
  },
  {
    id: 4,
    question: "Can I get lost here?",
    answer: "Yes, but we do have a return policy",
    icon: "⭐",
    iconPostion: "left",
  },
  {
    id: 5,
    question: "What if I click the wrong button?",
    answer: "Don't worry, you can always go back or refresh the page.",
  },
];

export function Example() {
  return <Faq data={faqData} />;
}
```
