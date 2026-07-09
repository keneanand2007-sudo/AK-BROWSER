// src/components/layout/AppBackground.jsx
function AppBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--color-bg)]">
      {/* base color wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(59,130,246,0.18),transparent),radial-gradient(ellipse_60%_50%_at_100%_100%,rgba(139,92,246,0.14),transparent)]" />

      {/* sci-fi grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
          animation: "grid-pulse 6s ease-in-out infinite",
        }}
      />

      {/* glowing floating orbs */}
      <div
        className="absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-[var(--color-accent)]/25 blur-[100px]"
        style={{ animation: "orb-drift-1 16s ease-in-out infinite" }}
      />
      <div
        className="absolute right-[6%] top-[42%] h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]"
        style={{ animation: "orb-drift-2 20s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-[8%] left-[32%] h-64 w-64 rounded-full bg-[var(--color-accent)]/15 blur-[90px]"
        style={{ animation: "orb-drift-3 14s ease-in-out infinite" }}
      />

      {/* scanline sweep */}
      <div
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[var(--color-accent)]/12 via-transparent to-transparent"
        style={{ animation: "scanline 9s linear infinite" }}
      />

      {/* vignette to keep focus centered */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_45%,var(--color-bg)_100%)]" />
    </div>
  );
}

export default AppBackground;
