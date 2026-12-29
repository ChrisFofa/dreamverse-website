import { useEffect, useState } from 'react';
import type * as React from 'react';
import { SiteFrame } from './SiteFrame';
import { withBase } from './paths';

type DemoSlide = {
  id: string;
  src: string;
  tag: string;
  title: string;
  caption: string;
};

const demoSlides: DemoSlide[] = [
  {
    id: 'plenary',
    src: '/manus-storage/public/async-images/CQXTASlmmQzksC8VXREU4u/image-1.webp',
    tag: '01 · Keynote Hall',
    title: 'Wide atmospheric plenary',
    caption: 'Illustrative conference visual — suited to full-bleed hero framing and slow Ken Burns motion.',
  },
  {
    id: 'control',
    src: '/manus-storage/public/async-images/CQXTASlmmQzksC8VXREU4u/image-2.webp',
    tag: '02 · Production Desk',
    title: 'Behind-the-scenes precision',
    caption: 'Illustrative production visual — ideal for split editorial storytelling and process chapters.',
  },
  {
    id: 'atrium',
    src: '/manus-storage/public/async-images/CQXTASlmmQzksC8VXREU4u/image-3.webp',
    tag: '03 · Delegate Atrium',
    title: 'Human scale and networking',
    caption: 'Illustrative delegate visual — works well in asymmetric bento grids and hover reveals.',
  },
  {
    id: 'exhibition',
    src: '/manus-storage/public/async-images/CQXTASlmmQzksC8VXREU4u/image-4.webp',
    tag: '04 · Exhibition Floor',
    title: 'Spatial showcase & booths',
    caption: 'Illustrative exhibition visual — strong candidate for peek carousels and lightbox inspection.',
  },
];

const parentArtSlides: DemoSlide[] = [
  {
    id: 'opt1-1',
    src: withBase('/assets/dreamverse-opt1-1.webp'),
    tag: 'Option 1 · Frame 01',
    title: 'Terracotta sun & ridge',
    caption: 'Dreamverse Option 1 parent artwork — warm editorial illustration.',
  },
  {
    id: 'opt1-2',
    src: withBase('/assets/dreamverse-opt1-2.webp'),
    tag: 'Option 1 · Frame 02',
    title: 'Acacia silhouette & hills',
    caption: 'Dreamverse Option 1 parent artwork — grounded horizon composition.',
  },
  {
    id: 'opt1-3',
    src: withBase('/assets/dreamverse-opt1-3.webp'),
    tag: 'Option 1 · Frame 03',
    title: 'High sun over misty peaks',
    caption: 'Dreamverse Option 1 parent artwork — light atmospheric framing.',
  },
  {
    id: 'opt1-4',
    src: withBase('/assets/dreamverse-opt1-4.webp'),
    tag: 'Option 1 · Frame 04',
    title: 'Layered ranges & warm sand',
    caption: 'Dreamverse Option 1 parent artwork — balanced landscape depth.',
  },
];

function Kicker({ children }: { children: string }) {
  return <p className="kicker"><span aria-hidden="true" />{children}</p>;
}

function StudyRow({
  number,
  title,
  bestFor,
  caution,
  children,
}: {
  number: string;
  title: string;
  bestFor: string;
  caution: string;
  children: React.ReactNode;
}) {
  return (
    <section className="layout-sample wd-study">
      <div className="layout-sample-heading">
        <span className="layout-number">{number}</span>
        <div>
          <h2>{title}</h2>
          <p className="wd-note"><strong>Best for:</strong> {bestFor}</p>
          <p className="wd-note wd-note-caution"><strong>Watch out:</strong> {caution}</p>
        </div>
      </div>
      <div className="layout-sample-preview">{children}</div>
    </section>
  );
}

/* 01 — Ken Burns Cinematic Crossfade Hero */
function KenBurnsDemo({ globalPaused }: { globalPaused: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isStopped = globalPaused || paused || hovered;

  useEffect(() => {
    if (isStopped) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % demoSlides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [isStopped]);

  return (
    <div
      className="wd-demo-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="wd-control-bar">
        <span className="wd-counter">0{index + 1} / 0{demoSlides.length} · 6s crossfade</span>
        <div className="wd-btn-group">
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
          >
            {isStopped ? 'Play' : 'Pause'}
          </button>
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setIndex((c) => (c - 1 + demoSlides.length) % demoSlides.length)}
            aria-label="Previous Ken Burns frame"
          >
            ←
          </button>
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setIndex((c) => (c + 1) % demoSlides.length)}
            aria-label="Next Ken Burns frame"
          >
            →
          </button>
        </div>
      </div>

      <div className="wd-kenburns-stage" aria-live="polite">
        {demoSlides.map((slide, i) => (
          <figure
            key={slide.id}
            className={`wd-kenburns-slide ${i === index ? 'is-active' : ''} ${isStopped ? 'is-paused' : ''}`}
            aria-hidden={i !== index}
          >
            <img src={slide.src} alt={slide.title} />
            <figcaption className="wd-kenburns-caption">
              <span>{slide.tag}</span>
              <strong>{slide.title}</strong>
            </figcaption>
          </figure>
        ))}
        <div className="wd-progress-track" aria-hidden="true">
          <span
            key={`${index}-${isStopped ? 'stop' : 'run'}`}
            className={`wd-progress-fill ${isStopped ? 'is-paused' : ''}`}
          />
        </div>
      </div>

      <div className="wd-label-tabs" role="tablist" aria-label="Select slideshow frame">
        {demoSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`wd-label-tab ${i === index ? 'is-active' : ''}`}
            onClick={() => setIndex(i)}
          >
            {slide.tag}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 02 — Peek Carousel with Grouped Controls */
function PeekCarouselDemo() {
  const [index, setIndex] = useState(0);

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">0{index + 1} / 0{demoSlides.length} · Next slide peeks in</span>
        <div className="wd-btn-group">
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setIndex((c) => Math.max(0, c - 1))}
            disabled={index === 0}
            aria-label="Previous slide"
          >
            ← Prev
          </button>
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setIndex((c) => Math.min(demoSlides.length - 1, c + 1))}
            disabled={index === demoSlides.length - 1}
            aria-label="Next slide"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="wd-peek-viewport">
        <div
          className="wd-peek-track"
          style={{ transform: `translate3d(-${index * 78}%, 0, 0)` }}
        >
          {demoSlides.map((slide, i) => (
            <figure key={slide.id} className={`wd-peek-slide ${i === index ? 'is-current' : ''}`}>
              <img src={slide.src} alt={slide.title} />
              <figcaption>
                <strong>{slide.title}</strong>
                <span>{slide.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 03 — Continuous Filmstrip Marquee */
function FilmstripDemo({ globalPaused }: { globalPaused: boolean }) {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<'slow' | 'normal'>('normal');
  const stripItems = [...demoSlides, ...parentArtSlides];
  const isStopped = globalPaused || paused;

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">Hover any frame to pause · Seamless loop</span>
        <div className="wd-btn-group">
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setSpeed((s) => (s === 'normal' ? 'slow' : 'normal'))}
          >
            Speed: {speed === 'normal' ? 'Normal' : 'Slow'}
          </button>
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
          >
            {isStopped ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>

      <div className={`wd-marquee-window ${isStopped ? 'is-paused' : ''} ${speed === 'slow' ? 'is-slow' : ''}`}>
        <div className="wd-marquee-track">
          {[...stripItems, ...stripItems].map((item, idx) => (
            <figure className="wd-marquee-item" key={`${item.id}-${idx}`}>
              <img src={item.src} alt={item.title} />
              <figcaption>{item.tag}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 04 — Interactive Expanding Accordion Panels */
function ExpandingPanelsDemo() {
  const [active, setActive] = useState(0);

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">Hover or click any panel to expand</span>
      </div>
      <div className="wd-accordion" role="list">
        {demoSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`wd-accordion-panel ${i === active ? 'is-open' : ''}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-expanded={i === active}
          >
            <img src={slide.src} alt={slide.title} />
            <span className="wd-accordion-scrim" />
            <span className="wd-accordion-meta">
              <small>{slide.tag}</small>
              <strong>{slide.title}</strong>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* 05 — Asymmetric Bento Grid + Lightbox */
function BentoLightboxDemo() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((c) => (c === null ? null : (c + 1) % demoSlides.length));
      if (e.key === 'ArrowLeft') setLightboxIndex((c) => (c === null ? null : (c - 1 + demoSlides.length) % demoSlides.length));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex]);

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">Hover for zoom · Click any tile to open lightbox</span>
      </div>
      <div className="wd-bento">
        {demoSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`wd-bento-tile wd-bento-tile-${i + 1}`}
            onClick={() => setLightboxIndex(i)}
          >
            <img src={slide.src} alt={slide.title} loading="lazy" />
            <span className="wd-bento-caption">
              <small>{slide.tag}</small>
              <strong>{slide.title}</strong>
            </span>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="wd-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={demoSlides[lightboxIndex].title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="wd-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <div className="wd-lightbox-bar">
              <span>0{lightboxIndex + 1} / 0{demoSlides.length} — {demoSlides[lightboxIndex].title}</span>
              <div className="wd-btn-group">
                <button
                  type="button"
                  className="wd-ctrl-btn"
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + demoSlides.length) % demoSlides.length)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="wd-ctrl-btn"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % demoSlides.length)}
                >
                  →
                </button>
                <button type="button" className="wd-ctrl-btn" onClick={() => setLightboxIndex(null)}>
                  Close ✕
                </button>
              </div>
            </div>
            <img src={demoSlides[lightboxIndex].src} alt={demoSlides[lightboxIndex].title} />
            <p>{demoSlides[lightboxIndex].caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* 06 — Editorial Split Story with Animated Chapter Switch */
function SplitChapterDemo() {
  const [chapter, setChapter] = useState(0);
  const current = parentArtSlides[chapter];

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">Click any chapter to animate image handoff</span>
      </div>
      <div className="wd-split-story">
        <div className="wd-split-stage">
          <img key={current.id} src={current.src} alt={current.title} className="wd-split-img" />
          <span className="wd-split-badge">{current.tag}</span>
        </div>
        <div className="wd-split-chapters" role="tablist" aria-label="Editorial chapters">
          {parentArtSlides.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === chapter}
              className={`wd-chapter-btn ${i === chapter ? 'is-active' : ''}`}
              onClick={() => setChapter(i)}
            >
              <span>0{i + 1}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 07 — Before / After Comparison Slider */
function CompareSliderDemo() {
  const [position, setPosition] = useState(52);

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">Drag slider to compare two visual states ({position}%)</span>
      </div>
      <div className="wd-compare-stage">
        <img
          className="wd-compare-base"
          src={demoSlides[2].src}
          alt="Delegate atrium daylight networking mood"
        />
        <div
          className="wd-compare-overlay"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={demoSlides[0].src}
            alt="Evening plenary hall keynote mood"
          />
        </div>
        <div className="wd-compare-divider" style={{ left: `${position}%` }} aria-hidden="true">
          <span>↔</span>
        </div>
        <span className="wd-compare-label wd-compare-left">Plenary mood</span>
        <span className="wd-compare-label wd-compare-right">Atrium mood</span>
        <input
          className="wd-compare-range"
          type="range"
          min={8}
          max={92}
          value={position}
          aria-label="Compare two visual frames"
          onChange={(e) => setPosition(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

/* 09 — Skeleton Shimmer (future image slots) */
function ShimmerSkeletonDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">Shimmer placeholder → swaps to image when ready</span>
        <div className="wd-btn-group">
          <button
            type="button"
            className="wd-ctrl-btn"
            onClick={() => setLoading((v) => !v)}
            aria-pressed={loading}
          >
            {loading ? 'Show image' : 'Show skeleton'}
          </button>
        </div>
      </div>
      <div className="dv-shimmer-frame">
        {loading ? (
          <div className="dv-shimmer" style={{ width: '100%', height: '100%' }} role="img" aria-label="Image loading placeholder" />
        ) : (
          <img src={demoSlides[0].src} alt={demoSlides[0].title} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
      </div>
    </div>
  );
}

/* 08 — Stacked Card Deck (Tactile Shuffle) */
function StackedDeckDemo() {
  const [topIndex, setTopIndex] = useState(0);

  function advance() {
    setTopIndex((c) => (c + 1) % parentArtSlides.length);
  }

  return (
    <div className="wd-demo-card">
      <div className="wd-control-bar">
        <span className="wd-counter">Card 0{topIndex + 1} / 0{parentArtSlides.length} · Click deck to cycle</span>
        <div className="wd-btn-group">
          <button type="button" className="wd-ctrl-btn" onClick={advance}>
            Next card →
          </button>
        </div>
      </div>

      <div className="wd-deck-wrap">
        <div className="wd-deck-stage" onClick={advance} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); } }} aria-label="Cycle stacked photo cards">
          {parentArtSlides.map((slide, i) => {
            const offset = (i - topIndex + parentArtSlides.length) % parentArtSlides.length;
            return (
              <figure
                key={slide.id}
                className={`wd-deck-card wd-deck-pos-${offset}`}
                style={{ zIndex: parentArtSlides.length - offset }}
              >
                <img src={slide.src} alt={slide.title} />
                <figcaption>
                  <small>{slide.tag}</small>
                  <strong>{slide.title}</strong>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="wd-deck-copy">
          <span className="wd-deck-step">0{topIndex + 1}</span>
          <h3>{parentArtSlides[topIndex].title}</h3>
          <p>{parentArtSlides[topIndex].caption}</p>
          <button type="button" className="wd-ctrl-btn" onClick={advance}>
            Shuffle next frame ↻
          </button>
        </div>
      </div>
    </div>
  );
}

export function WebdevPage() {
  const [globalPaused, setGlobalPaused] = useState(false);

  return (
    <SiteFrame pageLabel="Webdev">
      <section className="page-intro wd-intro">
        <div>
          <Kicker>Internal working studio · Live motion previews</Kicker>
          <h1>Image display &amp; motion styles</h1>
          <p>
            Eight researched, real-world ways to present photography and artwork—animated live so you can feel each style before choosing what belongs on Dreamverse or its venture pages. All visuals below are working layout demos (Option 1 artwork and illustrative conference scenes), not past client proof.
          </p>
        </div>
        <div className="wd-global-controls">
          <button
            type="button"
            className="action-link"
            onClick={() => setGlobalPaused((v) => !v)}
            aria-pressed={globalPaused}
          >
            {globalPaused ? 'Resume all auto-motion ▶' : 'Pause all auto-motion ❚❚'}
          </button>
          <span className="wd-global-hint">Follows WCAG 2.2.2 pause control &amp; reduced-motion rules.</span>
        </div>
      </section>

      <div className="webdev-column">
        <StudyRow
          number="01"
          title="Ken Burns crossfade slideshow"
          bestFor="Atmospheric hero bands (PCO venues, Nomoa destinations) where gentle cinema-like drift builds mood without flashy cuts."
          caution="Use a slow 5–7s cadence, labeled chapter tabs instead of tiny dots, and always pause on hover or button click."
        >
          <KenBurnsDemo globalPaused={globalPaused} />
        </StudyRow>

        <StudyRow
          number="02"
          title="Peek track carousel"
          bestFor="Multi-photo galleries, event recaps, or itineraries where showing a slice of the next frame signals there is more to explore."
          caution="Never hide primary navigation or key business claims inside slide 3—most visitors only view slides 1 and 2."
        >
          <PeekCarouselDemo />
        </StudyRow>

        <StudyRow
          number="03"
          title="Continuous filmstrip marquee"
          bestFor="Partner walls, venue atmosphere reels, or visual rhythm between structured text sections."
          caution="Keep movement smooth and slow, pause immediately on hover, and never put dense paragraphs inside moving cards."
        >
          <FilmstripDemo globalPaused={globalPaused} />
        </StudyRow>

        <StudyRow
          number="04"
          title="Expanding accordion panels"
          bestFor="Comparing 3–4 ventures, conference pillars, or destinations in one compact horizontal band."
          caution="Limit to 3–5 panels max; stack vertically on mobile so touch users aren't squeezing narrow vertical slices."
        >
          <ExpandingPanelsDemo />
        </StudyRow>

        <StudyRow
          number="05"
          title="Asymmetric bento grid + lightbox"
          bestFor="High-trust portfolios and venue showcases where every image stays immediately visible, with click-to-zoom inspection."
          caution="Pair with consistent editorial photography and keyboard Escape/Arrow lightbox controls."
        >
          <BentoLightboxDemo />
        </StudyRow>

        <StudyRow
          number="06"
          title="Editorial split story with chapter reveal"
          bestFor="Step-by-step process storytelling (how Dreamverse routes work, or PCO's four delivery phases) pairing text with a crisp image handoff."
          caution="Keep each chapter to 1–2 short sentences so readers can scan and switch frames effortlessly."
        >
          <SplitChapterDemo />
        </StudyRow>

        <StudyRow
          number="07"
          title="Before / after comparison slider"
          bestFor="Venue transformations (empty hall → live congress), ESG impact comparisons, or brand-mood studies."
          caution="Only use when two images genuinely share a clear comparison story—otherwise it feels gimmicky."
        >
          <CompareSliderDemo />
        </StudyRow>

        <StudyRow
          number="08"
          title="Tactile stacked card deck"
          bestFor="Curated visual highlights, safari field moments, or mobile-friendly story collections where manual discovery feels personal."
          caution="Always pair with a clear step counter and Next button so visitors don't miss that the stack is interactive."
        >
          <StackedDeckDemo />
        </StudyRow>

        <StudyRow
          number="09"
          title="Skeleton shimmer loader"
          bestFor="Image slots waiting on real photography (venture pages, case studies) so placeholders feel intentional rather than empty."
          caution="Respect prefers-reduced-motion and swap the skeleton for the real image the moment the file exists."
        >
          <ShimmerSkeletonDemo />
        </StudyRow>
      </div>

      <section className="research-notes">
        <Kicker>Research references behind these patterns</Kicker>
        <p>
          Moving visuals work best when they serve atmosphere or secondary exploration—never when they hide core value propositions. Across W3C accessibility guidance and UX testing, the strongest moving displays give visitors explicit Pause controls, meaningful labels instead of bare dots, visible next-slide hints, and 5–7 second pacing.
        </p>
        <ul>
          <li><a href="https://www.w3.org/WAI/tutorials/carousels/" target="_blank" rel="noreferrer">W3C WAI Carousels Tutorial: WCAG 2.2.2 Pause/Stop/Hide &amp; keyboard structure</a></li>
          <li><a href="https://www.smashingmagazine.com/2022/04/designing-better-carousel-ux/" target="_blank" rel="noreferrer">Smashing Magazine: Designing Better Carousel UX (labels, grouped controls, 5–7s delay, information scent)</a></li>
          <li><a href="https://www.nngroup.com/articles/designing-effective-carousels/" target="_blank" rel="noreferrer">Nielsen Norman Group: Carousel usability and 5-frame ceiling</a></li>
          <li><a href="https://www.nngroup.com/articles/characteristics-minimalism/" target="_blank" rel="noreferrer">Nielsen Norman Group: Minimalist design and purposeful imagery</a></li>
        </ul>
      </section>

      <section className="brand-kit-section" aria-labelledby="dreamverse-brand-kit-title">
        <div className="brand-kit-header">
          <div>
            <Kicker>Current owner-reviewed kit</Kicker>
            <h2 id="dreamverse-brand-kit-title">Dreamverse brand kit</h2>
            <p className="brand-kit-summary">
              The compact hoopoe is the selected Dreamverse logo emblem; the larger hoopoe is a separate mascot. This Preview applies the proposed warm palette, type pairing, and optional Option 1 landscape artwork on the Dreamverse parent pages only (not on venture pages).
            </p>
          </div>
          <div className="brand-kit-actions">
            <a className="action-link" href={withBase('/assets/Dreamverse-Brand-Kit.pdf')} target="_blank" rel="noreferrer">Open PDF</a>
            <a className="action-link" href={withBase('/assets/Dreamverse-Brand-Kit.pdf')} download="Dreamverse-Brand-Kit.pdf">Download PDF</a>
          </div>
        </div>
        <iframe className="brand-kit-viewer" src={withBase('/assets/Dreamverse-Brand-Kit.pdf#view=FitH')} title="Dreamverse brand kit PDF" loading="lazy" />
        <p className="brand-kit-fallback">If the embedded viewer is unavailable, use Open PDF or Download PDF above.</p>
      </section>

      <section className="brand-kit-section" aria-labelledby="pco-brand-kit-title">
        <div className="brand-kit-header">
          <div>
            <Kicker>Draft venture identity · pending owner approval</Kicker>
            <h2 id="pco-brand-kit-title">Events &amp; Conferences (PCO) brand kit</h2>
            <p className="brand-kit-summary">
              Proposed round-table emblem, warm-paper palette with a single event-blue highlight, and the DM Serif Display + Inter type pairing. This kit is a draft for owner review, not final brand rules. It is applied to the PCO venture page only; the Dreamverse parent pages and other ventures keep their own identity.
            </p>
          </div>
          <div className="brand-kit-actions">
            <a className="action-link" href={withBase('/assets/Dreamverse-Events-Conferences-PCO-Brand-Kit.pdf')} target="_blank" rel="noreferrer">Open PDF</a>
            <a className="action-link" href={withBase('/assets/Dreamverse-Events-Conferences-PCO-Brand-Kit.pdf')} download="Dreamverse-Events-Conferences-PCO-Brand-Kit.pdf">Download PDF</a>
          </div>
        </div>
        <iframe className="brand-kit-viewer" src={withBase('/assets/Dreamverse-Events-Conferences-PCO-Brand-Kit.pdf#view=FitH')} title="Dreamverse Events and Conferences PCO brand kit PDF" loading="lazy" />
        <p className="brand-kit-fallback">If the embedded viewer is unavailable, use Open PDF or Download PDF above.</p>
      </section>

      <section className="brand-kit-section" aria-labelledby="nomoa-brand-kit-title">
        <div className="brand-kit-header">
          <div>
            <Kicker>Active venture direction kit · pending owner approval</Kicker>
            <h2 id="nomoa-brand-kit-title">Nomoa Africa brand kit</h2>
            <p className="brand-kit-summary">
              The refined safari-hat emblem, a golden-hour palette with safari gold as the single highlight, and the shared DM Serif Display + Inter pairing. Nomoa is the group&apos;s active venture; this kit formalises the identity already in the field. It is applied to the Nomoa page only; parent and other venture pages keep their own identity.
            </p>
          </div>
          <div className="brand-kit-actions">
            <a className="action-link" href={withBase('/assets/Nomoa-Africa-Safari-Wildlife-Brand-Kit.pdf')} target="_blank" rel="noreferrer">Open PDF</a>
            <a className="action-link" href={withBase('/assets/Nomoa-Africa-Safari-Wildlife-Brand-Kit.pdf')} download="Nomoa-Africa-Safari-Wildlife-Brand-Kit.pdf">Download PDF</a>
          </div>
        </div>
        <iframe className="brand-kit-viewer" src={withBase('/assets/Nomoa-Africa-Safari-Wildlife-Brand-Kit.pdf#view=FitH')} title="Nomoa Africa safari and wildlife brand kit PDF" loading="lazy" />
        <p className="brand-kit-fallback">If the embedded viewer is unavailable, use Open PDF or Download PDF above.</p>
      </section>

      <section className="brand-kit-section" aria-labelledby="ai-brand-kit-title">
        <div className="brand-kit-header">
          <div>
            <Kicker>Draft venture identity · emblem in development</Kicker>
            <h2 id="ai-brand-kit-title">AI Solutions brand kit</h2>
            <p className="brand-kit-summary">
              Warm-paper palette with circuit green as the single highlight, the shared DM Serif Display + Inter pairing, and two artwork series. The disc-free Series B is applied to the AI Solutions page and its portfolio panel only. The emblem has not been chosen yet, so the venture uses a plain wordmark.
            </p>
          </div>
          <div className="brand-kit-actions">
            <a className="action-link" href={withBase('/assets/Dreamverse-AI-Solutions-Brand-Kit.pdf')} target="_blank" rel="noreferrer">Open PDF</a>
            <a className="action-link" href={withBase('/assets/Dreamverse-AI-Solutions-Brand-Kit.pdf')} download="Dreamverse-AI-Solutions-Brand-Kit.pdf">Download PDF</a>
          </div>
        </div>
        <iframe className="brand-kit-viewer" src={withBase('/assets/Dreamverse-AI-Solutions-Brand-Kit.pdf#view=FitH')} title="Dreamverse AI Solutions brand kit PDF" loading="lazy" />
        <p className="brand-kit-fallback">If the embedded viewer is unavailable, use Open PDF or Download PDF above.</p>
      </section>
    </SiteFrame>
  );
}
