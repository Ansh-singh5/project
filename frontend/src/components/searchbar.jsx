function SearchBar({ search, setSearch }) {
  return (
    <div className="search-wrapper">
      <input
        className="search-input"
        type="text"
        placeholder="Search fashion, laptops, mobile products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar