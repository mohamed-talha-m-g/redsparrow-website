import { HeroScene } from './Art.jsx';
import Icon from './Icon.jsx';
import { PROOF } from '../content.js';

export default function Hero() {
  return (
    <section className="hero night" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="pill">
            <i>
              <Icon name="check" size={13} strokeWidth={3} />
            </i>
            Cloud services for manufacturers and exporters
          </p>
          <h1 id="hero-title">
            Your business files, <span className="grad">safe in the cloud.</span>
          </h1>
          <p className="lede">
            Red Sparrow Cloud Computing moves your company’s files, systems and backups to the cloud and keeps them
            secure there. You choose the platform: Amazon Web Services, Microsoft Azure or Google Cloud. We handle the
            setup, security and day-to-day running, so your team can focus on production.
          </p>
          <div className="cta">
            <a className="btn btn--red btn--lg" href="#contact">
              Book a free assessment <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--glass btn--lg" href="#security">
              See how we protect data
            </a>
          </div>
          <ul className="clouds" aria-label="Cloud platforms we work with">
            <li>AWS</li>
            <li>Microsoft Azure</li>
            <li>Google Cloud</li>
          </ul>
        </div>

        <div className="hero__art">
          <HeroScene />
          <div className="float float--a" aria-hidden="true">
            <span className="float__dot" />
            Automated daily backups
          </div>
          <div className="float float--b" aria-hidden="true">
            <Icon name="lock" size={16} />
            Encrypted in the cloud
          </div>
        </div>
      </div>

      <ul className="wrap proof">
        {PROOF.map((p) => (
          <li key={p.title}>
            <b>{p.title}</b>
            {p.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
