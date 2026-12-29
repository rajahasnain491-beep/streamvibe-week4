import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";
import ShowCard from "./ShowCard";

export default function WatchlistPage() {
  const { watchlist } = useWatchlist();

  return (
    <main className="container section">
      <div className="section-header">
        <h1>Your Watchlist</h1>
        <p>
          {watchlist.length} saved show{watchlist.length === 1 ? "" : "s"} •
          stored locally with Context & localStorage
        </p>
      </div>

      {watchlist.length === 0 ? (
        <div className="empty-box">
          <p>Your watchlist is empty. Browse shows and click "+ Watchlist" to save them here.</p>
          <Link to="/" className="btn-primary" style={{ marginTop: "12px" }}>
            Explore Shows
          </Link>
        </div>
      ) : (
        <div className="grid">
          {watchlist.map((show) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
      )}
    </main>
  );
}
