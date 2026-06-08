import styles from "../styles/App.module.css";

// List of filter options — rendered using .map() (List Rendering)
const FILTERS = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "completed", label: "Completed" },
  { id: "health", label: "Health" },
  { id: "fitness", label: "Fitness" },
  { id: "mind", label: "Mind" },
  { id: "learning", label: "Learning" },
  { id: "productivity", label: "Productivity" },
  { id: "lifestyle", label: "Lifestyle" },
];

/**
 * FilterBar Component
 *
 * Props:
 *  - active   {string}   Currently active filter id
 *  - onFilter {function} Callback when a filter is selected
 */
function FilterBar({ active, onFilter }) {
  return (
    <div className={styles.filterBar} role="tablist" aria-label="Filter habits">
      {/* LIST RENDERING: map over filters array to render buttons */}
      {FILTERS.map((filter) => (
        <button
          key={filter.id}
          role="tab"
          aria-selected={active === filter.id}
          /* Conditional Rendering: apply active class when selected */
          className={`${styles.filterBtn} ${active === filter.id ? styles.active : ""}`}
          onClick={() => onFilter(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
