import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Dashboard } from "./pages/Dashboard";
import { Navbar } from "./components/Navbar";
import { Routes, Route, Navigate } from "react-router-dom";
import ReactGA from "react-ga4";

ReactGA.initialize('G-9QH6JBK3F4')

// Same structure as TMD: a landing page, an About page, and a dashboard with one tab per indicator.
function App(): JSX.Element {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/wellbeing" element={<Dashboard indicator="wellbeing" />} />
        <Route path="/time-poverty" element={<Dashboard indicator="time-poverty" />} />
        <Route path="/zero-trip-making" element={<Dashboard indicator="zero-trip-making" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
