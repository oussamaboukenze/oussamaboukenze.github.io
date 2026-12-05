import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Resume from "./components/Resume.jsx";
import Work from "./components/Work.jsx";
import Certifications from "./components/Certifications.jsx";
import { profile } from "./data/portfolio.js";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Resume />
        <Certifications />
        <Work />
      </main>
      <footer className="footer" id="contact">
        <h2>Travaillons ensemble</h2>
        <p>Je cherche un stage PFE en développement back-end Java à partir de février 2027, à Casablanca ou en remote.</p>
        <div className="footer-links">
          {profile.contact.map((c) => <a key={c.label} href={c.href} target="_blank" rel="noreferrer">{c.label}</a>)}
        </div>
        <small>© 2026 {profile.name}</small>
      </footer>
    </>
  );
}
