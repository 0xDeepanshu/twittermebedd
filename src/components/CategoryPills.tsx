interface CategoryPillsProps {
  categories: string[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export const CategoryPills = ({
  categories,
  activeCategory,
  setActiveCategory,
}: CategoryPillsProps) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 animate-fade-in-up delay-2 no-scrollbar">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => setActiveCategory(cat)}
          className={`glass-button-pill ${activeCategory === cat ? "active" : ""}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};
