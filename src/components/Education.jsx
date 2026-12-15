import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { education } from '../data.js';

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <SectionHead number="05" label="Education" title="Academic background." />
        <div className="edu-grid">
          {education.map((e) => (
            <div className="edu" key={e.degree}>
              <div className="fact-icon"><Icon name={e.icon} /></div>
              <div>
                <h3>{e.degree}</h3>
                {e.lines.map((l) => <p key={l}>{l}</p>)}
                <span className="tl-date">{e.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
