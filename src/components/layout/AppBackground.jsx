function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base Background */}
      <div className="absolute inset-0 bg-[var(--color-bg)]" />

      {/* Gradient Glow */}
      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[150px]" />

      {/* Aurora */}
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-cyan-400/5 blur-[120px]" />

      <div className="absolute right-0 top-1/3 h-[350px] w-[350px] rounded-full bg-purple-500/5 blur-[120px]" />
    </div>
  );
}

export default Background;