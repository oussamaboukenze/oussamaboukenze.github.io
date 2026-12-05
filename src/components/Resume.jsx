import {
  profile, education, experience, certifications, techTiles, softSkills, languages, hobbies,
} from "../data/portfolio.js";
import { Prompt, HobbyIcon } from "./Icons.jsx";

function Timeline({ items, edu = false }) {
  return (
    <ul className={`timeline ${edu ? "edu" : ""}`}>
      {items.map((it) => (
        <li key={it.title || it.school}>
          <Prompt />
          <span className="tl-year">{it.year || it.years}</span>
          <div><b>{it.title || it.school}</b><p>{it.text || it.field}</p></div>
        </li>
      ))}
    </ul>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="resume" data-nav="resume" data-title={profile.name}
      data-bg="#0E1525" data-fg="#ffffff" data-pill="#19E08F" data-pillfg="#0E1525">
      <div className="resume-inner">
        <div className="resume-left">
          <h2>Education</h2>
          <Timeline items={education} edu />

          <div className="resume-echo" aria-hidden="true"><span>RESUME</span></div>
          <div className="skills-box">
            <h2>Technical Skills</h2>
            <h3>Stack principale</h3>
            <div className="tiles">{techTiles.map((t) => <span key={t} className="tile">{t}</span>)}</div>
            <h3>Soft Skills</h3>
            <ul className="soft">{softSkills.map((s) => <li key={s}><Prompt size={24} />{s}</li>)}</ul>
          </div>
          <div className="resume-echo resume-echo-after" aria-hidden="true"><span>RESUME</span><span>RESUME</span></div>

          <h2>Language</h2>
          <div className="langs">
            {languages.map((l) => <div key={l.name}><b>{l.name}</b><span>{l.level}</span></div>)}
          </div>

          <h2>Hobbies &amp; Interests</h2>
          <div className="hobbies">
            {hobbies.map((h) => (
              <figure key={h.name}><HobbyIcon name={h.icon} /><figcaption>{h.name}</figcaption></figure>
            ))}
          </div>
        </div>

        <div className="resume-right">
          <h2>Experience</h2>
          <Timeline items={experience} />
          <h2>Certifications</h2>
          <Timeline items={certifications} />
          <a className="certs-more" href="#certifications">Voir les 19 certificats ↓</a>
        </div>
      </div>
    </section>
  );
}
