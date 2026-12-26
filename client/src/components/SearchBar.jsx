function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search">Search by name or city:</label>
      <input
        type="text"
        id="search"
        placeholder="e.g., plumber, Kochi..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
