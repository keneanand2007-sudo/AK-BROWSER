// src/modules/workspace/components/MoreAppsPanel.jsx
import { useEffect, useState } from "react";
import useApps from "./hooks/useApps";
import SearchBar from "./SearchBar";
import CategoryTabs from "./CategoryTabs";
import AppsGrid from "./AppsGrid";
import categories from "../../../constants/categories";

function MoreAppsPanel({ onClose }) {
  const { apps, query, setQuery, category, setCategory } = useApps();
  const [isClosing, setIsClosing] = useState(false);

  function handleClose() {
    setIsClosing(true);
    // wait for the exit animation before actually unmounting
    setTimeout(onClose, 180);
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") handleClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      onClick={handleClose}
      className={`fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-6 backdrop-blur-sm transition-opacity duration-150 ${
        isClosing ? "opacity-0" : "animate-backdrop-in opacity-100"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`mt-16 w-full max-w-4xl rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-glass)] transition-all duration-150 ${
          isClosing ? "scale-95 opacity-0" : "animate-scale-in"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[var(--color-text)]">
            All Apps
          </h2>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="rounded-full p-2 text-[var(--color-text-muted)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-glass)] hover:text-[var(--color-text)]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="mb-4">
          <SearchBar value={query} onChange={setQuery} />
        </div>

        <div className="mb-6">
          <CategoryTabs
            categories={categories}
            activeCategory={category}
            onChange={setCategory}
          />
        </div>

        <AppsGrid apps={apps} />
      </div>
    </div>
  );
}

export default MoreAppsPanel;
