import { createContext, useContext, useEffect, useState } from "react";

const WATCHLIST_KEY = "watchlist";
const RATINGS_KEY = "streamvibe_ratings";

const WatchlistContext = createContext(null);

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(WATCHLIST_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [ratings, setRatings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(RATINGS_KEY)) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [watchlist]);

  useEffect(() => {
    try {
      localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
    } catch {
      // Ignore storage quota errors
    }
  }, [ratings]);

  function add(show) {
    if (!show || !show.id) return;
    setWatchlist((prev) => {
      if (prev.some((item) => item.id === show.id)) return prev;
      const showSummary = {
        id: show.id,
        name: show.name || "Untitled Show",
        image: show.image || null,
        rating: show.rating || { average: null },
        genres: Array.isArray(show.genres) ? show.genres : [],
        summary: show.summary || "",
      };
      return [...prev, showSummary];
    });
  }

  function remove(showId) {
    setWatchlist((prev) => prev.filter((item) => item.id !== showId));
  }

  function isInWatchlist(showId) {
    return watchlist.some((item) => item.id === showId);
  }

  function setRating(showId, score) {
    setRatings((prev) => ({
      ...prev,
      [showId]: score,
    }));
  }

  function getRating(showId) {
    return ratings[showId] || 0;
  }

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        add,
        remove,
        isInWatchlist,
        ratings,
        setRating,
        getRating,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error("useWatchlist must be used inside a WatchlistProvider");
  }
  return ctx;
}
