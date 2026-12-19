"use client";

import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtItem,
  ChainOfThoughtStep,
  ChainOfThoughtTrigger,
} from "@/registry/aistack/chat/chain-of-thought";

export default function ChainOfThoughtDemo() {
  return (
    <div className="w-full max-w-md">
      <ChainOfThought>
        <ChainOfThoughtStep>
          <ChainOfThoughtTrigger>Understanding the request</ChainOfThoughtTrigger>
          <ChainOfThoughtContent>
            <ChainOfThoughtItem>The user wants to sort a list of 50,000 orders by date</ChainOfThoughtItem>
            <ChainOfThoughtItem>They care about stable ordering for equal dates</ChainOfThoughtItem>
          </ChainOfThoughtContent>
        </ChainOfThoughtStep>
        <ChainOfThoughtStep>
          <ChainOfThoughtTrigger>Comparing approaches</ChainOfThoughtTrigger>
          <ChainOfThoughtContent>
            <ChainOfThoughtItem>Quick sort: fast on average, but not stable</ChainOfThoughtItem>
            <ChainOfThoughtItem>Merge sort: O(n log n) worst case and stable</ChainOfThoughtItem>
          </ChainOfThoughtContent>
        </ChainOfThoughtStep>
        <ChainOfThoughtStep isLast>
          <ChainOfThoughtTrigger>Choosing merge sort</ChainOfThoughtTrigger>
          <ChainOfThoughtContent>
            <ChainOfThoughtItem>Stability matters here, so merge sort is the safer pick</ChainOfThoughtItem>
          </ChainOfThoughtContent>
        </ChainOfThoughtStep>
      </ChainOfThought>
    </div>
  );
}
