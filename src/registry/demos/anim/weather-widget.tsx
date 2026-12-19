"use client";

import WeatherCard from "@/registry/aistack/anim/weather-widget";

export default function WeatherWidgetDemo() {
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
