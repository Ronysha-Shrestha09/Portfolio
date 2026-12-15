import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { profile } from '../data.js';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Types `text` out one character at a time once the hero has faded in. */
function Typewriter({ text, delay = 700, speed = 38 }) {
  const [count, setCount] = useState(() => (reducedMotion() ? text.length : 0));

  useEffect(() => {
    if (reducedMotion()) return undefined;
    let typed = 0;
    setCount(0);
    let timer = setTimeout(function tick() {
      typed += 1;
      setCount(typed);
      if (typed < text.length) timer = setTimeout(tick, speed);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay, speed]);

  const done = count >= text.length;
  return (
    <span className="typewriter" aria-label={text}>
      {/* the invisible full line reserves space so nothing below jumps */}
      <span className="typewriter-ghost" aria-hidden="true">{text}</span>
      <span className="typewriter-text" aria-hidden="true">
        {text.slice(0, count)}
        <span className={`caret${done ? ' caret-done' : ''}`} />
      </span>
    </span>
  );
}

/* Each layer moves toward the mouse by its depth; inner shapes float on their own. */
function HeroVisual() {
  const artRef = useRef(null);

  useEffect(() => {
    const art = artRef.current;
    if (!art || reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const hero = art.closest('.hero');
    let frame = 0;

    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = art.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
        const y = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
        art.style.setProperty('--mx', Math.max(-1, Math.min(1, x)).toFixed(3));
        art.style.setProperty('--my', Math.max(-1, Math.min(1, y)).toFixed(3));
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      art.style.setProperty('--mx', 0);
      art.style.setProperty('--my', 0);
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-art" ref={artRef}>
        <span className="layer" style={{ '--depth': 6 }}><span className="art-dots" /></span>
        <span className="layer" style={{ '--depth': 10 }}><span className="art-ring" /></span>
        <span className="layer" style={{ '--depth': 18 }}>
          <div className="art-disc">
            <span className="art-core" />
          </div>
        </span>
        <span className="layer" style={{ '--depth': 34 }}><span className="art-dot float-a" /></span>
        <span className="layer" style={{ '--depth': 28 }}><span className="art-arc float-b" /></span>
        <span className="layer" style={{ '--depth': 40 }}><span className="art-square float-c" /></span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          {profile.status && (
            <div className="status"><span className="status-dot" /> {profile.status}</div>
          )}
          <h1>Hi, I'm {profile.name}<span className="accent">.</span></h1>
          <p className="hero-title"><Typewriter text={profile.tagline} /></p>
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
