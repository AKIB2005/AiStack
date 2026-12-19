### When to use

- Current temperature, feels-like and today's high and low for a city.

### Usage

```tsx
import WeatherCard from "@/components/ui/weather-widget";

export function Example() {
  return (
    <WeatherCard
      city="Tokyo"
      temperature={19}
      feelsLike={21}
      high={24}
      low={9}
    />
  );
}
```

### How it works

All content is props — `city`, `temperature`, `feelsLike`, `high`, `low` — wired to your weather API in the parent. Typography uses three levels: city label, hero degree, and footer hi/lo. The card uses theme tokens so light and dark modes stay legible without custom hex per theme.
