import { Link, useLocation, useNavigate } from "react-router-dom";
import HeartbeatLifeline from "../images/heart-beat-lifeline.svg";
import "../css/navbar.css";

// Same navigation structure as TMD: Home / About / Dashboard, and on the dashboard
// a row of indicator tabs (here the three WBEAT indicators).
export const DASHBOARD_TABS = [
  { label: "Wellbeing", path: "/wellbeing" },
  { label: "Time Poverty", path: "/time-poverty" },
  { label: "Zero-Trip Making", path: "/zero-trip-making" },
];

export function Navbar(): JSX.Element {
  const location = useLocation();
  const navigate = useNavigate();
  const onDashboard = DASHBOARD_TABS.some((t) => t.path === location.pathname);

  return (
    <nav className="wb-navbar shadow-sm">
      <Link to="/" className="wb-brand">
        <img src={HeartbeatLifeline} alt="" className="wb-brand-icon" />
        <span className="wb-brand-text">Wellbeing Estimator for Activities and Travel</span>
        <span className="wb-brand-short">WBEAT</span>
      </Link>
      <div className="wb-nav-right">
        <div className="wb-nav-links">
          <Link to="/" className={`wb-nav-link ${location.pathname === "/" ? "active" : ""}`}>Home</Link>
          <Link to="/about" className={`wb-nav-link ${location.pathname === "/about" ? "active" : ""}`}>About</Link>
          <Link to="/wellbeing" className={`wb-nav-link ${onDashboard ? "active" : ""}`}>Dashboard</Link>
        </div>
        {onDashboard && (
          <div className="wb-nav-options" role="tablist" aria-label="Wellbeing indicators">
            {DASHBOARD_TABS.map((t) => (
              <button
                key={t.path}
                role="tab"
                aria-selected={location.pathname === t.path}
                className={`wb-nav-option ${location.pathname === t.path ? "active" : ""}`}
                onClick={() => navigate(t.path)}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
