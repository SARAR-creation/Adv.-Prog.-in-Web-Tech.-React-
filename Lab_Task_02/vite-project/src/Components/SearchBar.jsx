function SearchBar({ query, setQuery }) {
  return (
    <input
      className="input"
      placeholder="Search by name or major..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchBar;