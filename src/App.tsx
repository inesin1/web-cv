import { useEffect, useState } from 'react';
import { CORE_STACK, CV_EN, PROFILE_RESULTS, type CVData } from './data';
import { ICONS } from './icons';

const SECTION_IDS = ['about', 'experience', 'projects', 'stack', 'education', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];

type Theme = 'light' | 'dark';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useActiveSection(ids: readonly SectionId[]): SectionId {
  const [active, setActive] = useState<SectionId>(ids[0]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const trigger = window.innerHeight * 0.35;
      let cur: SectionId = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= trigger) cur = id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);
  return active;
}

type NavProps = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  t: CVData;
  active: SectionId;
};

function Nav({ theme, setTheme, t, active }: NavProps) {
  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        <a href="#top" className="logo">
          <span className="mono">AN</span>
          <strong>{t.meta.name}</strong>
        </a>
        <div className="nav-links">
          {SECTION_IDS.map((id) => (
            <a key={id} href={`#${id}`} className={'nav-link' + (active === id ? ' on' : '')} aria-current={active === id ? 'location' : undefined}>{t.nav[id]}</a>
          ))}
        </div>
        <div className="ctrls">
          <div className="seg">
            <button className={theme === 'light' ? 'on' : ''} onClick={() => setTheme('light')} aria-label="Light theme" aria-pressed={theme === 'light'} title="Light theme">
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l-1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
            </button>
            <button className={theme === 'dark' ? 'on' : ''} onClick={() => setTheme('dark')} aria-label="Dark theme" aria-pressed={theme === 'dark'} title="Dark theme">
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Hero({ t }: { t: CVData }) {
  const [backendCV] = t.meta.cvs;
  return (
    <header className="hero" id="top">
      <div className="hero-copy">
        <p className="hero-status">
          <span className="pulse" aria-hidden="true"></span>
          {t.hero.status}
        </p>
        <h1 className="hero-name">{t.meta.name}</h1>
        <p className="hero-title">
          <strong>{t.meta.title}</strong> <span className="hero-sub">{t.meta.subtitle}</span>
        </p>
        <p className="hero-role">{t.hero.intro}</p>
        <p className="hero-meta">{t.meta.location} · {t.meta.experience} of experience</p>
        <div className="hero-cta">
          <a href={backendCV.href} download className="btn">
            {backendCV.label}
            <svg aria-hidden="true" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 2v8m0 0L4 7m3 3l3-3M2 12h10"/></svg>
          </a>
          <a href="#contact" className="btn ghost">{t.hero.cta}</a>
          <a href="/linkedin/" className="hero-link">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <img className="hero-photo" src="/photo.jpeg" alt="Portrait of Artyom Nesin" width={800} height={800} />
    </header>
  );
}

function About({ t }: { t: CVData }) {
  return (
    <section id="about" className="about">
      <div className="reveal">
        <h2 className="sec-h">{t.about.heading}</h2>
        {t.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <dl className="results reveal" aria-label="Key results">
        {PROFILE_RESULTS.map(({ label, value, context }) => (
          <div className="result" key={label}>
            <dt>{label}</dt>
            <dd className="result-value">{value}</dd>
            <dd className="result-context">{context}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Stack({ t }: { t: CVData }) {
  return (
    <section id="stack">
      <h2 className="sec-h reveal">{t.stack.heading}</h2>
      <div className="stack-groups reveal">
        {CORE_STACK.map((g) => (
          <div key={g.name} className="stack-group">
            <h3>{g.name}</h3>
            <p className="stack-items">{g.items.join(' · ')}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience({ t }: { t: CVData }) {
  return (
    <section id="experience">
      <h2 className="sec-h reveal">{t.experience.heading}</h2>
      <div className="timeline">
        {t.experience.items.map((e) => (
          <article key={e.company} className="job reveal">
            <div className="job-meta">
              <h3 className="job-company">{e.company}</h3>
              <p className="job-period">{e.period}</p>
            </div>
            <div className="job-content">
              <p className="job-role">{e.role}</p>
              <p className="job-note">{e.note}</p>
              <ul className="job-bullets">
                {[...e.bullets, ...(e.groups ?? []).flatMap((group) => group.bullets)].map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {e.links && (
                <div className="job-links">
                  {e.links.map((l, j) => (
                    <a key={j} href={l.href} target="_blank" rel="noopener noreferrer">↗ {l.label}</a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects({ t }: { t: CVData }) {
  return (
    <section id="projects">
      <h2 className="sec-h reveal">{t.projects.heading}</h2>
      <div className="projects reveal">
        {t.projects.items.map((p, i) => (
          <div key={i} className="proj">
            <div className="proj-head">
              <h3 className="proj-name">{p.name}</h3>
              <span className="proj-role">{p.role}</span>
            </div>
            <p className="proj-desc">{p.desc}</p>
            <div className="proj-meta">
              <div className="proj-tags">
                {p.tags.map((tg, j) => <span key={j}>{tg}</span>)}
              </div>
            </div>
            {p.links && (
              <div className="proj-links">
                {p.links.map((l, j) => (
                  <a key={j} href={l.href} target="_blank" rel="noopener noreferrer">↗ {l.label}</a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Education({ t }: { t: CVData }) {
  return (
    <section id="education">
      <h2 className="sec-h reveal">{t.education.heading}</h2>
      <div className="reveal">
        {t.education.items.map((e, i) => (
          <div key={i} className="edu">
            <h3 className="edu-school">{e.school}</h3>
            <div className="edu-degree">{e.degree}</div>
            <div className="edu-period">{e.period}</div>
          </div>
        ))}
        <ul className="edu-extras">
          {t.education.extras.map((x, i) => <li key={i}>{x}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Contact({ t }: { t: CVData }) {
  const [copied, setCopied] = useState<number | null>(null);
  const [copyFailed, setCopyFailed] = useState<number | null>(null);
  const [, fullstackCV] = t.meta.cvs;
  return (
    <section id="contact">
      <div className="contact-head reveal">
        <div>
          <h2 className="sec-h" style={{ marginBottom: 14 }}>{t.contact.heading}</h2>
          <p className="contact-blurb">{t.contact.blurb}</p>
        </div>
        <a href={fullstackCV.href} download className="btn ghost">{fullstackCV.label}</a>
      </div>
      <div className="channels reveal">
        {t.contact.channels.map((c, i) => {
        const isExternal = c.href?.startsWith('http');
        return c.href ? (
          <a
              key={i}
              className="channel"
              href={c.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              <span className="channel-ic">{ICONS[c.icon]}</span>
              <div className="channel-body">
                <div className="channel-label">{c.label}</div>
                <div className="channel-value">{c.value}</div>
              </div>
              <span className={'channel-action' + (copied === i ? ' ok' : '')}>
                {copied === i ? '✓' : c.href ? '↗' : '⎘'}
              </span>
            </a>
          ) : (
            <button key={i} type="button" className="channel" onClick={async () => {
              try { await navigator.clipboard.writeText(c.value); setCopyFailed(null); setCopied(i); window.setTimeout(() => setCopied(null), 1500); } catch { setCopied(null); setCopyFailed(i); }
            }} aria-label={`Copy ${c.label}: ${c.value}`}>
              <span className="channel-ic" aria-hidden="true">{ICONS[c.icon]}</span><span className="channel-body"><span className="channel-label">{c.label}</span><span className="channel-value">{c.value}</span></span><span className={'channel-action' + (copied === i ? ' ok' : '')} aria-live="polite">{copied === i ? 'Copied' : copyFailed === i ? 'Copy failed' : 'Copy'}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function BackTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className={'back-top' + (show ? ' show' : '')}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={show ? 0 : -1}
    >
      ↑
    </button>
  );
}

export function App({ year = new Date().getFullYear() }: { year?: number }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [themeReady, setThemeReady] = useState(false);
  const t = CV_EN;
  const active = useActiveSection(SECTION_IDS);

  useReveal();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('cv_theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch { /* storage may be blocked */ }
    setThemeReady(true);
  }, []);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    if (themeReady) {
      try { localStorage.setItem('cv_theme', theme); } catch { /* storage may be blocked */ }
    }
  }, [theme, themeReady]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav theme={theme} setTheme={setTheme} t={t} active={active} />
      <main id="main" className="page" tabIndex={-1}>
        <Hero t={t} />
        <About t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Stack t={t} />
        <Education t={t} />
        <Contact t={t} />
        <footer>
          <span>© {year} <span className="l">{t.meta.name}</span></span>
          <span>{t.meta.handle} · {t.meta.location}</span>
        </footer>
      </main>
      <BackTop />
    </>
  );
}
