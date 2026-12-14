function CategoryFilter({ categories, selected, onSelect }) {
  const options = ["all", ...categories];

  return (
    <div className="category-filter">
      {options.map((category) => (
        <button
          key={category}
          className={category === selected ? "chip chip-active" : "chip"}
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
