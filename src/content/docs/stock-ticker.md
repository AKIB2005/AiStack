### When to use

Use it for watchlists, portfolio rows and finance widgets.

### Usage

Compose `Ticker` with `TickerIcon`, `TickerSymbol`, `TickerPrice` and `TickerPriceChange`. `currency` and `locale` on `Ticker` format the price. `TickerIcon` falls back to the symbol's first letters when there is no image. Set `isPercent` on `TickerPriceChange` to show a percentage.

```tsx
<Ticker currency="EUR" locale="de-DE">
  <TickerIcon symbol="BLOK" />
  <TickerSymbol symbol="BLOK" />
  <TickerPrice price={102.33} />
  <TickerPriceChange change={-1.05} />
</Ticker>
```
