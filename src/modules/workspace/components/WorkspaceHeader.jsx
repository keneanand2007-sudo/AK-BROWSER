// src/modules/workspace/components/WorkspaceHeader.jsx
import MoreAppsButton from "./MoreAppsButton";

function WorkspaceHeader({ onOpenMoreApps }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-[var(--color-text)]">
          Your Shortcuts
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Quick access to the tools you use every day.
        </p>
      </div>
      <MoreAppsButton onClick={onOpenMoreApps} />
    </div>
  );
}

export default WorkspaceHeader;
