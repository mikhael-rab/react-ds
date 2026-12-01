import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { DEMO_MOVIES } from "../data/demoMovies";
import "./moviecard.css";

function MovieCard({ title = "Trending", movies = [] }) {
  const navigate = useNavigate();
  const trackRef = useRef(null);

  if (!Array.isArray(movies) || !movies.length) return null;

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 440,
      behavior: "smooth",
    });
  };

  return (
    <div className="movie-row">
      <div className="row-header">
        <h2 className="row-title">{title}</h2>
        <div className="row-arrows">
          <button
            type="button"
            className="row-arrow-btn"
            onClick={() => scrollTrack(-1)}
            aria-label={`Scroll ${title} left`}
          >
            ‹
          </button>
          <button
            type="button"
            className="row-arrow-btn"
            onClick={() => scrollTrack(1)}
            aria-label={`Scroll ${title} right`}
          >
            ›
          </button>
        </div>
      </div>

      <div className="movie-track" ref={trackRef}>
        {movies.map((item, index) => {
          const name = item.name || item.title || "Untitled";
          const poster = item.poster || item.cover || DEMO_MOVIES[0].poster;

          return (
            <article
              key={item._id || item.id || `${name}-${index}`}
              className="movie-poster-card"
              onClick={() => navigate("/movies", { state: { movie: item } })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate("/movies", { state: { movie: item } });
                }
              }}
            >
              <img src={poster} alt={name} loading="lazy" />
              {item.rating && <span className="poster-rating">★ {item.rating}</span>}
              <div className="poster-overlay">
                <span className="poster-play">▶</span>
                <div className="poster-meta">
                  <h3>{name}</h3>
                  <p>{[item.year, item.genre].filter(Boolean).join(" · ")}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default MovieCard;
