// Displays the "More Apps" button.

function MoreAppsButton({ onClick }) {
  return (
    <div className="mt-10 flex justify-center">
      <button
        onClick={onClick}
        className="
          rounded-full
          border border-white/10
          bg-white/5
          px-6 py-3
          text-sm font-medium
          backdrop-blur-xl
          transition-all duration-300
          hover:-translate-y-1
          hover:border-blue-400/40
          hover:bg-white/10
        "
      >
        ✦ More Apps
      </button>
    </div>
  );
}

export default MoreAppsButton;