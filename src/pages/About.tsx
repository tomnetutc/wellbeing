import { useEffect } from "react";
import { Content } from "../components/About/Content";
import { Sidebar } from "../components/About/Sidebar";
import Footer from "../components/Home/Footer";
import { hideFlagCounter, tracking } from "../utils/Helpers";
import "../App.css";
import "../css/about.css";

export function About(): JSX.Element {
  useEffect(() => {
    document.title = "WBEAT | About";
    hideFlagCounter();
    tracking();
  }, []);

  return (
    <>
      <div className="wb-about-page">
        <Sidebar />
        <div className="wb-about-content">
          <Content />
        </div>
        <div className="wb-about-footer"><Footer /></div>
      </div>
    </>
  );
}
