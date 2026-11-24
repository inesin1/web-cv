import { useEffect, useState } from 'react';
import { CV_EN } from './data';
import { ICONS } from './icons';

type Theme = 'light' | 'dark';

export function ContactsPage({ year = new Date().getFullYear() }: { year?: number }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [themeReady, setThemeReady] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [copyFailed, setCopyFailed] = useState<number | null>(null);
  const t = CV_EN;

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

  const copy = async (i: number, value: string) => {
    try { await navigator.clipboard.writeText(value); setCopyFailed(null); setCopied(i); setTimeout(() => setCopied(null), 1500); } catch { setCopied(null); setCopyFailed(i); }
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <a href="/en/" className="logo">
            <span className="mono">AN</span>
            <strong>{t.meta.name}</strong>
          </a>
          <div className="nav-spacer" />
          <div className="ctrls">
            <div className="seg">
              <button className={theme === 'light' ? 'on' : ''} onClick={() => setTheme('light')} aria-label="Light theme" aria-pressed={theme === 'light'} title="Light theme">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
              </button>
              <button className={theme === 'dark' ? 'on' : ''} onClick={() => setTheme('dark')} aria-label="Dark theme" aria-pressed={theme === 'dark'} title="Dark theme">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main id="main" className="page" tabIndex={-1}>
        <header className="hero">
          <div className="sec-label">{t.contact.kicker}</div>
          <h1 className="hero-name">{t.contact.heading}</h1>
          <p className="hero-role">{t.contact.blurb}</p>
        </header>

        <section className="channels-section">
          <div className="channels">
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
                <button key={i} type="button" className="channel" onClick={() => copy(i, c.value)} aria-label={`Copy ${c.label}: ${c.value}`}>
                  <span className="channel-ic" aria-hidden="true">{ICONS[c.icon]}</span><span className="channel-body"><span className="channel-label">{c.label}</span><span className="channel-value">{c.value}</span></span><span className={'channel-action' + (copied === i ? ' ok' : '')} aria-live="polite">{copied === i ? 'Copied' : copyFailed === i ? 'Copy failed' : 'Copy'}</span>
                </button>
              );
            })}
          </div>
        </section>

        <footer>
          <span>© {year} <span className="l">{t.meta.name}</span></span>
          <a href="/en/" className="back-link">← {t.meta.handle}</a>
        </footer>
      </main>
    </>
  );
}
