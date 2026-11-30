import { useEffect } from "react";
import { Content } from "../components/About/Content";
import { Sidebar } from "../components/About/Sidebar";
import Footer from "../components/Home/Footer";
import { hideFlagCounter, tracking } from "../utils/Helpers";
import "../App.css";
import { Container } from "react-bootstrap";

export function About(): JSX.Element {
  useEffect(() => {
    document.title = "WBEAT | About";
    hideFlagCounter();
    tracking();
  }, []);

  return (
    <>
      <Container>
        <Sidebar />
        <Content />
      </Container>
      <Footer />
    </>
  );
}
