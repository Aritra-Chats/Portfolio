import { useState, useLayoutEffect, useEffect } from 'react';
import TouchHero, { Tags } from './TouchHero';
import { ContactForm } from './Contact';
import {
  projects,
  experience,
  education,
  certifications,
  contact,
  personal,
  type Project,
  type ProjectCategory,
} from '../data/portfolio';
import '../touch.css';

const sections = {
  about: 'About',
  skills: 'Skills',
  projects: 'Projects',
  career: 'Dossier',
  contact: 'Signal',
};
const categories: ProjectCategory[] = ['All', 'Full-Stack', 'Android', 'Game Dev', 'AI / LLM'];

// Preserve progress within a chapter when the tablet rotates. The hero uses
// the same 440px animation distance in either orientation.
function useRotation() {
  useLayoutEffect(() => {
    const nodes = Object.keys(sections).map((key) => document.getElementById(key)!);
    function positions() {
      return nodes
        .map((el) => el.offsetTop - 64)
        .concat(Math.max(0, document.documentElement.scrollHeight - window.innerHeight));
    }
    let stops = positions(),
      width = window.innerWidth,
      y = window.scrollY;
    const scroll = () => {
      if (width === window.innerWidth) y = window.scrollY;
    };
    const resize = new ResizeObserver(() => {
      const next = positions();
      if (width !== window.innerWidth) {
        const i = stops.findIndex((s, k) => k < nodes.length && s <= y && stops[k + 1] > y);
        width = window.innerWidth;
        if (i >= 0) {
          const progress = (y - stops[i]) / (stops[i + 1] - stops[i]);
          window.scrollTo({ top: next[i] + progress * (next[i + 1] - next[i]), behavior: 'instant' });
        }
        y = window.scrollY;
      }
      stops = next;
    });
    nodes.forEach((el) => resize.observe(el));
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', scroll);
    };
  }, []);
}

function Navigation() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  const links = Object.entries(sections).map(([id, label]) => (
    <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
      {label}
    </a>
  ));
  return (
    <>
      <header className="row">
        <a className="brand" href="#main-content" onClick={() => setOpen(false)} aria-label="AC — Home">
          AC
        </a>
        <div className="links mono">{links}</div>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="touch-menu"
          onClick={() => setOpen(!open)}
        >
          <svg width="28" height="20" viewBox="0 0 28 20" stroke="currentColor">
            <path d={open ? 'M6 2L22 18M6 18L22 2' : 'M0 6H28M8 14H28'} />
          </svg>
        </button>
      </header>
      <nav id="touch-menu" hidden={!open}>
        {links}
        <a href="/resume.pdf">Résumé ↗</a>
      </nav>
    </>
  );
}
function Highlights({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
function ProjectDetails({ project: p }: { project: Project }) {
  return (
    <details className="fold">
      <summary>{p.featured ? 'Details & links' : p.title}</summary>
      {!p.featured && <p>{p.punch}</p>}
      <Highlights items={p.highlights} />
      <Tags items={p.techLabels} />
      {p.links.map((l) => (
        <a key={l.label} href={l.url} target="_blank" rel="noreferrer">
          {l.label} ↗
        </a>
      ))}
    </details>
  );
}
function Work() {
  const [active, setActive] = useState<ProjectCategory>('All');
  const filtered = projects.filter((p) => active === 'All' || p.categories.includes(active));
  return (
    <section className="chapter" id="projects">
      <div className="mono label">04 / Selected work</div>
      <h2>Projects</h2>
      <div className="filters">
        {categories.map((name, i) => (
          <button
            key={name}
            aria-pressed={active === name}
            onClick={() => {
              setActive(name);
              document.getElementById('projects')?.scrollIntoView();
            }}
          >
            {['All', 'Web', 'Android', 'Games', 'AI'][i]}
          </button>
        ))}
      </div>
      <div className="work panel-grid">
        {filtered
          .filter((p) => p.featured)
          .map((p) => (
            <article key={p.id}>
              <div className="row">
                <small>0{projects.indexOf(p) + 1} / Featured</small>
                <small>● {p.status}</small>
              </div>
              <h3>{p.title}</h3>
              <p>{p.punch}</p>
              <div className="impact">
                {p.impact.slice(0, 2).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <Tags
                items={p.techLabels
                  .slice(0, 3)
                  .concat(p.techLabels.length > 3 ? ['+' + (p.techLabels.length - 3)] : [])}
              />
              <ProjectDetails project={p} />
            </article>
          ))}
      </div>
      <div className="other">
        {filtered
          .filter((p) => !p.featured)
          .map((p) => (
            <ProjectDetails key={p.id} project={p} />
          ))}
      </div>
    </section>
  );
}
function Dossier() {
  return (
    <section className="chapter" id="career">
      <div className="mono label">05 / Career</div>
      <h2>Dossier</h2>
      <small>Experience</small>
      {experience.map((e, i) => (
        <details className="job" key={e.role} open={i === 0}>
          <summary>
            <span>
              <small>{e.period}</small>
              <strong>{e.role}</strong>
              <em>{e.org}</em>
            </span>
          </summary>
          {e.promotion && <p>{e.promotion}</p>}
          <Highlights items={e.highlights} />
          <Tags items={e.skills} />
        </details>
      ))}
      <details className="fold">
        <summary>Education</summary>
        {education.map((e) => (
          <p key={e.degree}>
            {e.degree} · {e.period}
            <br />
            {e.institution}
            <br />
            {e.gpa}
          </p>
        ))}
      </details>
      <details className="fold">
        <summary>Certifications</summary>
        {certifications.map((c) => (
          <div key={c.title}>
            <p>
              {c.title} · {c.issuer}
            </p>
            <Highlights items={c.highlights} />
          </div>
        ))}
      </details>
      <div className="fold">
        <a href={contact.github + '?tab=repositories'}>GitHub repositories ↗</a>
      </div>
    </section>
  );
}
const channels = [
  ['Email', 'mailto:' + contact.email, 50, 50],
  ['GitHub', contact.github, 22, 22],
  ['LinkedIn', contact.linkedin, 78, 22],
  ['LeetCode', contact.leetcode, 22, 78],
  ['itch.io', contact.itchio, 78, 78],
] as const;
function Signal() {
  return (
    <section className="chapter" id="contact">
      <div className="mono label">06 / Contact</div>
      <h2>Signal</h2>
      <p>{personal.availability}</p>
      <div className="panel-grid signal">
        <div className="network">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M22 22H78L22 78H78L22 22"
              fill="none"
              stroke="#777"
              strokeWidth=".35"
              strokeDasharray="1 1"
            />
          </svg>
          {channels.map(([name, url, x, y]) => (
            <a key={name} href={url} style={{ left: x + '%', top: y + '%' }}>
              <span>{name}</span> ↗
            </a>
          ))}
        </div>
        <ContactForm />
      </div>
      <a className="mono mt-8" href="#main-content">
        Back to top ↑
      </a>
    </section>
  );
}
export default function TouchPortfolio() {
  useRotation();
  return (
    <div className="portfolio-touch">
      <Navigation />
      <main className="screen" id="main-content">
        <TouchHero />
        <Work />
        <Dossier />
        <Signal />
      </main>
    </div>
  );
}
