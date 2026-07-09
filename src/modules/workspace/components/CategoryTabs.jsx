// src/modules/workspace/components/CategoryTabs.jsx
function CategoryTabs({ categories, activeCategory, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-[var(--duration-fast)] ease-out active:scale-95 ${
              isActive
                ? "scale-100 bg-[var(--color-accent)] text-white shadow-[0_4px_14px_rgba(59,130,246,0.35)]"
                : "border border-[var(--color-border)] bg-[var(--color-glass)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/30 hover:text-[var(--color-text)]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryTabs;
