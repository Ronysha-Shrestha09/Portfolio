import Icon from './Icon.jsx';
import ProjectArt from './ProjectArt.jsx';
import SectionHead from './SectionHead.jsx';
import { projects } from '../data.js';

function Highlight({ item }) {
  return (
    <li>
      <Icon name="check" strokeWidth={2.4} />
      {typeof item === 'string' ? item : <span><strong>{item.strong}</strong>{item.text}</span>}
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <SectionHead number="03" label="Projects" title="Selected work." />
        <div className="projects">
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <ProjectArt name={p.art} />
              <div className="project-body">
                <p className="project-kicker">{p.kicker}</p>
                <h3>{p.name}</h3>
                <p className="project-sub">{p.subtitle}</p>
                <p className="project-desc">{p.description}</p>
                <ul className="highlights">
                  {p.highlights.map((h, i) => <Highlight item={h} key={i} />)}
                </ul>
                <div className="project-foot">
                  <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                  {(p.live || p.repo) && (
                    <div className="project-links">
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noopener noreferrer"><Icon name="github" />Code</a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer"><Icon name="external" />Live demo</a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
