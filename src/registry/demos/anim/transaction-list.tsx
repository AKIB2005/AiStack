"use client";

import { ChefHat, Receipt, Signal } from "lucide-react";
import TransactionList from "@/registry/aistack/anim/transaction-list";

const transactions = [
  {
    id: "67593",
    name: "Netflix",
    type: "Subscription",
    amount: -6.99,
    date: "September 26",
    time: "12:01 am",
    icon: <Receipt className="size-4" />,
    paymentMethod: "Credit Card",
    cardLastFour: "9342",
    cardType: "visa",
  },
  {
    id: "67482",
    name: "Verizon",
    type: "Mobile Recharge",
    amount: -4.05,
    date: "September 24",
    time: "05:18 pm",
    icon: <Signal className="size-4" />,
    paymentMethod: "Credit Card",
    cardLastFour: "2316",
    cardType: "mastercard",
  },
  {
    id: "52363",
    name: "Figma",
    type: "Subscription",
    amount: -15.0,
    date: "September 15",
    time: "01:11 pm",
    icon: <Receipt className="size-4" />,
    paymentMethod: "Credit Card",
    cardLastFour: "9342",
    cardType: "visa",
  },
  {
    id: "54635",
    name: "Rive",
    type: "Subscription",
    amount: -32.0,
    date: "September 16",
    time: "02:11 pm",
    icon: <Receipt className="size-4" />,
    paymentMethod: "Credit Card",
    cardLastFour: "9342",
    cardType: "mastercard",
  },
  {
    id: "52342",
    name: "Big Belly Burger",
    type: "Restaurant",
    amount: -12.05,
    date: "September 12",
    time: "09:06 pm",
    icon: <ChefHat className="size-4" />,
    paymentMethod: "Credit Card",
    cardLastFour: "2316",
    cardType: "visa",
  },
];

export default function TransactionListDemo() {
  return <TransactionList transactions={transactions} />;
}
