import { useEffect, useState } from "react";
import { profile } from "../data/portfolio.js";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
  { id: "resume", label: "Resume" },
  { id: "work", label: "Work" },
];

// La navbar prend les couleurs de la section visible (data-bg, data-fg, data-pill…),
// comme chaque page du design d'origine a sa propre barre.
export default function Navbar() {
  const [s, setS] = useState({
    active: "home", title: profile.name, bg: "#0E1525", fg: "#ffffff", pill: "#19E08F", pillfg: "#0E1525",
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const d = e.target.dataset;
        setS({ active: d.nav, title: d.title, bg: d.bg, fg: d.fg, pill: d.pill, pillfg: d.pillfg });
      }),
      { rootMargin: "-10% 0px -85% 0px" }
    );
    document.querySelectorAll("[data-nav]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="nav" style={{ "--nav-bg": s.bg, "--nav-fg": s.fg, "--pill": s.pill, "--pill-fg": s.pillfg }}>
      <a href="#home" className="nav-brand">{s.title}</a>
      <ul>
        {links.map((l) => (
          <li key={l.id}><a href={`#${l.id}`} className={s.active === l.id ? "active" : ""}>{l.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
