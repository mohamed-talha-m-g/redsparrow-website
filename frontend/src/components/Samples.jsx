import { useRef } from 'react';
import Fill from './Fill.jsx';
import usePicture from '../usePicture.js';
import { SCHOOL, TANNERY } from '../content.js';

/* The two small "what you would see" pictures. All the data in them is made up. */

function Sample({ title, note, dark = false, children }) {
  return (
    <div className={`sample${dark ? ' sample--dark' : ''}`}>
      {!dark && <Fill colour="#fff" />}
      <div className="sample__head">
        <b>{title}</b>
        <span>Sample</span>
      </div>
      {children}
      <p className="sample__note">{note}</p>
    </div>
  );
}

export function SchoolSample() {
  const { title, note, bars } = SCHOOL.sample;
  return (
    <Sample title={title} note={note}>
      <div className="bars">
        {bars.map((b) => (
          <span key={b.label}>
            <i className={b.low ? 'low' : undefined} style={{ height: b.height }}>
              {b.low && <Fill colour="#e3202f" />}
            </i>
            <small>{b.label}</small>
          </span>
        ))}
      </div>
    </Sample>
  );
}

const STEP_SECONDS = 2.5; // how long an order stays in each process
const { processes: PROCESSES } = TANNERY.sample;
const LOOP_SECONDS = STEP_SECONDS * PROCESSES.length;

function Hide() {
  const ref = useRef(null);
  usePicture(ref);
  return (
    <svg ref={ref} className="track__hide" width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M9 3c2 1.4 4 1.4 6 0l4-1 1.5 4-2.5 3c1 3 1 5 0 8l2.5 3-3 2-3-2c-1.3.7-2.7.7-4 0l-3 2-3-2L6 17c-1-3-1-5 0-8L3.5 6 5 2z"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Order({ name, leather, at, late = false }) {
  return (
    <li className={`order${late ? ' order--late' : ''}`} style={{ '--at': at, '--delay': `${-at * STEP_SECONDS}s` }}>
      <div className="order__top">
        <span>
          <b>{name}</b> {leather}
        </span>
        {late ? (
          <b className="chip chip--late">
            <Fill colour="#d91b2a" />
            {PROCESSES[at].name}: {PROCESSES[at].who}, late
          </b>
        ) : (
          <span className="chips">
            {PROCESSES.map((p, i) => (
              <b
                key={p.name}
                className={`chip${i === at ? ' chip--first' : ''}`}
                style={{ animationDelay: `${(i - at) * STEP_SECONDS - (i > at ? LOOP_SECONDS : 0)}s` }}
              >
                <Fill colour="#fff" />
                <span>
                  {p.name}: {p.who}
                </span>
              </b>
            ))}
          </span>
        )}
      </div>
      <div className="track">
        <i className="track__fill" />
        {PROCESSES.map((p) => (
          <i key={p.name} className="track__stop" />
        ))}
        <Hide />
      </div>
    </li>
  );
}

export function TannerySample() {
  const { title, note, orders } = TANNERY.sample;
  return (
    <Sample title={title} note={note} dark>
      <ul className="orders">
        {orders.map((o) => (
          <Order key={o.name} {...o} />
        ))}
      </ul>
    </Sample>
  );
}
