import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import { Faq, Leather, Process, Security, Services, Trust } from './components/Sections.jsx';
import Contact from './components/Contact.jsx';
import Logo from './components/Logo.jsx';
import { NAV } from './content.js';

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <div>
          <Logo />
          <p className="footer__legal">© {new Date().getFullYear()} Red Sparrow Cloud Computing Private Limited. All rights reserved.</p>
        </div>
        <nav aria-label="Footer">
          {NAV.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Security />
        <Leather />
        <Process />
        <Trust />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
