import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import { DEMO_MOVIES } from "../data/demoMovies";
import "./trending.css";

const TABS = ["All Trending", "Top Rated", "Newest", "Action"];

function Trending() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState(DEMO_MOVIES);
  const [activeTab, setActiveTab] = useState("All Trending");

  useEffect(() => {
    axios
      .get("http://localhost:5000/movies")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setMovies(res.data);
        }
      })
      .catch(() => { });
  }, []);

  const trendingMovies = useMemo(() => {
    const list = [...movies];

    if (activeTab === "Top Rated") {
      return list.sort(
        (a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0)
      );
    }
    if (activeTab === "Newest") {
      return list.sort(
        (a, b) => parseInt(b.year || 0, 10) - parseInt(a.year || 0, 10)
      );
    }
    if (activeTab === "Action") {
      return list.filter((m) =>
        (m.genre || "").toLowerCase().includes("action")
      );
    }
    return list;
  }, [movies, activeTab]);

  const topMovie = trendingMovies[0] || movies[0];

  return (
    <div className="trending-page">
      <Sidebar />

      <main className="trending-main">
        <header className="trending-header">
          <div>
            <span className="trending-eyebrow">NEW &amp; HOT</span>
            <h1>Trending Now</h1>
          </div>

          <div className="trending-tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`trending-tab ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </header>

        {topMovie && (
          <section
            className="trending-spotlight"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(6, 6, 6, 0.94) 15%, rgba(6, 6, 6, 0.55) 60%, rgba(6, 6, 6, 0.2) 100%),
                linear-gradient(to top, rgba(6, 6, 6, 0.9) 0%, transparent 50%),
                url(${topMovie.cover || topMovie.poster})
              `,
            }}
          >
            <div className="spotlight-content">
              <span className="spotlight-rank">#1 IN TRENDING TODAY</span>
              <h2>{topMovie.name || topMovie.title}</h2>
              <div className="spotlight-meta">
                {topMovie.match && <span className="meta-match">{topMovie.match} Match</span>}
                {topMovie.year && <span>{topMovie.year}</span>}
                {topMovie.duration && <span>{topMovie.duration}</span>}
                {topMovie.rating && <span className="meta-star">★ {topMovie.rating}</span>}
              </div>
              {topMovie.dese && <p className="spotlight-desc">{topMovie.dese}</p>}
              <div className="spotlight-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate("/movies", { state: { movie: topMovie } })}
                >
                  ▶ Watch Now
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => navigate("/movies", { state: { movie: topMovie } })}
                >
                  More Info
                </button>
              </div>
            </div>
          </section>
        )}

        <section className="trending-list-section">
          <div className="trending-list-header">
            <h2>{activeTab}</h2>
            <span>{trendingMovies.length} titles</span>
          </div>

          {trendingMovies.length === 0 ? (
            <div className="trending-empty">
              <p>No trending titles found in this category.</p>
            </div>
          ) : (
            <div className="trending-grid">
              {trendingMovies.map((movie, index) => {
                const title = movie.name || movie.title || "Untitled";
                return (
                  <article
                    key={movie._id || movie.id || `${title}-${index}`}
                    className="trending-card"
                    onClick={() => navigate("/movies", { state: { movie } })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigate("/movies", { state: { movie } });
                      }
                    }}
                  >
                    <div className="trending-card-media">
                      <span className="trending-rank-badge">#{index + 1}</span>
                      {movie.rating && (
                        <span className="trending-rating-badge">★ {movie.rating}</span>
                      )}
                      <img
                        src={movie.poster || movie.cover || DEMO_MOVIES[0].poster}
                        alt={title}
                        loading="lazy"
                      />
                      <div className="trending-card-overlay">
                        <span className="trending-watch-pill">▶ Watch</span>
                      </div>
                    </div>
                    <div className="trending-card-info">
                      <h3>{title}</h3>
                      <p className="trending-card-meta">
                        {[movie.year, movie.genre].filter(Boolean).join(" · ")}
                      </p>
                      {movie.cast && (
                        <p className="trending-card-cast">{movie.cast}</p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Trending;
