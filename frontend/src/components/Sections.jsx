import { useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { SittingSparrow } from './Art.jsx';
import { FAQ, LAYERS, SERVICES, STEPS, TRUST, USES } from '../content.js';

function Head({ eyebrow, title, children, id }) {
  return (
    <Reveal className="head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
      </div>
      {children && <p className="lede">{children}</p>}
    </Reveal>
  );
}

export function Services() {
  return (
    <section className="band" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Head eyebrow="Services" title="What we do" id="services-title">
          We plan, build and run your cloud from start to finish, so you don’t need to hire your own cloud team.
        </Head>
        <div className="bento">
          {SERVICES.map((s, i) => (
            <Reveal
              as="article"
              key={s.title}
              delay={(i % 4) * 70}
              className={`card${s.featured ? ' card--dark' : ''}${s.featured || s.wide ? ' card--wide' : ''}`}
            >
              <div className="card__icon">
                <Icon name={s.icon} size={26} strokeWidth={2.2} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="ticks">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Orbit() {
  const rings = LAYERS.map((l, k) => {
    const r = 78 + k * 38;
    const a = -Math.PI / 2 + k * 1.15;
    return { ...l, r, x: 260 + r * Math.cos(a), y: 260 + r * Math.sin(a), k };
  });
  return (
    <svg className="orbit" viewBox="0 0 520 520" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="orb-core">
          <stop offset="0" stopColor="#ff5d66" />
          <stop offset="1" stopColor="#c81e2b" />
        </radialGradient>
      </defs>
      {rings.map((g) => (
        <g key={g.title} className="orbit__ring" style={{ '--k': g.k }}>
          <circle cx="260" cy="260" r={g.r} fill="none" stroke={g.color} strokeOpacity={0.75 - g.k * 0.1} strokeWidth="2" strokeDasharray={g.k % 2 ? '4 8' : undefined} />
          <circle cx={g.x.toFixed(1)} cy={g.y.toFixed(1)} r="13" fill={g.color} opacity=".2" />
          <circle cx={g.x.toFixed(1)} cy={g.y.toFixed(1)} r="7" fill={g.color} />
        </g>
      ))}
      <circle cx="260" cy="260" r="58" fill="url(#orb-core)" />
      <circle cx="260" cy="260" r="58" fill="none" stroke="#fff" strokeOpacity=".25" />
      <path d="M246 238h20l10 10v28h-30z" fill="#fff" />
      <path d="M266 238v10h10z" fill="#ffd2cf" />
      <path d="M252 256h18M252 264h18M252 272h11" stroke="#ff8a8f" strokeWidth="2.5" />
    </svg>
  );
}

export function Security() {
  return (
    <section className="band night" id="security" aria-labelledby="security-title">
      <div className="wrap">
        <Head eyebrow="Security" title="Five layers between your files and anyone who shouldn’t see them" id="security-title">
          Each layer works on its own. If one layer fails, the next one still protects your data. We build the same layers
          on whichever cloud you choose, and walk you through each one during your assessment.
        </Head>
        <div className="sec">
          <Reveal className="sec__art">
            <Orbit />
          </Reveal>
          <ol className="layers">
            {LAYERS.map((l, k) => (
              <Reveal as="li" key={l.title} delay={k * 80}>
                <i style={{ background: `linear-gradient(145deg, ${l.color}, color-mix(in srgb, ${l.color} 60%, #000))` }}>{k + 1}</i>
                <div>
                  <h3>{l.title}</h3>
                  <p>{l.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal as="p" className="shared">
          <strong>Who is responsible for what:</strong> Your cloud provider secures the data centres, hardware and global
          network. We set up and watch over everything inside your account: who can log in, what is encrypted, what is
          backed up, and who gets alerted when something looks wrong.
        </Reveal>
      </div>
    </section>
  );
}

export function Leather() {
  return (
    <section className="band" id="leather" aria-labelledby="leather-title">
      <div className="wrap lea">
        <div className="lea__side">
          <Reveal>
            <p className="eyebrow eyebrow--leather">Leather and export</p>
            <h2 id="leather-title">Built for leather and export manufacturers</h2>
            <p className="lede">
              Tanneries, footwear units and leather goods exporters work with a lot of paperwork: buyer orders, design
              files and certificates, often spread across more than one unit. We put all of it in one safe place that you
              control.
            </p>
          </Reveal>
          <Reveal className="hidecard" delay={120}>
            <SittingSparrow className="hidecard__seal" />
            <span className="stamp">Tanneries · Footwear · Exporters</span>
            <b>From the tannery floor to your buyer’s inbox</b>
            <p>Every order, design and certificate stays organised, backed up and easy to find.</p>
            <ul>
              <li>Buyer orders</li>
              <li>Design files</li>
              <li>Certificates</li>
            </ul>
          </Reveal>
        </div>
        <div className="uses">
          {USES.map((u, n) => (
            <Reveal className="use" key={u.title} delay={(n % 2) * 80}>
              <span className="use__chip">
                <Icon name={u.icon} size={21} strokeWidth={2.1} />
              </span>
              <span className="use__no" aria-hidden="true">
                0{n + 1}
              </span>
              <h3>{u.title}</h3>
              <p>{u.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="band" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <Head eyebrow="How we work" title="How we get you there" id="process-title">
          We start with a free check of your current setup. Your existing files and systems keep running until the cloud
          version is tested and you have signed off on it.
        </Head>
        <ol className="steps">
          {STEPS.map((s, k) => (
            <Reveal as="li" key={s.title} delay={k * 90} className="step">
              <div className="step__top">
                <span className="step__icon">
                  <Icon name={s.icon} size={24} strokeWidth={2.2} />
                </span>
                <span className="step__no">Step {k + 1}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <small>{s.tag}</small>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="band night" id="trust" aria-labelledby="trust-title">
      <div className="wrap">
        <Head eyebrow="Why Red Sparrow" title="Why businesses trust us with their data" id="trust-title">
          You stay in control of your data, your accounts and your costs at every step.
        </Head>
        <div className="why">
          {TRUST.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 80}>
              <span className="why__tick">
                <Icon name="check" size={18} strokeWidth={2.8} />
              </span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="band" id="faq" aria-labelledby="faq-title">
      <div className="wrap faqw">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">Common questions</h2>
          <p className="lede">These are the questions factory owners ask us most often before moving to the cloud.</p>
        </Reveal>
        <div className="qs">
          {FAQ.map((f, k) => {
            const isOpen = open === k;
            return (
              <div className={`q${isOpen ? ' q--open' : ''}`} key={f.q}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${k}`} id={`faq-btn-${k}`} onClick={() => setOpen(isOpen ? -1 : k)}>
                    {f.q}
                    <span className="q__plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="q__body" id={`faq-${k}`} role="region" aria-labelledby={`faq-btn-${k}`}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
