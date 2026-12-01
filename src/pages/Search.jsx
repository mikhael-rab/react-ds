import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import searchIcon from "../assets/magnifying-glass.svg";
import Sidebar from "../components/Sidebar";
import { DEMO_MOVIES } from "../data/demoMovies";
import "./search.css";

function Search() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState(DEMO_MOVIES);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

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

  const genres = ["All", "Action", "Crime", "Drama", "Thriller", "Romance"];

  const filteredMovies = movies.filter((movie) => {
    const text = search.trim().toLowerCase();
    const movieGenre = (movie.genre || "").toLowerCase();

    const matchesGenre =
      genre === "All" || movieGenre.includes(genre.toLowerCase());

    const matchesText =
      !text ||
      (movie.name || "").toLowerCase().includes(text) ||
      movieGenre.includes(text) ||
      (movie.cast || "").toLowerCase().includes(text);

    return matchesGenre && matchesText;
  });

  return (
    <div className="search-page">
      <Sidebar />

      <main className="search-main">
        <header className="search-header">
          <div className="search-title-group">
            <span className="search-eyebrow">EXPLORE CATALOG</span>
            <h1>Search</h1>
          </div>

          <div className="search-bar">
            <img src={searchIcon} alt="" className="search-bar-icon" />
            <input
              type="text"
              placeholder="Search titles, genres, or actors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
            {search && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="search-genres">
            {genres.map((item) => (
              <button
                key={item}
                type="button"
                className={`genre-filter-btn ${genre === item ? "active" : ""}`}
                onClick={() => setGenre(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </header>

        <section className="search-results">
          <div className="search-results-bar">
            <h2>{search.trim() ? `Results for "${search.trim()}"` : "All Titles"}</h2>
            <span>{filteredMovies.length} found</span>
          </div>

          {filteredMovies.length === 0 ? (
            <div className="no-results-box">
              <p>No movies matched &ldquo;{search || genre}&rdquo;.</p>
              <button
                type="button"
                className="reset-search-btn"
                onClick={() => {
                  setSearch("");
                  setGenre("All");
                }}
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="search-grid">
              {filteredMovies.map((movie, index) => (
                <article
                  key={movie._id || movie.id || index}
                  className="search-card"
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
                  <div className="search-card-poster">
                    <img
                      src={movie.poster || movie.cover || DEMO_MOVIES[0].poster}
                      alt={movie.name || movie.title || "Movie"}
                      loading="lazy"
                    />
                    {movie.rating && (
                      <span className="search-rating-badge">★ {movie.rating}</span>
                    )}
                    <div className="search-card-hover">
                      <span className="search-play-badge">▶ Watch</span>
                    </div>
                  </div>
                  <div className="search-card-body">
                    <h3>{movie.name}</h3>
                    <p>{[movie.year, movie.genre].filter(Boolean).join(" · ")}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Search;
