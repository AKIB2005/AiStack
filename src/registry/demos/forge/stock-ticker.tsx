/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  Ticker,
  TickerIcon,
  TickerPrice,
  TickerPriceChange,
  TickerSymbol,
} from "@/registry/aistack/forge/stock-ticker";

const items = [
  { symbol: "ACME", price: 175.41, change: 2.13 },
  { symbol: "NOVA", price: 478.03, change: 5.2 },
  { symbol: "BLOK", price: 102.33, change: -1.05, currency: "EUR", locale: "de-DE" },
  { symbol: "KITE", price: 2460, change: -120, currency: "JPY", locale: "ja-JP" },
];

export default function StockTickerDemo() {
  return (
    <div className="flex flex-col items-start gap-2">
      {items.map((i) => (
        <Ticker currency={i.currency} key={i.symbol} locale={i.locale}>
          <TickerIcon symbol={i.symbol} />
          <TickerSymbol symbol={i.symbol} />
          <TickerPrice price={i.price} />
          <TickerPriceChange change={i.change} />
        </Ticker>
      ))}
    </div>
  );
}
