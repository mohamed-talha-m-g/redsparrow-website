import { useEffect, useRef } from 'react';
import Button from './Button.jsx';
import Fill from './Fill.jsx';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import { NAV } from '../content.js';

export default function Header() {
  const menu = useRef(null);

  // The phone and tablet menu closes after a choice, a tap outside it, or Escape.
  useEffect(() => {
    const close = () => {
      if (menu.current) menu.current.open = false;
    };
    const onClick = (e) => {
      if (e.target.closest('.menu nav a') || !e.target.closest('.menu')) close();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const links = NAV.map((l) => (
    <a key={l.href} href={l.href}>
      {l.label}
    </a>
  ));

  return (
    <header className="wrap header">
      <Logo />
      <nav className="links" aria-label="Main">
        {links}
      </nav>
      <Button href="#contact" className="header__cta">
        Book a demo
      </Button>
      <details className="menu" ref={menu}>
        <summary aria-label="Menu">
          <Icon name="menu" size={26} strokeWidth={2.4} />
          <span className="menu__word">Menu</span>
        </summary>
        <nav aria-label="Menu">
          <Fill colour="#fff" />
          {links}
          <a href="#contact">Book a free demo</a>
        </nav>
      </details>
    </header>
  );
}
