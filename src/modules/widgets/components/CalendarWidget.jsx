// src/modules/widgets/components/CalendarWidget.jsx
import GlassCard from "../../../components/ui/GlassCard";

function CalendarWidget() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const monthLabel = today.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const weekLabels = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <GlassCard className="flex flex-col gap-3 p-6">
      <p className="text-sm font-semibold text-[var(--color-text)]">
        {monthLabel}
      </p>

      <div className="grid grid-cols-7 gap-1 text-center">
        {weekLabels.map((label, i) => (
          <span
            key={`label-${i}`}
            className="text-[10px] font-medium uppercase text-[var(--color-text-muted)]"
          >
            {label}
          </span>
        ))}

        {cells.map((day, i) => {
          const isToday = day === today.getDate();
          return (
            <span
              key={`cell-${i}`}
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                day === null
                  ? ""
                  : isToday
                    ? "bg-[var(--color-accent)] font-semibold text-white shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                    : "text-[var(--color-text-muted)]"
              }`}
            >
              {day ?? ""}
            </span>
          );
        })}
      </div>
    </GlassCard>
  );
}

export default CalendarWidget;
