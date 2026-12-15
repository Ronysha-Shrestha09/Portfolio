import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { about } from '../data.js';

// Renders **text** in a paragraph as bold.
function renderRich(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHead number="01" label="About" title={about.heading} />
        <div className="about-grid">
          <div className="facts">
            {about.facts.map((f) => (
              <div className="fact" key={f.label}>
                <div className="fact-icon"><Icon name={f.icon} /></div>
                <div><small>{f.label}</small><strong>{f.value}</strong></div>
              </div>
            ))}
          </div>
          <div className="about-text">
            {about.paragraphs.map((p, i) => <p key={i}>{renderRich(p)}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
