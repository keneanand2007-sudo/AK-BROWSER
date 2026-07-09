// src/modules/workspace/components/MoreAppsButton.jsx
function MoreAppsButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-glass)] px-4 py-2 text-sm font-medium text-[var(--color-text)] backdrop-blur-xl transition-all duration-[var(--duration-normal)] ease-out hover:-translate-y-0.5 hover:border-[var(--color-accent)]/50 hover:shadow-[0_6px_18px_rgba(59,130,246,0.2)] active:translate-y-0 active:scale-95"
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
      More Apps
    </button>
  );
}

export default MoreAppsButton;
