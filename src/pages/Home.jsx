import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Title from "../assets/kgf-title.png";
import searchIcon from "../assets/magnifying-glass.svg";
import Sidebar from "../components/Sidebar";
import MovieCard from "../components/MovieCard";
import { DEMO_MOVIES } from "../data/demoMovies";
import "./home.css";

const CATEGORIES = ["All", "Action", "Drama", "Thriller", "Crime", "Romance"];

function Home() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState(DEMO_MOVIES);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:5000/movies")
      .then((response) => {
        if (Array.isArray(response.data) && response.data.length > 0) {
          setMovies(response.data);
        }
      })
      .catch(() => {});
  }, []);

  const featuredMovie = movies[0] || DEMO_MOVIES[0];

  const categoryMovies =
    activeCategory === "All"
      ? movies
      : movies.filter((m) =>
          (m.genre || "").toLowerCase().includes(activeCategory.toLowerCase())
        );

  const actionMovies = movies.filter((m) =>
    (m.genre || "").toLowerCase().includes("action")
  );

  return (
    <div className="netflix-layout">
      <Sidebar />

      <main className="home-main">
        <section className="hero-banner">
          <div className="hero-topbar">
            <span className="hero-brand">NETFLIX</span>
            <div className="hero-top-actions">
              <button
                type="button"
                className="top-search-pill"
                onClick={() => navigate("/search")}
              >
                <img src={searchIcon} alt="" />
                <span>Search movies...</span>
              </button>
              <button
                type="button"
                className="top-profile-btn"
                onClick={() => navigate("/newlogin")}
                title="Switch profile"
              >
                R
              </button>
              <button
                type="button"
                className="top-signin-btn"
                onClick={() => navigate("/login")}
              >
                Sign In
              </button>
            </div>
          </div>

          <div className="hero-content">
            <span className="hero-kicker">N SERIES · FEATURED</span>
            <img src={Title} alt="K.G.F" className="hero-title-logo" />

            <div className="hero-meta">
              <span className="meta-match">{featuredMovie?.match || "98%"} Match</span>
              <span className="meta-text">{featuredMovie?.year || "2018"}</span>
              <span className="meta-pill">HD</span>
              <span className="meta-text">★ {featuredMovie?.rating || "8.2"}/10</span>
              <span className="meta-text">{featuredMovie?.duration || "2h 36m"}</span>
            </div>

            <p className="hero-description">
              {featuredMovie?.dese ||
                "In the 1970s, a fierce rebel rises against brutal oppression in the Kolar Gold Fields to fulfill a promise to his dying mother."}
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate("/movies", { state: { movie: featuredMovie } })}
              >
                ▶ Play
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate("/movies", { state: { movie: featuredMovie } })}
              >
                More Info
              </button>
            </div>
          </div>
        </section>

        <div className="home-categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <section className="home-rows">
          <MovieCard
            title={activeCategory === "All" ? "Trending Now" : `${activeCategory} Picks`}
            movies={categoryMovies}
          />
          {actionMovies.length > 0 && activeCategory === "All" && (
            <MovieCard title="Action Blockbusters" movies={actionMovies} />
          )}
          <MovieCard
            title="Top Picks For You"
            movies={[...movies].reverse()}
          />
        </section>

        <footer className="home-footer">
          <div className="footer-links">
            <Link to="/home">Home</Link>
            <Link to="/trending">Trending</Link>
            <Link to="/search">Search</Link>
            <Link to="/movies">Movies</Link>
            <Link to="/newlogin">Profiles</Link>
            <Link to="/login">Sign In</Link>
          </div>
          <p className="footer-copy">Netflix Clone · Streaming UI</p>
        </footer>
      </main>
    </div>
  );
}

export default Home;
