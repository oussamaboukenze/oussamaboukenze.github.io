import { profile } from "../data/portfolio.js";

export default function About() {
  return (
    <section id="about" className="about" data-nav="about" data-title={profile.name}
      data-bg="#EEF6F1" data-fg="#0E1525" data-pill="#0E1525" data-pillfg="#19E08F">
      <div className="about-inner">
        <div className="about-text">
          <h2>Hello,<br />I’m {profile.firstName}!</h2>
          <p>{profile.intro}</p>
        </div>
        <figure className="about-card">
          <div className="about-frame">
            <div className="about-circle" />
            {profile.photo
              ? <img className="about-photo" src={profile.photo} alt={profile.name} />
              : <div className="about-photo about-initials"><span>{profile.initials}</span><code>{"{ }"}</code></div>}
            <span className="pill pill-a">{profile.pills[0]}</span>
            <span className="pill pill-b">{profile.pills[1]}</span>
          </div>
          <figcaption>{profile.role[0]}<br />{profile.role[1]}</figcaption>
        </figure>
      </div>
    </section>
  );
}
