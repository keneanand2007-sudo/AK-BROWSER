// src/modules/widgets/components/hooks/useWeather.js
import { useEffect, useState } from "react";

// used only if the user denies location permission (or geolocation is unavailable)
const FALLBACK_LOCATION = { latitude: 20.7, longitude: 77.0 };

const WEATHER_CODES = {
  0: { label: "Clear sky", icon: "☀️" },
  1: { label: "Mostly clear", icon: "🌤️" },
  2: { label: "Partly cloudy", icon: "⛅" },
  3: { label: "Overcast", icon: "☁️" },
  45: { label: "Foggy", icon: "🌫️" },
  48: { label: "Foggy", icon: "🌫️" },
  51: { label: "Light drizzle", icon: "🌦️" },
  53: { label: "Drizzle", icon: "🌦️" },
  55: { label: "Heavy drizzle", icon: "🌧️" },
  61: { label: "Light rain", icon: "🌧️" },
  63: { label: "Rain", icon: "🌧️" },
  65: { label: "Heavy rain", icon: "🌧️" },
  71: { label: "Light snow", icon: "🌨️" },
  73: { label: "Snow", icon: "🌨️" },
  75: { label: "Heavy snow", icon: "❄️" },
  80: { label: "Rain showers", icon: "🌦️" },
  81: { label: "Rain showers", icon: "🌧️" },
  82: { label: "Violent showers", icon: "⛈️" },
  95: { label: "Thunderstorm", icon: "⛈️" },
  96: { label: "Thunderstorm", icon: "⛈️" },
  99: { label: "Thunderstorm", icon: "⛈️" },
};

function describeWeatherCode(code) {
  return WEATHER_CODES[code] ?? { label: "Unknown", icon: "🌡️" };
}

function useWeather() {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: null,
  });

  useEffect(() => {
    let cancelled = false;

    function fetchWeather({ latitude, longitude }) {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

      fetch(url)
        .then((res) => res.json())
        .then((json) => {
          if (cancelled) return;
          const current = json.current;
          setState({
            loading: false,
            error: null,
            data: {
              temperature: Math.round(current.temperature_2m),
              humidity: current.relative_humidity_2m,
              windSpeed: Math.round(current.wind_speed_10m),
              ...describeWeatherCode(current.weather_code),
            },
          });
        })
        .catch(() => {
          if (!cancelled) {
            setState({
              loading: false,
              error: "Weather unavailable",
              data: null,
            });
          }
        });
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) =>
          fetchWeather({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }),
        () => fetchWeather(FALLBACK_LOCATION),
        { timeout: 5000 }
      );
    } else {
      fetchWeather(FALLBACK_LOCATION);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

export default useWeather;
