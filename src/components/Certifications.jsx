import { profile, certGroups, certStats } from "../data/portfolio.js";
import { Prompt } from "./Icons.jsx";

// Tous les certificats, regroupés par thème. Chaque ligne ouvre la page de vérification Coursera.
export default function Certifications() {
  const total = certGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="certifications" className="certs" data-nav="resume" data-title={profile.name}
      data-bg="#EEF6F1" data-fg="#0E1525" data-pill="#0E1525" data-pillfg="#19E08F">
      <div className="certs-inner">
        <div className="certs-head">
          <h2>Certifications</h2>
          <p>
            <b>{certStats.specializations}</b> spécialisations · <b>{certStats.courses}</b> cours Coursera
            · {total} certificats au total. Clique sur un certificat pour le vérifier.
          </p>
        </div>
        <div className="certs-grid">
          {certGroups.map((g) => (
            <article key={g.theme} className="cert-group">
              <h3>{g.theme}</h3>
              <ul>
                {g.items.map((c) => {
                  const body = (
                    <>
                      <Prompt size={20} />
                      <span className="cert-main">
                        <b>{c.title}</b>
                        <small>{c.org} · {c.date}</small>
                      </span>
                      {c.specialization && <em>Spécialisation</em>}
                    </>
                  );
                  return (
                    <li key={c.title} className={c.specialization ? "is-spec" : ""}>
                      {c.url
                        ? <a href={c.url} target="_blank" rel="noreferrer">{body}</a>
                        : <div>{body}</div>}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
