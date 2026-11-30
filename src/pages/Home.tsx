import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Home/Footer";
import { hideFlagCounter, tracking } from "../utils/Helpers";
import "../css/landing.css";

// WBEAT landing page — same structure as the TMD homepage:
// hero band, the indicators you can explore, key features, then the footer.

const WellbeingIcon = () => (
  <svg viewBox="0 0 64 64" width="96" height="96" aria-hidden="true">
    <path d="M32 54S9 40.5 9 24.5C9 16.5 15 11 22 11c4.3 0 7.9 2.2 10 5.6C34.1 13.2 37.7 11 42 11c7 0 13 5.5 13 13.5C55 40.5 32 54 32 54z" fill="#dbe8f6" stroke="#3073b9" strokeWidth="2.5" strokeLinejoin="round" />
    <polyline points="14,31 24,31 28,23 33,39 37,29 50,29" fill="none" stroke="#3073b9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TimePovertyIcon = () => (
  <svg viewBox="0 0 64 64" width="96" height="96" aria-hidden="true">
    <circle cx="32" cy="34" r="21" fill="#f3e9e6" stroke="#9a5b4c" strokeWidth="2.5" />
    <path d="M32 34 L32 20" stroke="#9a5b4c" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 34 L42 40" stroke="#9a5b4c" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 13 V8 M26 8 h12" stroke="#9a5b4c" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 13 A21 21 0 0 1 53 34 L32 34 Z" fill="#9a5b4c" opacity="0.18" />
  </svg>
);

const ZeroTripIcon = () => (
  <svg viewBox="0 0 64 64" width="96" height="96" aria-hidden="true">
    <path d="M10 31 L32 12 L54 31" fill="none" stroke="#6b6bb2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 27 V52 H48 V27" fill="#e7e7f5" stroke="#6b6bb2" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="27" y="36" width="10" height="16" fill="#fff" stroke="#6b6bb2" strokeWidth="2" />
    <circle cx="32" cy="27" r="4.5" fill="none" stroke="#6b6bb2" strokeWidth="2.2" />
    <line x1="35.5" y1="23.5" x2="28.5" y2="30.5" stroke="#6b6bb2" strokeWidth="2.2" />
  </svg>
);

const INDICATORS = [
  {
    path: "/wellbeing",
    icon: <WellbeingIcon />,
    title: "Wellbeing",
    text: "Track average daily wellbeing scores since 2003, compare population groups, and see how states rank.",
  },
  {
    path: "/time-poverty",
    icon: <TimePovertyIcon />,
    title: "Time Poverty",
    text: "See who has too little time left for discretionary activities, and how that has changed over the years.",
  },
  {
    path: "/zero-trip-making",
    icon: <ZeroTripIcon />,
    title: "Zero-Trip Making",
    text: "Follow the share of people who make no trips at all in a day, a key indicator of limited mobility.",
  },
];

const FEATURES = [
  {
    title: "Three Activity-Based Indicators",
    text: "WBEAT translates time use and activity participation patterns into three complementary indicators: a wellbeing score, time poverty, and zero-trip making.",
  },
  {
    title: "Two Decades of National Data",
    text: "All indicators are computed from every edition of the American Time Use Survey since 2003, so trends can be tracked from year to year, including through the COVID-19 pandemic.",
  },
  {
    title: "Custom Population Profiles",
    text: "Build your own population subgroups by combining socio-demographic attributes, then compare them with each other and with the national average.",
  },
  {
    title: "Maps, Rankings, and Downloads",
    text: "Explore how each indicator varies across states and years, see the states with the highest and lowest values, and download the underlying numbers.",
  },
];

export function Home(): JSX.Element {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "WBEAT | Home";
    hideFlagCounter();
    tracking();
  }, []);

  return (
    <div className="wb-landing">
      <section className="wb-hero">
        <h1 className="wb-hero-title">WBEAT</h1>
        <p className="wb-hero-subtitle">Wellbeing Estimator for Activities and Travel</p>
        <p className="wb-hero-by">-- by TBD and TOMNET University Transportation Centers</p>
        <button className="wb-btn" onClick={() => navigate("/wellbeing")}>GO TO DASHBOARD</button>
      </section>

      <div className="wb-landing-body">
        <p className="wb-intro">
          Measurement of wellbeing is critical for addressing social disparities and promoting equitable and
          sustainable living. WBEAT presents three activity and time use based indicators, designed to assess how
          wellbeing has changed over time and place for different population subgroups in the United States.
        </p>

        <h2 className="wb-section-title">Explore Wellbeing Trends in the American Time Use Survey</h2>
        <div className="wb-indicators">
          {INDICATORS.map((i) => (
            <Link key={i.path} to={i.path} className="wb-indicator">
              {i.icon}
              <span className="wb-indicator-title">{i.title}</span>
              <span className="wb-indicator-text">{i.text}</span>
            </Link>
          ))}
        </div>

        <h2 className="wb-section-title">Key Features</h2>
        <div className="wb-features">
          {FEATURES.map((f, idx) => (
            <div key={f.title} className={`wb-feature ${idx % 2 === 0 ? "shaded" : ""}`}>
              <span className="wb-feature-num">{idx + 1}</span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="wb-cta">
          <button className="wb-btn" onClick={() => navigate("/wellbeing")}>GO TO DASHBOARD</button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
