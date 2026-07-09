// src/modules/workspace/components/ShortcutGrid.jsx
import { useState } from "react";
import useShortcuts from "./hooks/useShortcuts";
import ShortcutCard from "./ShortcutCard";
import AddShortcutModal from "./AddShortcutModal";

function ShortcutGrid() {
  const { shortcuts, addShortcut, removeShortcut } = useShortcuts();
  const [isAdding, setIsAdding] = useState(false);

  return (
    <>
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
        {shortcuts.map((shortcut, index) => (
          <ShortcutCard
            key={shortcut.id}
            shortcut={shortcut}
            index={index}
            onRemove={() => removeShortcut(shortcut.id)}
          />
        ))}

        <button
          onClick={() => setIsAdding(true)}
          style={{ animationDelay: `${shortcuts.length * 40}ms` }}
          className="animate-fade-in-up flex flex-col items-center justify-center gap-2 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] p-4 text-[var(--color-text-muted)] transition-all duration-[var(--duration-normal)] hover:border-[var(--color-accent)]/40 hover:text-[var(--color-text)]"
        >
          <span className="text-2xl">+</span>
          <span className="text-xs font-medium">Add</span>
        </button>
      </div>

      {isAdding && (
        <AddShortcutModal
          onAdd={addShortcut}
          onClose={() => setIsAdding(false)}
        />
      )}
    </>
  );
}

export default ShortcutGrid;
