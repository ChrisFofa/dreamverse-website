import type { ReactNode } from 'react';
import { withBase } from './paths';

type Props = {
  children: ReactNode;
  pageLabel?: string;
  theme?: 'parent' | 'venture' | 'nomoa' | 'pco' | 'ai';
};

export function SiteFrame({ children, pageLabel, theme = 'parent' }: Props) {
  const surfaceClass =
    theme === 'parent'
      ? 'dreamverse-surface'
      : theme === 'pco'
        ? 'venture-surface pco-surface'
        : theme === 'nomoa'
          ? 'venture-surface nomoa-surface'
          : theme === 'ai'
            ? 'venture-surface ai-surface'
            : 'venture-surface';

  return (
    <div className={`site-shell ${surfaceClass}`}>
      <header className="topbar">
        <a className="brand" href={withBase('/')} aria-label="Dreamverse Group home">
          <img className="brand-emblem" src={withBase('/assets/dreamverse-hoopoe-emblem.png')} alt="" />
          <span className="brand-name">Dreamverse <small>Group</small></span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href={withBase('/divisions')}>Ventures</a>
          <a href={withBase('/events')}>Events &amp; Conferences</a>
          <a href={withBase('/nomoa')}>Nomoa</a>
          <a href={withBase('/ai')}>AI Solutions</a>
          <a href={withBase('/webdev')}>Webdev</a>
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
