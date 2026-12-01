import { useLocation, useNavigate } from "react-router-dom";
import searchIcon from "../assets/magnifying-glass.svg";
import homeIcon from "../assets/house.svg";
import filmIcon from "../assets/film-slate.svg";
import monitorIcon from "../assets/monitor.svg";
import trentIcon from "../assets/trend-up.svg";
import plusIcon from "../assets/plus.svg";
import "./sidebar.css";

const navItems = [
  { label: "Search", path: "/search", icon: searchIcon },
  { label: "Home", path: "/home", icon: homeIcon, matchAlso: ["/"] },
  { label: "Movies", path: "/movies", icon: filmIcon },
  { label: "Profiles", path: "/newlogin", icon: monitorIcon },
  { label: "Trending", path: "/trending", icon: trentIcon },
  { label: "Sign In", path: "/login", icon: plusIcon },
];

function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <aside className="app-sidebar" aria-label="Main navigation">
      <div className="sidebar-brand" onClick={() => navigate("/home")} title="Netflix">
        N
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const isActive =
            pathname === item.path ||
            (item.matchAlso && item.matchAlso.includes(pathname));

          return (
            <button
              key={item.label}
              type="button"
              className={`sidebar-link ${isActive ? "active" : ""}`}
              onClick={() => navigate(item.path)}
              aria-label={item.label}
              title={item.label}
            >
              <img src={item.icon} alt={item.label} />
              <span className="sidebar-tooltip">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
