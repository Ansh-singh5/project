function Categoryfilter({ selectedCategory, setCategory, categories }) {
  return (
    <div className="category-filter">
      <button
        type="button"
        className={`filter-button ${selectedCategory === "All" ? "active" : ""}`}
        onClick={() => setCategory("All")}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          type="button"
          key={category}
          className={`filter-button ${selectedCategory === category ? "active" : ""}`}
          onClick={() => setCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default Categoryfilter;
