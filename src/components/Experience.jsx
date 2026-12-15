import SectionHead from './SectionHead.jsx';
import { experience } from '../data.js';

export default function Experience() {
  return (
    <section id="experience" className="alt">
      <div className="container">
        <SectionHead number="02" label="Experience" title="Where I've been learning and building." />
        <ol className="timeline">
          {experience.map((job) => (
            <li className={`tl-item${job.current ? ' current' : ''}`} key={`${job.role}-${job.org}`}>
              <span className="tl-dot" />
              <div className="tl-card">
                <div className="tl-head">
                  <h3>{job.role}</h3>
                  {job.date && <span className="tl-date">{job.date}</span>}
                </div>
                <p className="tl-org">{job.org}</p>
                {job.description && <p className="desc">{job.description}</p>}
                {job.bullets && <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                {job.tags && (
                  <div className="tl-tags">{job.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
