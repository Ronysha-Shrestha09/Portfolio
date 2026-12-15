import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { skills } from '../data.js';

export default function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="container">
        <SectionHead number="04" label="Skills" title="Skills & tools I work with." />
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-group" key={s.group}>
              <h3><span className="fact-icon"><Icon name={s.icon} /></span>{s.group}</h3>
              <div className="chips">{s.items.map((i) => <span className="chip" key={i}>{i}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
