import Fill from './components/Fill.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import { Faq, Security, Services, Work } from './components/Sections.jsx';
import Contact from './components/Contact.jsx';
import Logo from './components/Logo.jsx';
import Tagline from './components/Tagline.jsx';
import { CONTACT } from './content.js';

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <Logo small />
        <span>
          © {new Date().getFullYear()} Red Sparrow Cloud Computing, {CONTACT.town}
        </span>
        <Tagline />
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="page" id="top">
      <Fill colour="#f4f0f5" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="night">
        <Header />
      </div>
      <main id="main">
        <div className="night">
          <Hero />
        </div>
        <Work />
        <Services />
        <Security />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
