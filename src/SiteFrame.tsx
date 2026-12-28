import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  pageLabel?: string;
  theme?: 'parent' | 'venture' | 'nomoa' | 'pco';
};

export function SiteFrame({ children, pageLabel, theme = 'parent' }: Props) {
  const surfaceClass =
    theme === 'parent'
      ? 'dreamverse-surface'
      : theme === 'pco'
        ? 'venture-surface pco-surface'
        : theme === 'nomoa'
          ? 'venture-surface nomoa-surface'
          : 'venture-surface';

  return (
    <div className={`site-shell ${surfaceClass}`}>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Dreamverse Group home">
          <img className="brand-emblem" src="/assets/dreamverse-hoopoe-emblem.png" alt="" />
          <span className="brand-name">Dreamverse <small>Group</small></span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="/divisions">Ventures</a>
          <a href="/events">Events &amp; Conferences</a>
          <a href="/nomoa">Nomoa</a>
          <a href="/ai">AI Solutions</a>
          <a href="/webdev">Webdev</a>
        </nav>
      </header>
      {pageLabel && <div className="page-ribbon"><span>Dreamverse Group</span><span>{pageLabel}</span></div>}
      <main>{children}</main>
      <footer className="footer">
        <div>
          <strong>Dreamverse Group</strong>
          <span>{theme === 'parent' ? 'Possibilities, connected. · Harare, Zimbabwe' : 'Harare, Zimbabwe'}</span>
        </div>
        <a href="mailto:info@dreamverse.africa">info@dreamverse.africa</a>
        <span className="footer-note">Working across SADC</span>
      </footer>
    </div>
  );
}
