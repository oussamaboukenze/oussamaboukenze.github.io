import { works } from "../data/portfolio.js";
import { Browser, Laptop, Phone } from "./Devices.jsx";

/* ---------- Bloc "Colors / Typography / Stack" (les fiches de marque du design) ---------- */
function Colors({ colors }) {
  if (colors.type === "donut") {
    const [ring, center] = colors.values;
    return (
      <div className="donut">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="82" fill={center} stroke={ring} strokeWidth="36" />
        </svg>
        <span className="donut-a">{ring.slice(1)}</span>
        <span className="donut-b">{center.slice(1)}</span>
      </div>
    );
  }
  return (
    <ul className="swatches">
      {colors.values.map((c) => <li key={c}><i style={{ background: c }} />{c.slice(1)}</li>)}
    </ul>
  );
}

function BrandSheet({ w }) {
  return (
    <div className="brand-sheet">
      <div>
        <h3>Colors</h3>
        <Colors colors={w.colors} />
      </div>
      <div className="typo">
        <h3>Typography</h3>
        <p className="typo-label"><span>Font</span><i /></p>
        <p className="typo-font">{w.font}</p>
        <h3 className="stack-title">Stack</h3>
        <div className="chips">{w.stack.map((s) => <span key={s}>{s}</span>)}</div>
      </div>
    </div>
  );
}

/* ---------- Titre + accroche de la "pub" ---------- */
function Pitch({ w }) {
  return (
    <div className="pitch">
      <h2>{w.title}</h2>
      <p className="pitch-line">{w.pitch}</p>
      <p>{w.text}</p>
      {w.repoPrivate
        ? <a className="pitch-link" href={`mailto:oussamaboukenzepro@gmail.com?subject=${encodeURIComponent(w.title)}`}>Code sur demande →</a>
        : <a className="pitch-link" href={w.repo} target="_blank" rel="noreferrer">Voir le code →</a>}
    </div>
  );
}

/* ---------- Mises en page ---------- */
function Layout({ w }) {
  switch (w.layout) {
    case "feed":
      return (
        <>
          <div className="w-hero">
            <Pitch w={w} />
            <Laptop src={w.feature.src} url={w.feature.url} alt={`${w.title} — tableau de bord`} />
          </div>
          <div className="band">
            <div className="grid4">{w.shots.map((s) => <Browser key={s.src} src={s.src} alt={s.alt} />)}</div>
          </div>
        </>
      );
    case "dark-story":
      return (
        <>
          <div className="w-hero">
            <Pitch w={w} />
            <div className="stacked">
              <Browser className="stack-back" src={w.back.src} url={w.back.url} alt={`${w.title} — connexion`} />
              <Browser className="stack-front" src={w.feature.src} url={w.feature.url} alt={`${w.title} — tableau de bord`} />
            </div>
          </div>
          <div className="row3">{w.shots.map((s) => <Browser key={s.src} src={s.src} alt={s.alt} />)}</div>
        </>
      );
    case "collage":
      return (
        <>
          <Pitch w={w} />
          <div className="collage">
            <Browser className="tilt-l" src={w.left.src} url={w.left.url} alt={`${w.title} — aperçu`} />
            <Browser className="center" src={w.feature.src} url={w.feature.url} alt={`${w.title} — emploi du temps`} />
            <Browser className="tilt-r" src={w.right.src} url={w.right.url} alt={`${w.title} — feuilles d'appel`} />
          </div>
          <div className="band"><div className="grid4">{w.shots.map((s) => <Browser key={s.src} src={s.src} alt={s.alt} />)}</div></div>
        </>
      );
    case "phone-center": {
      const [a, b, c, d] = w.shots;
      return (
        <>
          <Pitch w={w} />
          <div className="w-phone-center">
            <div className="side">{[a, b].map((s) => <Browser key={s.src} src={s.src} alt={s.alt} />)}</div>
            <Phone src={w.phone.src} alt={w.phone.alt} />
            <div className="side">{[c, d].map((s) => <Browser key={s.src} src={s.src} alt={s.alt} />)}</div>
          </div>
        </>
      );
    }
    case "map":
      return (
        <>
          <div className="w-hero">
            <Pitch w={w} />
            <Laptop src={w.feature.src} url={w.feature.url} alt={`${w.title} — carte des agences`} />
          </div>
          <div className="band"><div className="row3 row3-band">{w.shots.map((s) => <Browser key={s.src} src={s.src} alt={s.alt} />)}</div></div>
        </>
      );
    case "game":
      return (
        <div className="w-hero w-game">
          <Pitch w={w} />
          <Laptop src={w.feature.src} url={w.feature.url} alt={`${w.title} — simulation 3D`} />
        </div>
      );
    default:
      return null;
  }
}

export default function Work() {
  return (
    <div id="work">
      {works.map((w) => (
        <section key={w.id} className={`work work-${w.layout} work-${w.id} ${w.theme.dark ? "is-dark" : ""}`}
          style={{ "--bg": w.theme.bg, "--band": w.theme.band, "--ink": w.theme.ink, "--accent": w.theme.pill }}
          data-nav="work" data-title={w.title}
          data-bg={w.theme.bg} data-fg={w.theme.dark ? "#ffffff" : w.theme.ink}
          data-pill={w.theme.pill} data-pillfg={w.theme.pillFg}>
          <div className="work-inner">
            <p className="work-label">{w.label}</p>
            <Layout w={w} />
            <BrandSheet w={w} />
          </div>
        </section>
      ))}
    </div>
  );
}
