// src/modules/workspace/components/AppsGrid.jsx
import AppCard from "./AppCard";

function AppsGrid({ apps }) {
  if (!apps.length) {
    return (
      <p className="animate-fade-in-up py-10 text-center text-sm text-[var(--color-text-muted)]">
        No apps found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {apps.map((app, index) => (
        <AppCard key={app.id} app={app} index={index} />
      ))}
    </div>
  );
}

export default AppsGrid;
