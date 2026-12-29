import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";
import { stripHtml } from "../utils/text";
import StarRating from "./StarRating";

const FALLBACK_POSTER =
  "https://via.placeholder.com/210x295/181c24/9aa4b2?text=No+Poster";

export default function ShowCard({ show }) {
  const { add, remove, isInWatchlist } = useWatchlist();
  const saved = isInWatchlist(show.id);

  const poster = show?.image?.medium || FALLBACK_POSTER;
  const rating = show?.rating?.average ?? "N/A";
  const genres = Array.isArray(show?.genres) ? show.genres.slice(0, 2) : [];

  function handleToggle() {
    if (saved) {
      remove(show.id);
    } else {
      add(show);
    }
  }

  return (
    <article className="card">
      <Link to={`/show/${show.id}`} className="card-poster-wrap">
        <img
          src={poster}
          alt={show?.name || "Show poster"}
          className="card-poster"
          loading="lazy"
        />
        <span className="rating-badge">★ {rating}</span>
      </Link>

      <div className="card-body">
        <Link to={`/show/${show.id}`} className="card-title">
          {show?.name || "Untitled Show"}
        </Link>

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

        <p className="card-summary">{stripHtml(show?.summary)}</p>

        <div className="card-rating-row">
          <span className="rate-caption">Your Rating:</span>
          <StarRating showId={show.id} size="sm" />
        </div>

        <div className="card-actions">
          <Link to={`/show/${show.id}`} className="btn-secondary">
            Details
          </Link>
          <button
            type="button"
            className={saved ? "btn-saved" : "btn-primary"}
            onClick={handleToggle}
          >
            {saved ? "Saved ✓" : "+ Watchlist"}
          </button>
        </div>
      </div>
    </article>
  );
}
