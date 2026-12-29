import { Link, NavLink } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

export default function Navbar({
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
  onClearSearch,
  hasActiveSearch,
}) {
  const { watchlist } = useWatchlist();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={onClearSearch}>
          <span className="brand-dot" />
          StreamVibe
        </Link>

        <form className="search-box" onSubmit={onSearchSubmit}>
          <input
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Search TV shows..."
            aria-label="Search TV shows"
          />
          <button type="submit" className="btn-search">
            Search
          </button>
          {(searchInput || hasActiveSearch) && (
            <button
              type="button"
              className="btn-ghost"
              onClick={onClearSearch}
            >
              Clear
            </button>
          )}
        </form>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/watchlist" className="watchlist-pill">
            Watchlist: <strong>{watchlist.length}</strong>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
