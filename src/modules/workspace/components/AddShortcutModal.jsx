// src/modules/workspace/components/AddShortcutModal.jsx
import { useState } from "react";

function AddShortcutModal({ onAdd, onClose }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [icon, setIcon] = useState("🌐");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;

    let finalUrl = url.trim();
    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = `https://${finalUrl}`;
    }

    onAdd({ name: name.trim(), url: finalUrl, icon: icon.trim() || "🌐" });
    onClose();
  }

  return (
    <div
      onClick={onClose}
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="animate-scale-in w-full max-w-sm rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-glass)]"
      >
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-text)]">
          Add Shortcut
        </h2>

        <label className="mb-3 block">
          <span className="mb-1 block text-xs text-[var(--color-text-muted)]">
            Icon (emoji)
          </span>
          <input
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            maxLength={2}
            className="w-16 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-glass)] px-3 py-2 text-center text-xl text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]/50"
          />
        </label>

        <label className="mb-3 block">
          <span className="mb-1 block text-xs text-[var(--color-text-muted)]">
            Name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Netflix"
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-glass)] px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]/50"
          />
        </label>

        <label className="mb-5 block">
          <span className="mb-1 block text-xs text-[var(--color-text-muted)]">
            URL
          </span>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="netflix.com"
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-glass)] px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]/50"
          />
        </label>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-text)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-transform duration-[var(--duration-fast)] active:scale-95"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddShortcutModal;
