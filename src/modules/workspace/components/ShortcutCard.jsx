// src/modules/workspace/components/ShortcutCard.jsx
function ShortcutCard({ shortcut, index = 0, onRemove }) {
  const { name, url, icon } = shortcut;

  return (
    <div
      style={{ animationDelay: `${index * 40}ms` }}
      className="animate-fade-in-up group relative"
    >
      {onRemove && (
        <button
          onClick={(e) => {
            e.preventDefault();
            onRemove();
          }}
          aria-label={`Remove ${name}`}
          className="absolute -right-2 -top-2 z-10 hidden h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white shadow-md transition-transform duration-[var(--duration-fast)] hover:scale-110 group-hover:flex"
        >
          ✕
        </button>
      )}

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-glass)] p-4 backdrop-blur-xl transition-all duration-[var(--duration-normal)] ease-out hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:shadow-[0_8px_24px_rgba(59,130,246,0.15)] active:translate-y-0 active:scale-[0.98]"
      >
        <span className="text-3xl transition-transform duration-[var(--duration-normal)] ease-out group-hover:scale-110">
          {icon}
        </span>
        <span className="text-xs font-medium text-[var(--color-text-muted)] transition-colors duration-[var(--duration-fast)] group-hover:text-[var(--color-text)]">
          {name}
        </span>
      </a>
    </div>
  );
}

export default ShortcutCard;
