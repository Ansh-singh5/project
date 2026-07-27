function Sortdropdown({ sort, setSort }) {
  return (
    <div className="sort-dropdown">
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort products</option>
        <option value="Pricelowtohigh">Price: low to high</option>
        <option value="Pricehightolow">Price: high to low</option>
        <option value="Rating">Rating</option>
        <option value="Newest">Newest</option>
      </select>
    </div>
  );
}

export default Sortdropdown