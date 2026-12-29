import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import ShowCard from "./components/ShowCard";
import ShowPage from "./components/ShowPage";
import WatchlistPage from "./components/WatchlistPage";

export default function App() {
  const navigate = useNavigate();

  const [shows, setShows] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const [loadingShows, setLoadingShows] = useState(true);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchShows() {
      setLoadingShows(true);
      setError("");

      try {
        const res = await fetch("https://api.tvmaze.com/shows", {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("Failed to load shows from TVMaze.");
        }
        const data = await res.json();
        setShows(Array.isArray(data) ? data.slice(0, 36) : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load TV shows. Please check your connection.");
        }
      } finally {
        setLoadingShows(false);
      }
    }

    fetchShows();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!submittedQuery) {
      setSearchResults([]);
      setLoadingSearch(false);
      return;
    }

    const controller = new AbortController();

    async function fetchSearchResults() {
      setLoadingSearch(true);
      setError("");

      try {
        const res = await fetch(
          `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(
            submittedQuery
          )}`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error("Search request failed.");
        }
        const data = await res.json();
        const unwrapped = Array.isArray(data)
          ? data.map((item) => item.show).filter(Boolean)
          : [];
        setSearchResults(unwrapped);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Search failed. Please try again.");
        }
      } finally {
        setLoadingSearch(false);
      }
    }

    fetchSearchResults();
    return () => controller.abort();
  }, [submittedQuery]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      setSubmittedQuery("");
      setSearchResults([]);
      return;
    }
    setSubmittedQuery(trimmed);
    navigate("/");
  }

  function handleClearSearch() {
    setSearchInput("");
    setSubmittedQuery("");
    setSearchResults([]);
    setError("");
  }

  const isSearching = submittedQuery.length > 0;
  const displayedShows = isSearching ? searchResults : shows;
  const isLoading = isSearching ? loadingSearch : loadingShows;

  return (
    <div className="app">
      <Navbar
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        onSearchSubmit={handleSearchSubmit}
        onClearSearch={handleClearSearch}
        hasActiveSearch={isSearching}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              {!isSearching && <HeroBanner />}
              <main className="container section">
                <div className="section-header">
                  <h1>
                    {isSearching
                      ? `Results for "${submittedQuery}"`
                      : "Trending TV Shows"}
                  </h1>
                  <p>
                    {isSearching
                      ? `${displayedShows.length} matching shows`
                      : "Live catalog powered by TVMaze API"}
                  </p>
                </div>

                {error && <div className="error-box">{error}</div>}

                {isLoading ? (
                  <p className="status-msg">Loading shows...</p>
                ) : displayedShows.length === 0 ? (
                  <div className="empty-box">
                    <p>
                      No shows found matching "{submittedQuery || searchInput}".
                    </p>
                  </div>
                ) : (
                  <div className="grid">
                    {displayedShows.map((show) => (
                      <ShowCard key={show.id} show={show} />
                    ))}
                  </div>
                )}
              </main>
            </>
          }
        />

        <Route path="/show/:id" element={<ShowPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
      </Routes>
    </div>
  );
}
