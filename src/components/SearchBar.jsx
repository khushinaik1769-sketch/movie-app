import { useState } from "react";
import "../styles/searchbar.css";
function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");
  const handleSearch = () => {
    onSearch(search);
  };
  return (
    <div className="search">
            <input
        type="text"
                placeholder="Search Movie..."
    value={search}
     onChange={(e) => setSearch(e.target.value)}
     />
    <button onClick={handleSearch}>
      Search
      </button>
    </div>
  );
}
export default SearchBar;