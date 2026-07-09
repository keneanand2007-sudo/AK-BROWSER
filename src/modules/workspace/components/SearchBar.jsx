// src/modules/workspace/components/SearchBar.jsx
function SearchBar({ value, onChange, placeholder = "Search apps..." }) {
  return (
    <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-glass)] px-4 py-3 backdrop-blur-xl transition-all duration-[var(--duration-normal)] ease-out focus-within:border-[var(--color-accent)]/50 focus-within:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]">
      <svg
        className="h-4 w-4 flex-shrink-0 text-[var(--color-text-muted)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)]"
      />
    </div>
  );
}

export default SearchBar;
