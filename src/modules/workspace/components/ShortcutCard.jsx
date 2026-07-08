// Displays a single workspace shortcut.

function ShortcutCard({ name, url, icon }) {
  const handleClick = () => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      onClick={handleClick}
      className="
        group
        flex flex-col items-center justify-center
        gap-3
        rounded-2xl
        border border-white/10
        bg-white/5
        p-8
        backdrop-blur-xl
        transition-all duration-300
        hover:-translate-y-1
        hover:border-blue-400/40
        hover:shadow-2xl
      "
    >
      <div className="text-5xl transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>

      <span className="text-sm font-medium text-white">
        {name}
      </span>
    </button>
  );
}

export default ShortcutCard;