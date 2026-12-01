import { useNavigate } from "react-router-dom";
import "./newlogin.css";

const PROFILES = [
  { name: "Rabeeh", color: "#e50914", badge: "R" },
  { name: "Movies", color: "#2563eb", badge: "M" },
  { name: "Family", color: "#16a34a", badge: "F" },
  { name: "Kids", color: "#f59e0b", badge: "K" },
];

function Newlogin() {
  const navigate = useNavigate();

  return (
    <div className="profiles-page">
      <header className="profiles-header">
        <span className="profiles-logo" onClick={() => navigate("/home")}>
          NETFLIX
        </span>
      </header>

      <main className="profiles-main">
        <h1>Who&apos;s watching?</h1>

        <div className="profiles-grid">
          {PROFILES.map((profile) => (
            <button
              key={profile.name}
              type="button"
              className="profile-tile"
              onClick={() => navigate("/home")}
            >
              <div
                className="profile-avatar"
                style={{ backgroundColor: profile.color }}
              >
                <span>{profile.badge}</span>
              </div>
              <span className="profile-name">{profile.name}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="profiles-signin-btn"
          onClick={() => navigate("/login")}
        >
          Switch Account
        </button>
      </main>
    </div>
  );
}

export default Newlogin;
