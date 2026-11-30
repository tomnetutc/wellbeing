import "../../App.css";
import usDotLogo from "../../images/logos/us-dot.png";
import utAustinLogo from "../../images/logos/utaustin.png";
import tbdLogo from "../../images/logos/tbd.png";
import tomnetLogo from "../../images/logos/tomnet.png";
import asuLogo from "../../images/logos/asu.png";

// Same footer layout as the other TBD / TOMNET dashboards (TMD, T3D, CARE).
// The #visit-count and #total-count spans are filled in by tracking() in utils/Helpers.
const SPONSORS = [
  { href: "https://www.transportation.gov/", src: usDotLogo, alt: "U.S. Department of Transportation", width: 230 },
  { href: "https://www.utexas.edu/", src: utAustinLogo, alt: "The University of Texas at Austin", width: 160 },
  { href: "https://tbd.ctr.utexas.edu/", src: tbdLogo, alt: "TBD National Center", width: 195 },
  { href: "https://tomnet-utc.engineering.asu.edu/", src: tomnetLogo, alt: "TOMNET Transportation Center", width: 270 },
  { href: "https://www.asu.edu/", src: asuLogo, alt: "Arizona State University", width: 185 },
];

export default function Footer(): JSX.Element {
  return (
    <footer className="wb-footer">
      <hr className="wb-footer-rule" />
      <div className="wb-footer-top">
        <div className="wb-footer-col">
          <h5>Have Questions or Feedback?</h5>
          <span>
            For any inquiries or feedback, please contact Dr. Irfan Batur at{" "}
            <a href="mailto:ibatur@asu.edu">ibatur@asu.edu</a>
          </span>
        </div>
        <div className="wb-footer-divider" aria-hidden="true" />
        <div className="wb-footer-col">
          <h5>Visitor Statistics</h5>
          <div className="wb-footer-counts">
            <span id="visit-count"></span>
            <span id="total-count"></span>
          </div>
        </div>
      </div>
      <hr className="wb-footer-rule" />
      <h3 className="wb-footer-sponsors-title">Our Sponsors</h3>
      <div className="wb-footer-sponsors">
        {SPONSORS.map((s) => (
          <a key={s.alt} href={s.href} target="_blank" rel="noreferrer">
            <img src={s.src} alt={s.alt} style={{ width: s.width }} />
          </a>
        ))}
      </div>
      <hr className="wb-footer-rule" />
      <span className="wb-footer-copy">&copy; {new Date().getFullYear()} TBD National Center</span>

      {/* Flag counter (location / browser details); the image itself is hidden by hideFlagCounter(). */}
      <a href="https://www.flagcounter.me/details/d6l">
        <img src="https://www.flagcounter.me/d6l/" alt="Flag Counter" id="flag-counter-img" />
      </a>
    </footer>
  );
}
