function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`
        rounded-[var(--radius-lg)]
        border
        border-[var(--color-border)]
        bg-[var(--color-glass)]
        backdrop-blur-xl
        shadow-[var(--shadow-glass)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default GlassCard;