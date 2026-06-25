import { FILTER_TABS } from "../../../entities/routine";
import type { CategoryFilter } from "../../../entities/routine";
import "./CategoryTabs.css";

type CategoryTabsProps = {
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
};

export function CategoryTabs({
  selectedCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  return (
    <nav className="category-tabs" aria-label="카테고리 필터">
      {FILTER_TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          className={`category-tabs__tab ${
            selectedCategory === tab.value ? "category-tabs__tab--active" : ""
          }`}
          onClick={() => onSelectCategory(tab.value)}
          aria-pressed={selectedCategory === tab.value}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
