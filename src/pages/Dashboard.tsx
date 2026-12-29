import { useEffect } from "react";
import Footer from "../components/Home/Footer";
import { WbeatAccordion } from "../components/Home/Header";
import HeatMap from "../components/Home/HeatMap";
import Wellbeing from "../components/Home/Wellbeing";
import { TimePoverty } from "../components/Home/TimePoverty";
import TpHeatMap from "../components/Home/TpHeatMap";
import { ZeroTrip } from "../components/Home/ZeroTrip";
import "../css/dashboard.css";
import ZTHeatMap from "../components/Home/ZTHeatMap";
import { hideFlagCounter, tracking } from "../utils/Helpers";
import "../css/landing.css";

// One dashboard tab per WBEAT indicator (selected from the navbar, like the TMD dashboard tabs).
// Each tab reuses the existing indicator components unchanged.
type Indicator = "wellbeing" | "time-poverty" | "zero-trip-making";

const TITLES: Record<Indicator, string> = {
  wellbeing: "Wellbeing",
  "time-poverty": "Time Poverty",
  "zero-trip-making": "Zero-Trip Making",
};

export function Dashboard({ indicator }: { indicator: Indicator }): JSX.Element {
  useEffect(() => {
    document.title = `WBEAT | ${TITLES[indicator]}`;
    window.scrollTo(0, 0);
  }, [indicator]);

  useEffect(() => {
    hideFlagCounter();
    tracking();
  }, []);

  return (
    <div className="wb-dashboard">
      {indicator === "wellbeing" && (
        <>
          <WbeatAccordion />
          <Wellbeing />
          <HeatMap />
        </>
      )}
      {indicator === "time-poverty" && (
        <>
          <TimePoverty />
          <TpHeatMap />
        </>
      )}
      {indicator === "zero-trip-making" && (
        <>
          <ZeroTrip />
          <ZTHeatMap />
        </>
      )}
      <Footer />
    </div>
  );
}
