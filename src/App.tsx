import { useEffect, useState } from 'react';
import type * as React from 'react';
import { ventures } from './data';
import { SiteFrame } from './SiteFrame';
import { currentRoute, withBase } from './paths';
import { PcoPage } from './PcoPage';
import { WebdevPage } from './WebdevPage';
import { AiPage } from './AiPage';

function Kicker({ children }: { children: string }) {
  return <p className="kicker"><span aria-hidden="true" />{children}</p>;
}

function VentureList() {
  return <div className="venture-list">{ventures.map((venture, index) => (
    <a className="venture-row" href={venture.path} key={venture.path}>
      <span className="row-index">0{index + 1}</span>
      <span className="row-main"><strong>{venture.name}</strong><small>{venture.label}</small></span>
      <span className="row-status">{venture.status}</span>
      <span className="row-arrow" aria-hidden="true">↗</span>
    </a>
  ))}</div>;
}

function VentureAccordion() {
  const [active, setActive] = useState(0);

  return (
    <div className="wd-accordion venture-accordion" role="list">
      {ventures.map((venture, i) => (
        <a
          key={venture.path}
          href={venture.path}
          className={`wd-accordion-panel ${i === active ? 'is-open' : ''}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(i)}
          aria-expanded={i === active}
          style={{ '--venture-accent': venture.accent } as React.CSSProperties}
        >
          <img src={venture.cover} alt="" />
          <span className="wd-accordion-scrim" />
          <span className="wd-accordion-meta venture-meta">
            <small>{venture.label}</small>
            <strong>{venture.name}</strong>
            <span className="venture-meta-summary">{venture.summary}</span>
            <span className="venture-meta-status">{venture.status}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function ParentArtwork({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`parent-artwork ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}



function Home() {
  return <SiteFrame>
    <section className="hero">
      <div className="hero-copy">
        <Kicker>Zimbabwe-based · International ambitions</Kicker>
        <h1>Possibilities, <em>connected.</em></h1>
        <p className="hero-lede">Dreamverse is a holding company in Harare, Zimbabwe. We build and back specialist teams, starting with tourism (safaris are already operating), events, and AI. Tell us what you need; we match you to the right team.</p>
        <a className="action-link" href={withBase('/contact')}>Start a conversation <span aria-hidden="true">↗</span></a>
      </div>
      <ParentArtwork
        src={withBase('/assets/dreamverse-opt1-1.webp')}
        alt="Dreamverse Option 1 landscape artwork with a terracotta sun over misty mountains and an acacia tree"
        className="hero-artwork"
      />
    </section>

    <section className="ventures-stage">
      <div className="ventures-stage-head">
        <div><Kicker>The portfolio</Kicker><h2>A growing set<br />of ventures.</h2></div>
        <p>Hover or tap a panel to explore each venture. One group, the right team.</p>
      </div>
      <VentureAccordion />
      <div className="future-row"><span className="row-index">+</span><span>More ventures in build</span><small>The portfolio is open-ended.</small></div>
    </section>

    <section className="section-block process-section">
      <div className="section-heading"><Kicker>How we work</Kicker><h2>One group.<br />The right team.</h2></div>
      <div className="section-content steps">
        <div><b>01</b><p>You contact one group.</p></div>
        <div><b>02</b><p>We match your need with the right team.</p></div>
        <div><b>03</b><p>The team delivers. You keep one point of contact.</p></div>
      </div>
    </section>

    <section className="section-block why-section">
      <div className="section-heading"><Kicker>Why Dreamverse</Kicker><h2>One relationship.<br />Working proof.</h2></div>
      <div className="section-content">
        <p className="large-copy">Why come to Dreamverse instead of going to a provider directly? Because one relationship covers tourism, events and AI, run from Harare, with work already operating on the ground. We carry your brief to the right specialist team, we stand behind what they deliver, and you keep one point of contact throughout.</p>
        <div className="steps why-steps">
          <div><b>01</b><p>One relationship across tourism, events and AI instead of three suppliers.</p></div>
          <div><b>02</b><p>Real work operating today: safaris running as Inside Africa Safaris, moving under Nomoa.</p></div>
          <div><b>03</b><p>The group backs each venture and stays accountable to you after delivery.</p></div>
        </div>
      </div>
    </section>

    <section className="status-band">
      <div><Kicker>Where we stand</Kicker><h2>Work in motion.</h2></div>
      <p>Nomoa's operating work is moving from Inside Africa Safaris. Events &amp; Conferences is building its PCO offer. AI Solutions is in development.</p>
    </section>

    <section className="section-block model-section">
      <div className="section-heading"><Kicker>Our way of work</Kicker><h2>People make<br />the calls.</h2></div>
      <div className="section-content model-with-art">
        <p className="large-copy">AI handles volume work such as research, drafting, and scheduling. People make the judgement calls.</p>
        <ParentArtwork
          src={withBase('/assets/dreamverse-opt1-2.webp')}
          alt="Dreamverse Option 1 landscape artwork showing an acacia tree on a dark rocky ridge with a warm sun over distant hills"
          className="model-artwork"
        />
      </div>
    </section>

    <section className="closing-band">
      <div><Kicker>Harare, Zimbabwe</Kicker><h2>One conversation<br />starts the work.</h2></div>
      <a className="action-link light" href={withBase('/contact')}>Contact Dreamverse <span aria-hidden="true">↗</span></a>
    </section>
  </SiteFrame>;
}

function Divisions() {
  return <SiteFrame pageLabel="Ventures">
    <section className="page-intro page-intro-with-art">
      <div>
        <Kicker>The portfolio</Kicker>
        <h1>Specialist teams.<br />One group.</h1>
        <p>A growing set of ventures, each with its own focus and identity, connected through Dreamverse.</p>
      </div>
      <ParentArtwork
        src={withBase('/assets/dreamverse-opt1-4.webp')}
        alt="Dreamverse Option 1 landscape artwork showing mountain peaks behind a terracotta sun and an acacia tree on warm sand"
        className="intro-artwork"
      />
    </section>
    <section className="page-section"><VentureList /><div className="future-row"><span className="row-index">+</span><span>More ventures in build</span><small>New ventures will be added as they are ready.</small></div></section>
  </SiteFrame>;
}

function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text: string }) {
  return <section className="page-intro"><Kicker>{eyebrow}</Kicker><h1>{title}</h1><p>{text}</p></section>;
}

function MediaSlot({ label, ratio = 'wide' }: { label: string; ratio?: string }) {
  return <div className={`media-slot ${ratio}`}><span className="slot-mark">+</span><span>{label}</span></div>;
}

const nomoaServices = [
  { title: 'ESG strategy & compliance', summary: 'Frameworks and practical steps that fit a tourism or travel business, aligned with international standards.' },
  { title: 'Carbon measurement & offsetting', summary: 'Footprint tracking for lodges, operators and aviation partners, with credible offset options.' },
  { title: 'Social impact reporting', summary: 'Community engagement, fair labour practices and local impact you can actually show clients and funders.' },
  { title: 'Sustainable operations', summary: 'Waste reduction, energy and water practices that lower cost and raise your standing.' },
  { title: 'Certification & audit support', summary: 'Preparation and evidence for recognised ESG certifications and funder reviews.' },
];

function NomoaPage() {
  return <SiteFrame pageLabel="Nomoa" theme="nomoa">
    <PageIntro eyebrow="Tourism & travel ESG" title="Nomoa" text="ESG for tourism and travel: lodges, operators and conservation partners across SADC." />
    <section className="page-section">
      <div className="section-heading"><Kicker>Services</Kicker><h2>Named services.</h2></div>
      <div className="ai-pillars">
        {nomoaServices.map((service) => (
          <article className="ai-pillar" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
          </article>
        ))}
      </div>
    </section>
    <section className="page-section">
      <div className="status-band"><div><Kicker>Current status</Kicker><h2>Operating work, today.</h2></div><p>Safari and travel operations are running now, currently trading as Inside Africa Safaris and moving under Nomoa. The ESG practice is next, and early conversations are open.</p></div>
    </section>
    <section className="page-section reveal-up tbd-section">
      <span className="tbd-tag">Update later</span>
      <div className="guide-download">
        <div className="guide-meta">
          <h3>ESG Readiness Checklist</h3>
          <p>Free download: where to start with ESG for a tourism or travel business. File to be added by the owner.</p>
        </div>
        <a className="guide-btn" href="mailto:info@dreamverse.africa?subject=ESG%20Readiness%20Checklist%20request">Request the guide <span aria-hidden="true">↗</span></a>
      </div>
      <p className="tbd-note">Owner to supply the PDF file; the button then links to the download instead of email.</p>
    </section>
    <section className="page-section">
      <Kicker>Venture artwork</Kicker>
      <div className="media-grid">
        <figure className="art-slot wide">
          <img
            src={withBase('/assets/nomoa-artwork/01-elephants-watering-hole.webp')}
            alt="Proposed Nomoa artwork: an elephant herd at a watering hole at dawn beneath the venture's golden sun"
            loading="lazy"
          />
          <figcaption>Draft venture artwork · Replace with real trip photography as itineraries are delivered.</figcaption>
        </figure>
        <figure className="art-slot square">
          <img
            src={withBase('/assets/nomoa-artwork/02-safari-drive-giraffes.webp')}
            alt="Proposed Nomoa artwork: guests small in the frame watching giraffes in the mist on a game drive"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
    <section className="page-section"><a className="action-link" href="mailto:info@dreamverse.africa">Write to us <span aria-hidden="true">↗</span></a></section>
  </SiteFrame>;
}

function VenturePage({ kind }: { kind: 'nomoa' | 'events' | 'ai' }) {
  if (kind === 'events') return <PcoPage />;
  if (kind === 'nomoa') return <NomoaPage />;
  return <AiPage />;
}

function Contact() {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${String(data.get('name') ?? '')}`);
    const body = encodeURIComponent(`Name: ${String(data.get('name') ?? '')}\nEmail: ${String(data.get('email') ?? '')}\n\n${String(data.get('message') ?? '')}`);
    window.location.href = `mailto:info@dreamverse.africa?subject=${subject}&body=${body}`;
  }

  return <SiteFrame pageLabel="Contact">
    <section className="page-intro page-intro-with-art">
      <div>
        <Kicker>Start here</Kicker>
        <h1>One point<br />of contact.</h1>
        <p>Possibilities, connected. Based in Harare, Zimbabwe. Working across SADC.</p>
      </div>
      <ParentArtwork
        src={withBase('/assets/dreamverse-opt1-3.webp')}
        alt="Dreamverse Option 1 landscape artwork showing a high terracotta sun over distant misty hills and an acacia tree"
        className="intro-artwork"
      />
    </section>
    <section className="page-section contact-grid"><div><Kicker>Write to us</Kicker><a className="contact-email" href="mailto:info@dreamverse.africa">info@dreamverse.africa</a><p>Harare, Zimbabwe</p><p className="muted">The form opens your email app. Nothing is stored or sent by this website.</p></div>
      <form className="contact-form" onSubmit={submit}><label>Your name<input name="name" autoComplete="name" required /></label><label>Your email<input name="email" type="email" autoComplete="email" required /></label><label>Message<textarea name="message" rows={5} required /></label><button className="action-link" type="submit">Open email app <span aria-hidden="true">↗</span></button></form>
    </section>
  </SiteFrame>;
}

function Brand() {
  return <SiteFrame pageLabel="Brand review"><PageIntro eyebrow="Internal checkpoint" title="Brand review" text="A place to review logo marks later. No final brand decisions are made here." /><section className="page-section"><MediaSlot label="Logo marks can be reviewed here later" /></section></SiteFrame>;
}

function Redirect({ to }: { to: string }) {
  useEffect(() => { window.location.replace(to); }, [to]);
  return <p className="redirect-note">This page has moved. <a href={to}>Continue</a>.</p>;
}

export default function App() {
  const path = currentRoute();
  if (path === '/pco') return <Redirect to={withBase('/events')} />;
  if (path === '/namoaaafrica' || path === '/namoa') return <Redirect to={withBase('/nomoa')} />;
  if (path === '/' ) return <Home />;
  if (path === '/divisions') return <Divisions />;
  if (path === '/nomoa') return <VenturePage kind="nomoa" />;
  if (path === '/events') return <VenturePage kind="events" />;
  if (path === '/ai') return <VenturePage kind="ai" />;
  if (path === '/contact') return <Contact />;
  if (path === '/brand') return <Brand />;
  if (path === '/webdev') return <WebdevPage />;
  return <SiteFrame pageLabel="Not found"><PageIntro eyebrow="404" title="Page not found" text="That page is not part of this first website draft." /><a className="action-link" href={withBase('/')}>Return home</a></SiteFrame>;
}
