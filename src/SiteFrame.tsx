import type { ReactNode } from 'react';
import { groupEmail, phones, whatsappLink } from './contact';
import { currentRoute, withBase } from './paths';

type Props = {
  children: ReactNode;
  theme?: 'parent' | 'nomoa' | 'pco' | 'ai';
  /** Keep the whole page inside the normal content width. */
  contained?: boolean;
};

const menu = [
  { path: '/divisions', label: 'Ventures' },
  { path: '/events', label: 'Events & Conferences' },
  { path: '/nomoa', label: 'Nomoa' },
  { path: '/ai', label: 'AI Solutions' },
  { path: '/contact', label: 'Contact' },
];

export function SiteFrame({ children, theme = 'parent', contained = false }: Props) {
  const route = currentRoute();
  return (
    <div className={`site theme-${theme}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="wrap topbar">
        <a className="brand" href={withBase('/')} aria-label="Dreamverse Group home">
          <img src={withBase('/img/emblem.webp')} width="96" height="96" alt="" />
          <span>Dreamverse</span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          {menu.map((item) => (
            <a key={item.path} href={withBase(item.path)} aria-current={route === item.path || route.startsWith(`${item.path}/`) ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1} className={contained ? 'wrap' : undefined}>{children}</main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-name">Dreamverse Group</p>
            <p>Harare, Zimbabwe</p>
          </div>
          <div>
            <p className="footer-label">Tel / WhatsApp</p>
            {phones.map((phone) => (
              <p key={phone.digits}><a href={whatsappLink(undefined, phone.digits)}>{phone.label}</a></p>
            ))}
          </div>
          <div>
            <p className="footer-label">Email</p>
            <p><a href={`mailto:${groupEmail}`}>{groupEmail}</a></p>
          </div>
          <nav aria-label="Footer">
            <p><a href={withBase('/contact')}>Contact</a></p>
            <p><a href={withBase('/privacy')}>Privacy</a></p>
          </nav>
          <p className="footer-note">Photographs are stock examples and do not show our own premises, staff or clients.</p>
        </div>
      </footer>
    </div>
  );
}
