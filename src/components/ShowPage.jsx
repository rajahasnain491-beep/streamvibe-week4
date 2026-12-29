import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";
import { stripHtml } from "../utils/text";
import StarRating from "./StarRating";

const FALLBACK_POSTER =
  "https://via.placeholder.com/420x590/181c24/9aa4b2?text=No+Poster";

export default function ShowPage() {
  const { id } = useParams();
  const { add, remove, isInWatchlist } = useWatchlist();

  const [show, setShow] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadShowDetails() {
      setLoading(true);
      setError("");

      try {
        const [showRes, castRes] = await Promise.all([
          fetch(`https://api.tvmaze.com/shows/${id}`, {
            signal: controller.signal,
          }),
          fetch(`https://api.tvmaze.com/shows/${id}/cast`, {
            signal: controller.signal,
          }),
        ]);

        if (!showRes.ok) {
          throw new Error("Could not load show details.");
        }

        const showData = await showRes.json();
        const castData = castRes.ok ? await castRes.json() : [];

        setShow(showData);
        setCast(Array.isArray(castData) ? castData.slice(0, 10) : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to fetch show details.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadShowDetails();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="container section">
        <p className="status-msg">Loading show details...</p>
      </main>
    );
  }

  if (error || !show) {
    return (
      <main className="container section">
        <div className="error-box">
          <p>{error || "Show not found."}</p>
          <Link to="/" className="btn-primary">
            Back to Shows
          </Link>
        </div>
      </main>
    );
  }

  const saved = isInWatchlist(show.id);
  const poster =
    show?.image?.original || show?.image?.medium || FALLBACK_POSTER;
  const rating = show?.rating?.average ?? "N/A";
  const genres = Array.isArray(show?.genres) ? show.genres : [];

  return (
    <main className="container section">
      <Link to="/" className="back-link">
        ← Back to all shows
      </Link>

      <div className="detail-grid">
        <img
          src={poster}
          alt={show?.name || "Show poster"}
          className="detail-poster"
        />

        <div className="detail-info">
          <h1>{show?.name || "Untitled Show"}</h1>
          <div className="detail-meta">
            <span className="rating-inline">★ {rating}</span>
            {show?.language && <span>{show.language}</span>}
            {show?.status && <span>{show.status}</span>}
          </div>

          <div className="genres">
            {genres.length > 0 ? (
              genres.map((g) => (
                <span key={g} className="genre-tag">
                  {g}
                </span>
              ))
            ) : (
              <span className="genre-tag">General</span>
            )}
          </div>

          <p className="detail-summary">{stripHtml(show?.summary)}</p>

          <div className="detail-rating-block">
            <span className="rate-caption">Your Rating:</span>
            <StarRating showId={show.id} size="lg" />
          </div>

          <button
            type="button"
            className={saved ? "btn-saved" : "btn-primary"}
            onClick={() => (saved ? remove(show.id) : add(show))}
          >
            {saved ? "Remove from Watchlist ✓" : "+ Add to Watchlist"}
          </button>
        </div>
      </div>

      {cast.length > 0 && (
        <section className="cast-section">
          <h2>Cast</h2>
          <div className="cast-grid">
            {cast.map((entry, idx) => (
              <div
                key={`${entry.person?.id || idx}-${entry.character?.id || idx}`}
                className="cast-card"
              >
                <img
                  src={
                    entry.person?.image?.medium ||
                    "https://via.placeholder.com/120x150/181c24/9aa4b2?text=Cast"
                  }
                  alt={entry.person?.name || "Cast member"}
                />
                <div className="cast-name">
                  {entry.person?.name || "Unknown"}
                </div>
                <div className="cast-role">
                  as {entry.character?.name || "Unknown"}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
