import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/results/search/${encodeURIComponent(search)}`);
    }
  };

  return (
    <div>
      <nav className="navbar">
        <div className="container-fluid">
          <h2 className="navbar-heading" onClick={() => navigate("/")}> ORBIT TIMES</h2>
          <form className="d-flex" role="search" onSubmit={handleSearch}>
            <input
              className="form-control me-2 custom-search-input"
              type="search"
              placeholder="Search"
              aria-label="Search"
              value={search}
              onChange={handleInput}
            />
            <button
              className="btn custom-search-button"
              type="submit"
            >
              Search
            </button>
          </form>
        </div>
      </nav>
  {/* Homepage and Card removed from Navbar, handled by routes */}
    </div>
  );
};

export default Navbar;
