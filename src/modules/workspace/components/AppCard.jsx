// src/modules/workspace/components/AppCard.jsx
import GlassCard from "../../../components/ui/GlassCard";

function AppCard({ app, index = 0 }) {
  const { name, url, icon, category, featured } = app;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ animationDelay: `${index * 30}ms` }}
      className="animate-fade-in-up block"
    >
      <GlassCard className="group relative flex flex-col gap-3 overflow-hidden p-5 transition-all duration-[var(--duration-normal)] ease-out hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:shadow-[0_10px_30px_rgba(59,130,246,0.18)] active:translate-y-0 active:scale-[0.98]">
        {featured && (
          <span className="absolute right-3 top-3 rounded-full bg-[var(--color-accent)]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-accent)]">
            Featured
          </span>
        )}
        <span className="text-3xl transition-transform duration-[var(--duration-normal)] ease-out group-hover:scale-110">
          {icon}
        </span>
        <div>
          <p className="font-semibold text-[var(--color-text)]">{name}</p>
          <p className="text-xs text-[var(--color-text-muted)]">{category}</p>
        </div>
      </GlassCard>
    </a>
  );
}

export default AppCard;
