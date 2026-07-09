// src/modules/workspace/components/hooks/useShortcuts.js
import { useCallback } from "react";
import useLocalStorage from "../../../../hooks/useLocalStorage";
import defaultShortcuts from "../../../../data/shortcuts";

function useShortcuts() {
  const [shortcuts, setShortcuts] = useLocalStorage(
    "ak-browser:shortcuts",
    defaultShortcuts
  );

  const addShortcut = useCallback(
    (shortcut) => {
      setShortcuts((prev) => [
        ...prev,
        { ...shortcut, id: crypto.randomUUID() },
      ]);
    },
    [setShortcuts]
  );

  const removeShortcut = useCallback(
    (id) => {
      setShortcuts((prev) => prev.filter((s) => s.id !== id));
    },
    [setShortcuts]
  );

  const updateShortcut = useCallback(
    (id, updates) => {
      setShortcuts((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
      );
    },
    [setShortcuts]
  );

  return { shortcuts, addShortcut, removeShortcut, updateShortcut };
}

export default useShortcuts;
