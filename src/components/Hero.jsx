import Icon from './Icon.jsx';
import { profile } from '../data.js';

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-art">
        <span className="art-dots" />
        <span className="art-ring" />
        <span className="art-dot" />
        <span className="art-arc" />
        <span className="art-square" />
        <div className="art-disc">
          <span className="art-core" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          {profile.status && (
            <div className="status"><span className="status-dot" /> {profile.status}</div>
          )}
          <h1>Hi, I'm {profile.name}<span className="accent">.</span></h1>
          <p className="hero-title">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View projects <Icon name="arrow" strokeWidth={2.2} />
            </a>
            <a href="#contact" className="btn btn-ghost">Contact me</a>
          </div>
          <div className="hero-meta">
            <Icon name="pin" /> {profile.location}
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
