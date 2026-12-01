import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import maintitle from "../assets/kgf-title.png";
import kgf3Cover from "../assets/kgf3.jpg";
import plus from "../assets/add-circle-line.svg";
import like from "../assets/thumb-up-line.svg";
import Sidebar from "../components/Sidebar";
import MovieCard from "../components/MovieCard";
import { DEMO_MOVIES } from "../data/demoMovies";
import "./movies.css";

function Movies() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedMovie = location.state?.movie;

  const [movies, setMovies] = useState(DEMO_MOVIES);
  const [inList, setInList] = useState(false);
  const [liked, setLiked] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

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

  const coverImage = selectedMovie?.cover || selectedMovie?.poster || kgf3Cover;
  const titleText = selectedMovie?.name || selectedMovie?.title;
  const displayTitle = titleText || "K.G.F: Chapter 1";
  const description = selectedMovie?.dese || DEMO_MOVIES[0].dese;
  const castText = selectedMovie?.cast || DEMO_MOVIES[0].cast;
  const genreText = selectedMovie?.genre || DEMO_MOVIES[0].genre;
  const yearText = selectedMovie?.year || "2018";
  const durationText = selectedMovie?.duration || "2h 36m";
  const ratingText = selectedMovie?.rating || "8.2";
  const matchText = selectedMovie?.match || "98%";

  const handlePlay = () => {
    if (selectedMovie?.video) {
      window.open(selectedMovie.video, "_blank", "noopener,noreferrer");
    } else {
      setIsPlaying(true);
      setPlayerOpen(true);
    }
  };

  return (
    <div className="movies-layout">
      <Sidebar />

      <main className="movies-main">
        <section
          className="movie-hero"
          style={{
            backgroundImage: `
              linear-gradient(to top, var(--bg-primary) 6%, rgba(6, 6, 6, 0.35) 55%, rgba(6, 6, 6, 0.72) 100%),
              linear-gradient(to right, rgba(6, 6, 6, 0.88) 0%, rgba(6, 6, 6, 0.35) 60%, transparent 100%),
              url(${coverImage})
            `,
          }}
        >
          <button
            type="button"
            className="movie-back-btn"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>

          <div className="movie-hero-inner">
            {titleText ? (
              <h1 className="movie-hero-title">{titleText}</h1>
            ) : (
              <img src={maintitle} alt="K.G.F" className="movie-hero-logo" />
            )}

            <div className="movie-stats-row">
              <span className="stat-match">{matchText} Match</span>
              <span>{yearText}</span>
              <span>{durationText}</span>
              <span className="stat-hd">HD</span>
              <span className="stat-rating">★ {ratingText}</span>
            </div>

            <div className="movie-badges">
              {genreText.split(/[,/]/).map((g) => (
                <span key={g.trim()} className="genre-pill">
                  {g.trim()}
                </span>
              ))}
            </div>

            <div className="movie-hero-actions">
              <button type="button" className="btn-primary" onClick={handlePlay}>
                ▶ Play
              </button>
              <button
                type="button"
                className={`icon-action-btn ${inList ? "active" : ""}`}
                onClick={() => setInList((v) => !v)}
                aria-label="Add to My List"
              >
                <img src={plus} alt="" />
                <span>{inList ? "Added" : "My List"}</span>
              </button>
              <button
                type="button"
                className={`icon-action-btn ${liked ? "active" : ""}`}
                onClick={() => setLiked((v) => !v)}
                aria-label="Like"
              >
                <img src={like} alt="" />
                <span>{liked ? "Liked" : "Like"}</span>
              </button>
            </div>
          </div>
        </section>

        <section className="movie-details-grid">
          <div className="detail-card">
            <h2>Synopsis</h2>
            <p>{description}</p>
          </div>

          <div className="detail-card">
            <h2>Cast & Details</h2>
            <p className="detail-cast">
              <span>Starring:</span> {castText}
            </p>
            <p className="detail-genre">
              <span>Genres:</span> {genreText}
            </p>
          </div>
        </section>

        <section className="movie-related">
          <MovieCard title="More Like This" movies={movies} />
        </section>
      </main>

      {playerOpen && (
        <div
          className="player-backdrop"
          onClick={() => setPlayerOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="player-modal" onClick={(e) => e.stopPropagation()}>
            <div
              className="player-screen"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.88), rgba(0,0,0,0.2)), url(${coverImage})`,
              }}
            >
              <button
                type="button"
                className="player-close-btn"
                onClick={() => setPlayerOpen(false)}
                aria-label="Close player"
              >
                ×
              </button>

              <div className="player-center-badge">
                <button
                  type="button"
                  className="player-toggle-btn"
                  onClick={() => setIsPlaying((p) => !p)}
                >
                  {isPlaying ? "❚❚" : "▶"}
                </button>
                <p>
                  {isPlaying ? "Now Playing Preview:" : "Paused:"} {displayTitle}
                </p>
              </div>

              <div className="player-controls">
                <div className="player-progress-track">
                  <div className={`player-progress-fill ${isPlaying ? "playing" : ""}`} />
                </div>
                <div className="player-control-row">
                  <span>{durationText}</span>
                  <span>HD · Stereo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Movies;
