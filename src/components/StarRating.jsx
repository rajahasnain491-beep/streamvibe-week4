import { useWatchlist } from "../context/WatchlistContext";

export default function StarRating({ showId, size = "md" }) {
  const { getRating, setRating } = useWatchlist();
  const currentRating = getRating(showId);

  return (
    <div className={`star-rating star-${size}`} aria-label="Rate this show">
      {[1, 2, 3, 4, 5].map((num) => {
        const filled = num <= currentRating;
        return (
          <button
            key={num}
            type="button"
            className={`star-btn ${filled ? "filled" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setRating(showId, num);
            }}
            aria-label={`Rate ${num} out of 5 stars`}
            title={`Rate ${num} star${num > 1 ? "s" : ""}`}
          >
            ★
          </button>
        );
      })}
      {currentRating > 0 && (
        <span className="star-label">{currentRating}/5</span>
      )}
    </div>
  );
}
