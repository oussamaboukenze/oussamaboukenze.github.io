import { profile } from "../data/portfolio.js";

// Sans photo, l'emplacement de la photo devient une fenêtre de terminal.
function Portrait() {
  if (profile.photo) return <img className="home-photo" src={profile.photo} alt={profile.name} />;
  return (
    <div className="home-photo home-terminal" role="img" aria-label={profile.name}>
      <div className="term-bar"><i /><i /><i /></div>
      <pre>
        <span className="c">$</span> whoami{"\n"}
        oussama.boukenze{"\n\n"}
        <span className="c">$</span> cat stack.yml{"\n"}
        back:   java · spring boot{"\n"}
        events: kafka · rabbitmq · mqtt{"\n"}
        ops:    docker · helm · k8s{"\n\n"}
        <span className="c">$</span> ./status{"\n"}
        <span className="ok">● open to PFE · feb 2027</span>{"\n\n"}
        <span className="c">$</span> <span className="cursor" />
      </pre>
    </div>
  );
}

export default function Home() {
  return (
    <section id="home" className="home" data-nav="home" data-title={profile.name}
      data-bg="#0E1525" data-fg="#ffffff" data-pill="#19E08F" data-pillfg="#0E1525">
      <div className="home-inner">
        <Portrait />
        <div className="home-words">
          <h1>PORTFOLIO</h1>
          <div className="home-echo" aria-hidden="true">
            <span>PORTFOLIO</span><span>PORTFO</span><span>PORTFO</span><span>PORTFOLIO</span>
          </div>
        </div>
        <address className="home-contact">
          {profile.contact.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer">{c.label} : {c.value}</a>
          ))}
        </address>
      </div>
    </section>
  );
}
