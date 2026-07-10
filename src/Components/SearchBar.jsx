function SearchBar({
  searchTerm,
  setSearchTerm,
  handleSearch,
}) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
      />

      <button onClick={handleSearch}>
        SEARCH
      </button>
    </div>
  );
}

export default SearchBar;