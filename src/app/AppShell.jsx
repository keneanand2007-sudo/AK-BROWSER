import Background from "../components/layout/AppBackground.jsx";

function AppShell({ children }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <Background />
      {children}
    </main>
  );
}

export default AppShell;