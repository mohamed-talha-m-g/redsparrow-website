import Button from './Button.jsx';
import HeroScene from './HeroScene.jsx';
import Tagline from './Tagline.jsx';
import { HERO } from '../content.js';

export default function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <Tagline large />
        <h1 id="hero-title">{HERO.title}</h1>
        <p>{HERO.text}</p>
        <Button href="#contact">Book a free demo</Button>
      </div>
      <div className="hero__art">
        <HeroScene />
      </div>
    </section>
  );
}
