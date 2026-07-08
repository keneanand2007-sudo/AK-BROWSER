// Displays the expandable More Apps panel.

function MoreAppsPanel({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <h3 className="text-2xl font-bold">
        More Apps
      </h3>

      <p className="mt-4 text-gray-400">
        This workspace will contain all available applications.
      </p>

      <button
        onClick={onClose}
        className="mt-6 rounded-xl border border-white/10 px-4 py-2 transition hover:bg-white/10"
      >
        Close
      </button>
    </div>
  );
}

export default MoreAppsPanel;