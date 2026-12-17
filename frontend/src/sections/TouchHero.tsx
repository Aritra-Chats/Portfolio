import { useLayoutEffect, useRef } from 'react';
import { orbitIcons, skills, education, metrics } from '../data/portfolio';

const ease = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

const facts = [
  [metrics[0].value, 'API endpoints'],
  [metrics[1].value, 'Less manual entry'],
  [metrics[2].value, 'Records per upload'],
  [education[0].gpa.split(' ')[0], 'CGPA / 10'],
];

export default function TouchHero() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const host = root.current!;
    const get = (s: string) => host.querySelector<HTMLElement>(s)!;
    const orbit = get('.orbit'),
      wheel = get('.wheel'),
      identity = get('.identity'),
      hint = get('.scroll'),
      story = get('.story'),
      bio = get('.bio'),
      target = get('.target'),
      stack = get('.stack'),
      atom = get('.atom'),
      groups = Array.from(host.querySelectorAll<HTMLElement>('.skill')),
      stats = get('.stats'),
      face = get('.face');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let dx = 0,
      dy = 0,
      scale = 1,
      start = 0,
      height = 0,
      offsets: number[] = [],
      frame = 0;
    function measure() {
      dx = target.offsetLeft + target.offsetWidth / 2 - orbit.offsetLeft - orbit.offsetWidth / 2;
      dy = 64 + target.offsetTop + target.offsetHeight / 2 - orbit.offsetTop - orbit.offsetHeight / 2;
      scale = target.offsetWidth / face.offsetWidth;
      start = stack.offsetTop;
      offsets = groups.map((g) => g.offsetTop);
      height = window.innerHeight;
      move();
    }
    function move() {
      frame = 0;
      const y = window.scrollY,
        quiet = reduce.matches,
        t = quiet ? +(y >= 220) : ease(y / 440),
        fade = quiet ? t : ease(y / 196);
      const top = start - y,
        p = quiet ? 1 : ease((height - 32 - top) / (0.56 * height)),
        lift = quiet ? 0 : Math.min(262, Math.max(0, Math.min(start - 480, 0.75 * height) - top) * 0.52);
      orbit.style.transform =
        'translate(' + dx * t + 'px,' + dy * t + 'px) scale(' + (1 + (scale - 1) * t) + ')';
      identity.style.transform = 'translateY(' + -42 * fade + 'px)';
      identity.style.opacity = String(quiet ? 1 - t : 1 - ease(y / 135));
      bio.style.setProperty('--rule', String(quiet ? 1 : ease((y - 398) / 42)));
      orbit.style.setProperty('--halo', String(1 - fade));
      wheel.style.opacity = String(1 - fade);
      hint.style.opacity = String(quiet ? 1 - t : 1 - ease(y / 72));
      hint.inert = y > 90;
      wheel.classList.toggle('paused', y > 440 || document.hidden);
      bio.style.opacity = String(quiet ? t : ease((y - 110) / 108));
      bio.style.setProperty('--bio-rise', (quiet ? 0 : Math.max(0, 440 - y) * 0.18) + 'px');
      stats.style.transform = 'translateY(' + (quiet ? 0 : 48 * (1 - ease((y - 160) / 280))) + 'px)';
      story.style.transform = 'translateY(' + lift + 'px)';
      story.style.opacity = String(quiet ? 1 : 1 - 0.72 * ease((540 - top) / 480));
      stack.style.setProperty('--draw', String(p));
      stack.style.transformOrigin = 'top center';
      stack.style.transform = 'scale(' + (1 - 0.1 * (1 - p)) + ')';
      atom.style.transform = 'rotate(' + (p - 1) * 150 + 'deg) scale(' + (0.55 + p * 0.45) + ')';
      groups.forEach((g, i) => {
        const r = quiet ? 1 : ease((height - 2 - top - offsets[i]) / 164);
        g.style.opacity = String(r);
        g.style.transform = 'translateY(' + 30 * (1 - r) + 'px)';
      });
    }
    let visible = true;
    const scroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(move);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      scroll();
    });
    observer.observe(host);
    const resize = new ResizeObserver(measure);
    [bio, stack, orbit, target].forEach((el) => resize.observe(el));
    measure();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', measure);
    document.addEventListener('visibilitychange', scroll);
    reduce.addEventListener('change', measure);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', scroll);
      reduce.removeEventListener('change', measure);
    };
  }, []);
  return (
    <div ref={root}>
      <div className="story">
        <div className="intro">
          <div className="stage">
            <div className="orbit">
              <img
                className="face"
                alt="Aritra Chatterjee"
                width="480"
                height="705"
                src="/avatar-480.webp"
                srcSet="/avatar-480.webp 480w, /avatar-1080.webp 1080w"
                sizes="(max-width: 600px) 190px, 320px"
              />
              <div className="wheel" aria-hidden="true">
                {orbitIcons.map((item, i) => {
                  const a = (2 * Math.PI * i) / orbitIcons.length;
                  return (
                    <div
                      className="node"
                      key={item.name}
                      style={{ left: 50 + 50 * Math.sin(a) + '%', top: 50 - 50 * Math.cos(a) + '%' }}
                    >
                      <img alt="" src={item.icon} />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="identity">
              <h1>
                Aritra <br />
                Chatterjee
              </h1>
              <p>Software Engineer</p>
              <div className="mono">Web · Android · Games</div>
            </div>
            <a className="mono scroll" href="#about">
              Scroll
            </a>
          </div>
        </div>
        <section className="chapter bio" id="about">
          <div className="mono label">02 / About</div>
          <div className="bioTitle">
            <h2>
              I build systems
              <br />
              that ship.
            </h2>
            <div className="target" />
          </div>
          <div className="panel-grid">
            <p>
              I'm Aritra, a computer science student at KIIT. I build backend services and offline Android
              apps for Kampus Life. I also work on multiplayer games and AI tools that run locally.
            </p>
            <div className="stats">
              {facts.map(([v, t]) => (
                <div key={t}>
                  <b>{v}</b>
                  <small>{t}</small>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <section className="chapter stack" id="skills">
        <div className="mono label">03 / Skills</div>
        <h2>
          Tech stack
          <span className="atom" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </h2>
        <div className="panel-grid">
          {Object.entries(skills).map(([n, a], i) => (
            <div className="skill" key={n}>
              <small>
                0{i + 1} / {n}
              </small>
              <Tags items={a.map((s) => s.name)} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
