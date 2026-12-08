import { useEffect, useState } from "react";

export const ABOUT_SECTIONS = [
  { id: "section1", label: "About the platform" },
  { id: "section2", label: "Wellbeing scoring method" },
  { id: "section3", label: "Time poverty computation" },
  { id: "section4", label: "Zero trip-making computation" },
  { id: "section5", label: "Data source" },
  { id: "section6", label: "Team" },
  { id: "section7", label: "Citations" },
];

// Same pattern as the T4D and CARE About pages: fixed sidebar, smooth scroll, active section highlighted.
export function Sidebar(): JSX.Element {
  const [active, setActive] = useState(ABOUT_SECTIONS[0].id);

  useEffect(() => {
    const onScroll = () => {
      let cur = ABOUT_SECTIONS[0].id;
      for (const s of ABOUT_SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 140) cur = s.id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside className="wb-about-sidebar">
      <ul>
        {ABOUT_SECTIONS.map((s) => (
          <li key={s.id}>
            <a href={`#/about`} onClick={(e) => go(e, s.id)} className={active === s.id ? "active" : ""}
              aria-current={active === s.id ? "true" : undefined}>
              <span className="wb-about-indicator" />
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
