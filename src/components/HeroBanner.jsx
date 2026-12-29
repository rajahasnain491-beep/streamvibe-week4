import { useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function HeroBanner() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  return (
    <section className="hero">
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        poster="https://via.placeholder.com/1280x500/0f172a/38bdf8?text=StreamVibe"
      >
        <source
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          type="video/mp4"
        />
      </video>

      <div className="hero-overlay">
        <div className="container hero-content">
          <span className="hero-badge">Featured Hub • Live TVMaze API</span>
          <h1>Discover, Rate & Save Your Favorite Shows</h1>
          <p>
            StreamVibe lets you browse live shows, rate every title from 1 to 5
            stars, and keep a persistent watchlist across every page.
          </p>

          <div className="hero-controls">
            <Link to="/watchlist" className="btn-primary">
              View Watchlist
            </Link>
            <button type="button" className="btn-secondary" onClick={togglePlay}>
              {isPlaying ? "Pause Video" : "Play Video"}
            </button>
            <button type="button" className="btn-ghost" onClick={toggleMute}>
              {isMuted ? "Unmute" : "Mute"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
