import shortcuts from "../../../data/shortcuts";
import ShortcutCard from "./ShortcutCard";

// Displays all homepage shortcuts.

function ShortcutGrid() {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
      {shortcuts.map((shortcut) => (
        <ShortcutCard
          key={shortcut.id}
          {...shortcut}
        />
      ))}
    </div>
  );
}

export default ShortcutGrid;