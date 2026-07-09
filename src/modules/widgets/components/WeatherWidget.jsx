// src/modules/widgets/components/WeatherWidget.jsx
import GlassCard from "../../../components/ui/GlassCard";
import useWeather from "./hooks/useWeather";

function WeatherWidget() {
  const { loading, error, data } = useWeather();

  return (
    <GlassCard className="flex flex-col gap-3 p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
        Live Weather
      </p>

      {loading && (
        <p className="text-sm text-[var(--color-text-muted)]">Locating…</p>
      )}

      {error && (
        <p className="text-sm text-[var(--color-text-muted)]">{error}</p>
      )}

      {data && (
        <div className="flex items-center gap-4">
          <span
            className="text-5xl"
            style={{ filter: "drop-shadow(0 0 10px rgba(59,130,246,0.4))" }}
          >
            {data.icon}
          </span>
          <div>
            <p className="text-3xl font-bold text-[var(--color-text)]">
              {data.temperature}°C
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {data.label}
            </p>
            <p className="mt-1 text-[10px] text-[var(--color-text-muted)]">
              💧 {data.humidity}% · 🌬️ {data.windSpeed} km/h
            </p>
          </div>
        </div>
      )}
    </GlassCard>
  );
}

export default WeatherWidget;
