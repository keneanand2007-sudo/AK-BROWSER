// src/modules/widgets/components/ClockWidget.jsx
import { useEffect, useState } from "react";
import GlassCard from "../../../components/ui/GlassCard";

function ClockWidget() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = ((hours + 11) % 12) + 1;
  const pad = (n) => String(n).padStart(2, "0");

  const circumference = 2 * Math.PI * 34;
  const progress = (seconds / 60) * circumference;

  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <GlassCard className="flex flex-col items-center gap-4 p-6">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90">
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="3"
          />
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            className="transition-all duration-1000 ease-linear"
            style={{ filter: "drop-shadow(0 0 4px var(--color-accent))" }}
          />
        </svg>
        <span className="text-2xl">🛰️</span>
      </div>

      <div className="text-center">
        <p
          className="text-4xl font-bold tabular-nums text-[var(--color-text)]"
          style={{ textShadow: "0 0 18px rgba(59,130,246,0.5)" }}
        >
          {pad(displayHours)}:{pad(minutes)}
          <span className="text-[var(--color-accent)]">:{pad(seconds)}</span>
          <span className="ml-2 text-lg text-[var(--color-text-muted)]">
            {period}
          </span>
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
          {dateLabel}
        </p>
      </div>
    </GlassCard>
  );
}

export default ClockWidget;
