import { useRef } from 'react';
import Button from './Button.jsx';
import Fill from './Fill.jsx';
import Icon from './Icon.jsx';
import { SchoolSample, TannerySample } from './Samples.jsx';
import usePicture from '../usePicture.js';
import { FAQ, OTHER, SCHOOL, SECURITY, TANNERY, WORK } from '../content.js';

export function Work() {
  return (
    <section className="wrap work" id="work" aria-labelledby="work-title">
      <h2 className="rise" id="work-title">
        {WORK.title}
      </h2>
      <div className="three">
        {WORK.cards.map((c) => (
          <div className="step lift rise" key={c.title}>
            <Fill colour="#fff" />
            <span className="step__icon">
              <Fill colour="#d91b2a" />
              <Icon name={c.icon} size={30} />
            </span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Product({ data, red = false, children }) {
  return (
    <div className={`product rise${red ? ' product--red' : ''}`}>
      <Fill colour={red ? '#cf1a29' : '#fff'} />
      <div className="product__half">
        <h2>{data.title}</h2>
        <p className="product__lead">{data.lead}</p>
        <p className="product__text">{data.text}</p>
        <Button href="#contact" light={red}>
          See it in a free demo
        </Button>
      </div>
      <div className="product__half">{children}</div>
      <ul className="cards">
        {data.cards.map((c) => (
          <li className="card lift rise" key={c.problem}>
            <Fill colour={red ? '#fff' : '#f6eff5'} />
            <span className="card__icon">
              <Fill colour="#fde3e5" />
              <Icon name={c.icon} size={30} />
            </span>
            <div>
              <span className="card__problem">{c.problem}</span>
              <b>{c.answer}</b>
            </div>
          </li>
        ))}
      </ul>
      <p className="product__also">
        <b>Also in the web app:</b> {data.also}
      </p>
    </div>
  );
}

export function Services() {
  return (
    <section className="wrap services" id="services" aria-label="Services">
      <Product data={SCHOOL} red>
        <SchoolSample />
      </Product>
      <Product data={TANNERY}>
        <TannerySample />
      </Product>
      <div className="other lift">
        <div>
          <h2>{OTHER.title}</h2>
          <p>{OTHER.text}</p>
        </div>
        <Button href="#contact" light>
          Talk to us
        </Button>
      </div>
    </section>
  );
}

export function Security() {
  const ref = useRef(null);
  usePicture(ref);
  return (
    <section className="security" id="security" aria-labelledby="security-title">
      <div className="wrap security__in rise">
        <svg ref={ref} width="72" height="72" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
          <path className="security__shackle" d="M22 34V24a14 14 0 0 1 28 0v10" fill="none" stroke="#ff3b47" strokeWidth="7" />
          <rect x="12" y="32" width="48" height="36" rx="10" fill="#e3202f" />
          <path d="M27 50l7 7 12-13" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2 id="security-title">{SECURITY}</h2>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="wrap questions" id="questions" aria-labelledby="questions-title">
      <h2 className="rise" id="questions-title">
        {FAQ.title}
      </h2>
      <div className="questions__list">
        {FAQ.items.map((f) => (
          <details className="question" name="faq" key={f.q}>
            <summary>
              <Fill colour="#fff" />
              <span>{f.q}</span>
              <Icon name="plus" size={22} strokeWidth={2.6} />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
