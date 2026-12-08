import { Link, useLocation } from "react-router-dom";
import HeartbeatLifeline from "../images/heart-beat-lifeline.svg";
import "../css/navbar.css";

// Home / About | Wellbeing / Time Poverty / Zero-Trip Making (Irfan, Nov 30: the three indicators sit in the top bar).
export const DASHBOARD_TABS = [
  { label: "Wellbeing", path: "/wellbeing" },
  { label: "Time Poverty", path: "/time-poverty" },
  { label: "Zero-Trip Making", path: "/zero-trip-making" },
];

export function Navbar(): JSX.Element {
  const location = useLocation();

  return (
    <nav className="wb-navbar shadow-sm">
      <Link to="/" className="wb-brand">
        <img src={HeartbeatLifeline} alt="" className="wb-brand-icon" />
        <span className="wb-brand-text">Wellbeing Estimator for Activities and Travel</span>
        <span className="wb-brand-short">WBEAT</span>
      </Link>
      <div className="wb-nav-links">
        <Link to="/" className={`wb-nav-link ${location.pathname === "/" ? "active" : ""}`}>Home</Link>
        <Link to="/about" className={`wb-nav-link ${location.pathname === "/about" ? "active" : ""}`}>About</Link>
        <span className="wb-nav-sep" aria-hidden="true">|</span>
        {DASHBOARD_TABS.map((t) => (
          <Link key={t.path} to={t.path} className={`wb-nav-link ${location.pathname === t.path ? "active" : ""}`}
            aria-current={location.pathname === t.path ? "page" : undefined}>{t.label}</Link>
        ))}
      </div>
    </nav>
  );
}
