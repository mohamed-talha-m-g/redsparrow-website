import { useCallback, useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { CONTACT, NAV } from '../content.js';

const DESKTOP = '(min-width: 1100px)';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Solid header once the visitor scrolls past the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // While the mobile menu is open: lock page scrolling, close on Escape,
  // and close automatically if the screen becomes wide enough for the desktop menu.
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('menu-open');
    const onKey = (e) => {
      if (e.key === 'Escape') close(true);
    };
    const mq = window.matchMedia(DESKTOP);
    const onWide = () => mq.matches && close();
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onWide);
    panelRef.current?.querySelector('a')?.focus({ preventScroll: true });
    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onWide);
    };
  }, [open, close]);

  return (
    <>
    <header className={`nav${scrolled || open ? ' nav--solid' : ''}${open ? ' nav--open' : ''}`}>
      <div className="wrap nav__bar">
        <Logo />
        <nav className="nav__links" aria-label="Main">
          {NAV.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--red nav__cta" href="#contact">
          Book a free assessment
        </a>
        <button
          ref={buttonRef}
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>

      {/* Outside <header>: the header's blur would otherwise trap this fixed panel inside the bar. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        className="drawer"
        hidden={!open}
        onClick={(e) => {
          if (e.target.closest('a')) close();
        }}
      >
        <nav className="drawer__links" aria-label="Main">
          {NAV.map((l, i) => (
            <a key={l.href} href={l.href} style={{ '--i': i }}>
              {l.label}
              <Icon name="arrow" size={20} />
            </a>
          ))}
        </nav>
        <a className="btn btn--red drawer__cta" href="#contact">
          Book a free assessment
        </a>
        <div className="drawer__contact">
          <a href={`mailto:${CONTACT.email}`}>
            <Icon name="mail" size={18} /> {CONTACT.email}
          </a>
          <a href={CONTACT.phoneHref}>
            <Icon name="phone" size={18} /> {CONTACT.phone}
          </a>
        </div>
      </div>
    </>
  );
}
