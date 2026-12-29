import { useEffect, useRef, useState, type ReactNode } from 'react';
import manifest from './images.json';
import { withBase } from './paths';

export type ArtName = keyof typeof manifest;

type ArtProps = {
  name: ArtName;
  alt: string;
  /** How wide the picture is shown, so the browser can pick the smallest file that fits. */
  sizes: string;
  /** Load straight away: only for the picture at the top of a page. */
  priority?: boolean;
  className?: string;
};

export const artUrl = (name: ArtName, width = 1200) => withBase(`/img/${name}-${width}.webp`);

export function Art({ name, alt, sizes, priority = false, className }: ArtProps) {
  const { width, height, widths } = manifest[name];
  const srcSet = (type: string) =>
    widths.map((w) => `${withBase(`/img/${name}-${w}.${type}`)} ${w}w`).join(', ');
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        src={withBase(`/img/${name}-800.webp`)}
        srcSet={srcSet('webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
  );
}

/**
 * An illustration that gives way to something real. With a mouse it changes on hover or
 * keyboard focus of the surrounding `.reveal-link`; on touch screens, once scrolled into view.
 */
export function Reveal({ art, children }: { art: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!box.current || !window.matchMedia('(hover: none)').matches) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), {
      rootMargin: '-30% 0px -30% 0px',
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={box} className={`reveal ${seen ? 'is-seen' : ''}`}>
      {art}
      <span className="reveal-real">{children}</span>
    </span>
  );
}

type HeroProps = {
  /** Venture logo shown beside the heading. */
  logo?: string;
  title: ReactNode;
  children: ReactNode;
  art: ArtName;
  alt: string;
  size?: 'tall' | 'short';
};

/** Page opening: words on plain paper, then one landscape running edge to edge below them. */
export function Hero({ title, logo, children, art, alt, size = 'tall' }: HeroProps) {
  return (
    <section className={`hero hero-${size}`}>
      <div className="wrap hero-copy">
        <h1 className={logo && 'hero-title-logo'}>
          {logo && <img src={logo} alt="" width="120" height="120" />}
          <span>{title}</span>
        </h1>
        <div className="hero-side">{children}</div>
      </div>
      <Art name={art} alt={alt} sizes="100vw" priority className={`horizon horizon-${art}`} />
    </section>
  );
}

export function Band({
  tone = 'paper',
  id,
  children,
}: {
  tone?: 'paper' | 'sand' | 'ink' | 'accent';
  id?: string;
  children: ReactNode;
}) {
  return (
    <section className={`band band-${tone}`} id={id}>
      <div className="wrap">{children}</div>
    </section>
  );
}
