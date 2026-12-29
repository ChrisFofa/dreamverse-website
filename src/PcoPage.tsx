import { useState } from 'react';
import type * as React from 'react';
import { SiteFrame } from './SiteFrame';
import { withBase } from './paths';

const capabilities = [
  {
    index: '01',
    title: 'Congress Strategy & Project Management',
    summary: 'End-to-end timelines, committee governance, budgeting, risk planning, and supplier coordination from initial brief to post-event reporting.',
  },
  {
    index: '02',
    title: 'Programme, Speakers & Abstracts',
    summary: 'Structured call-for-papers administration, scientific committee support, keynote liaison, and multi-track session scheduling.',
  },
  {
    index: '03',
    title: 'Delegate Registration & Experience',
    summary: 'Online registration flows, payment tracking, badging, on-site hospitality desks, and responsive pre-event delegate communications.',
  },
  {
    index: '04',
    title: 'Sponsorship & Exhibition Management',
    summary: 'Partner prospectuses, exhibition floorplans, stand specifications, and coordinated exhibitor onboarding to support commercial sustainability.',
  },
  {
    index: '05',
    title: 'Destination, Accommodation & Social',
    summary: 'Venue sourcing, hotel room-block coordination, VIP and airport transfers, networking receptions, and formal gala dinners.',
  },
  {
    index: '06',
    title: 'Technical Production & Hybrid Delivery',
    summary: 'Plenary staging, audio-visual oversight, simultaneous interpretation coordination, and live-streamed or hybrid delegate access.',
  },
];

const lifecycle = [
  {
    step: 'Phase 01',
    title: 'Feasibility & Brief',
    detail: 'Clarify objectives, host city, delegate profile, budget model, and governance before committing venue contracts.',
  },
  {
    step: 'Phase 02',
    title: 'Design & Programme',
    detail: 'Lock venues, partner prospectuses, speaker workflows, and delegate communication milestones on one shared schedule.',
  },
  {
    step: 'Phase 03',
    title: 'Registration & Production',
    detail: 'Open delegate onboarding, coordinate exhibitors and technical run-sheets, and prepare on-site staffing plans.',
  },
  {
    step: 'Phase 04',
    title: 'On-Site Delivery & Close-Out',
    detail: 'Run calm plenary and breakout operations on the ground, followed by financial reconciliation and post-event evaluation.',
  },
];

const moduleOptions = [
  'Full-service PCO',
  'Registration & delegate care',
  'Programme & speakers',
  'Sponsorship & exhibition',
  'Venue, accommodation & logistics',
  'AV & hybrid production',
];

export function PcoPage() {
  const [selectedModules, setSelectedModules] = useState<string[]>(['Full-service PCO']);

  function toggleModule(name: string) {
    setSelectedModules((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  }

  function handleRfpSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const org = String(data.get('organisation') ?? '').trim();
    const contact = String(data.get('contactName') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const eventType = String(data.get('eventType') ?? '').trim();
    const delegates = String(data.get('delegates') ?? '').trim();
    const hostCity = String(data.get('hostCity') ?? '').trim();
    const timeframe = String(data.get('timeframe') ?? '').trim();
    const notes = String(data.get('notes') ?? '').trim();
    const scope = selectedModules.length > 0 ? selectedModules.join(', ') : 'To be discussed';

    const subject = encodeURIComponent(`PCO Project Brief: ${org || 'Conference Enquiry'}`);
    const body = encodeURIComponent(
      [
        `Organisation / Association: ${org}`,
        `Contact Name: ${contact}`,
        `Email: ${email}`,
        `Event Format: ${eventType}`,
        `Estimated Delegates: ${delegates}`,
        `Target Host City / Region: ${hostCity}`,
        `Target Dates / Quarter: ${timeframe}`,
        `Scope Modules: ${scope}`,
        '',
        'Additional context:',
        notes || '(None provided)',
      ].join('\n'),
    );
    window.location.href = `mailto:info@dreamverse.africa?subject=${subject}&body=${body}`;
  }

  return (
    <SiteFrame pageLabel="PCO" theme="pco">
      <div className="pco-page">
        <div className="pco-concept-bar" role="note">
          <span>Preview concept</span>
          <p>Draft venture identity and artwork from the PCO brand kit, with proposed capability wording for owner review. Replace artwork with verified photography as real events are delivered.</p>
        </div>

        <section className="pco-hero">
          <div className="pco-hero-top">
            <div className="pco-hero-copy">
              <p className="pco-eyebrow"><span aria-hidden="true" />Professional Conference Organisation · Harare &amp; SADC</p>
              <h1>PCO</h1>
              <p className="pco-hero-subhead">
                Structured conference management for associations, institutions, and corporate summits, combining disciplined planning with calm on-site execution.
              </p>
              <div className="pco-hero-actions">
                <a className="pco-btn pco-btn-primary" href="#pco-rfp">Request a proposal <span aria-hidden="true">↗</span></a>
                <a className="pco-btn pco-btn-ghost" href="#pco-capabilities">Explore capabilities</a>
              </div>
            </div>
            <aside className="pco-hero-aside" aria-label="PCO positioning summary">
              <div className="pco-stat-row">
                <span>Engagement model</span>
                <strong>Full-service or modular PCO</strong>
              </div>
              <div className="pco-stat-row">
                <span>Operating base</span>
                <strong>Harare, Zimbabwe · SADC focus</strong>
              </div>
              <div className="pco-stat-row">
                <span>Parent group</span>
                <strong>A Dreamverse venture</strong>
              </div>
            </aside>
          </div>
          <figure className="pco-hero-media">
            <img
              src={withBase('/assets/pco-artwork/01-main-stage.webp')}
              alt="Proposed Dreamverse PCO artwork: a keynote plenary with a light-blue disc as screen and rising sun over a modern conference stage"
              loading="lazy"
            />
            <figcaption>Draft venture artwork · Replace with verified Dreamverse PCO photography as events are delivered.</figcaption>
          </figure>
        </section>

        <section className="pco-section pco-audience-section" aria-labelledby="pco-routing-heading">
          <div className="pco-section-head">
            <p className="pco-eyebrow"><span aria-hidden="true" />Two journeys, one clear path</p>
            <h2 id="pco-routing-heading">Choose where you need to go.</h2>
          </div>
          <div className="pco-audience-grid">
            <article className="pco-route-card pco-route-organiser">
              <div className="pco-route-image">
                <img
                  src={withBase('/assets/pco-artwork/05-welcome-registration.webp')}
                  alt="Proposed Dreamverse PCO artwork: a calm welcome and registration desk with delegates collecting badges"
                  loading="lazy"
                />
              </div>
              <div className="pco-route-body">
                <p className="pco-eyebrow"><span aria-hidden="true" />For organisers &amp; associations</p>
                <h3>Commission a conference partner.</h3>
                <p>
                  Engage our team to manage an entire congress or plug into specific modules, from registration and programme coordination to venue logistics and sponsor delivery.
                </p>
                <a className="pco-btn pco-btn-light" href="#pco-rfp">Start a project brief <span aria-hidden="true">↗</span></a>
              </div>
            </article>

            <article className="pco-route-card pco-route-delegate">
              <div className="pco-route-image">
                <img
                  src={withBase('/assets/pco-artwork/02-networking-reception.webp')}
                  alt="Proposed Dreamverse PCO artwork: an evening networking reception with delegates talking beneath the light-blue disc"
                  loading="lazy"
                />
              </div>
              <div className="pco-route-body">
                <p className="pco-eyebrow"><span aria-hidden="true" />For delegates &amp; attendees</p>
                <h3>Upcoming conference portals.</h3>
                <p>
                  Public registration links, programme timetables, and venue guides will be published here once individual events are open for public announcement. No public event registrations are currently listed.
                </p>
                <p className="pipeline-line">Now accepting briefs for 2027 going forward</p>
                <a className="pco-btn pco-btn-outline" href="mailto:info@dreamverse.africa?subject=PCO%20Delegate%20Enquiry">General enquiries <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          </div>
        </section>

        <section className="pco-section" id="pco-capabilities" aria-labelledby="pco-capabilities-heading">
          <div className="pco-section-head pco-section-head-split">
            <div>
              <p className="pco-eyebrow"><span aria-hidden="true" />Proposed PCO capability scope</p>
              <h2 id="pco-capabilities-heading">Every discipline of a modern congress, under one roof.</h2>
            </div>
            <p className="pco-section-intro">
              Modelled on international PCO standards: take a single turnkey partner from bid to reconciliation, or select the specific operational modules your internal committee needs most.
            </p>
          </div>
          <div className="pco-capability-grid">
            {capabilities.map((item) => (
              <article className="pco-capability-card" key={item.index}>
                <span className="pco-capability-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pco-section reveal-up tbd-section" aria-labelledby="pco-service-lines-heading">
          <span className="tbd-tag">Update later</span>
          <div className="pco-section-head pco-section-head-split">
            <div>
              <p className="pco-eyebrow"><span aria-hidden="true" />Proposed service lines</p>
              <h2 id="pco-service-lines-heading">Concrete ways to engage us.</h2>
            </div>
            <p className="pco-section-intro">
              Modeled on international PCO benchmarks (e.g. Kaleidoscope Conferences, Cape Town). Each line lists its typical planning lead time so committees know when to start the conversation. Confirm final wording and lead times with the owner before launch.
            </p>
          </div>
          <div className="service-lines">
            <article className="service-line">
              <h3>In-person congresses</h3>
              <p>Full on-ground congress management across Zimbabwe and SADC: venue, registration, production and hospitality.</p>
              <span className="lead-time">Lead time: 12–18 months</span>
            </article>
            <article className="service-line">
              <h3>Virtual conferences</h3>
              <p>Fully branded online conferences for associations: platform production, streaming and delegate engagement.</p>
              <span className="lead-time">Lead time: 6–12 months</span>
            </article>
            <article className="service-line">
              <h3>Hybrid conferences</h3>
              <p>One unified experience for in-room and online delegates: multi-feed AV and unified registration.</p>
              <span className="lead-time">Lead time: 6–12 months</span>
            </article>
            <article className="service-line">
              <h3>Registration-only support</h3>
              <p>Registration portals, payments, badging and check-in for other organisers who run their own event.</p>
              <span className="lead-time">Lead time: 3–12 months</span>
            </article>
          </div>
          <p className="tbd-note">Owner to confirm: which of these lines launch first, and final lead times per line.</p>
        </section>

        <section className="pco-section reveal-up tbd-section delay-1" aria-labelledby="pco-credentials-heading">
          <span className="tbd-tag">Update later</span>
          <div className="pco-section-head">
            <p className="pco-eyebrow"><span aria-hidden="true" />Credentials &amp; membership</p>
            <h2 id="pco-credentials-heading">One verifiable credential beats ten claims.</h2>
          </div>
          <p>
            International PCOs lead with verifiable credentials rather than adjectives. Before launch, pursue and display one recognised credential here, such as Cvent certification (event technology), IAPCO membership (international PCO standards), or SAACI membership (Southern African Association for the Conference Industry).
          </p>
          <div className="tbd-placeholder">Credential badge and verification link to be added here once confirmed with the owner.</div>
        </section>

        <section className="pco-section pco-lifecycle-section" aria-labelledby="pco-lifecycle-heading">
          <div className="pco-section-head">
            <p className="pco-eyebrow"><span aria-hidden="true" />How a congress is delivered</p>
            <h2 id="pco-lifecycle-heading">Four disciplined phases from first brief to close-out.</h2>
          </div>
          <div className="pco-lifecycle-grid">
            {lifecycle.map((item) => (
              <article className="pco-lifecycle-step" key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pco-section pco-showcase-section" aria-labelledby="pco-showcase-heading">
          <div className="pco-showcase-grid">
            <div className="pco-showcase-copy">
              <p className="pco-eyebrow"><span aria-hidden="true" />Case studies &amp; atmosphere</p>
              <h2 id="pco-showcase-heading">Built to showcase real conferences, never invented numbers.</h2>
              <p>
                Leading international PCO websites earn trust through real delegate photography, venue scale, and transparent post-event outcomes. As Dreamverse PCO delivers verified conferences and obtains client approval, each engagement will appear here with its format, host city, and scope delivered.
              </p>
              <div className="pco-example-meta">
                <div><span>Example format</span><strong>Association Congress · Summit · Exhibition</strong></div>
                <div><span>Evidence status</span><strong>Verified case studies to be added post-delivery</strong></div>
              </div>
            </div>
            <figure className="pco-showcase-media">
              <img
                src={withBase('/assets/pco-artwork/04-event-pavilion.webp')}
                alt="Proposed Dreamverse PCO artwork: an event pavilion and exhibition floor beneath the venture's light-blue disc"
                loading="lazy"
              />
              <figcaption>Draft venture artwork · Reserved for verified PCO case studies.</figcaption>
            </figure>
          </div>
        </section>

        <section className="pco-section reveal-up tbd-section delay-2" aria-labelledby="pco-guide-heading">
          <span className="tbd-tag">Update later</span>
          <div className="guide-download">
            <div className="guide-meta">
              <h3 id="pco-guide-heading">Conference Planning Guide</h3>
              <p>Free download: how to brief a PCO, plan registration, and structure a congress timeline. File to be added by the owner.</p>
            </div>
            <a className="guide-btn" href="mailto:info@dreamverse.africa?subject=Conference%20Planning%20Guide%20request">Request the guide <span aria-hidden="true">↗</span></a>
          </div>
          <p className="tbd-note">Owner to supply the PDF file; the button then links to the download instead of email.</p>
        </section>

        <section className="pco-section pco-rfp-section" id="pco-rfp" aria-labelledby="pco-rfp-heading">
          <div className="pco-rfp-grid">
            <div className="pco-rfp-copy">
              <p className="pco-eyebrow"><span aria-hidden="true" />Project brief &amp; RFP</p>
              <h2 id="pco-rfp-heading">Outline your conference in two minutes.</h2>
              <p>
                Share your indicative event format, delegate scale, host city, and required modules. Submitting prepares a structured proposal brief in your email app addressed to Dreamverse. Nothing is stored by this website.
              </p>
              <div className="pco-rfp-direct">
                <span>Direct email</span>
                <a href="mailto:info@dreamverse.africa?subject=PCO%20Proposal%20Enquiry">info@dreamverse.africa</a>
              </div>
            </div>

            <form className="pco-rfp-form" onSubmit={handleRfpSubmit}>
              <div className="pco-form-row">
                <label>
                  Organisation or association
                  <input name="organisation" placeholder="e.g. Regional Medical Association" required />
                </label>
                <label>
                  Your name
                  <input name="contactName" autoComplete="name" placeholder="Full name" required />
                </label>
              </div>
              <div className="pco-form-row">
                <label>
                  Work email
                  <input name="email" type="email" autoComplete="email" placeholder="name@organisation.org" required />
                </label>
                <label>
                  Event format
                  <select name="eventType" defaultValue="Association Congress">
                    <option value="Association Congress">Association Congress</option>
                    <option value="Corporate or Industry Summit">Corporate or Industry Summit</option>
                    <option value="Policy or Ministerial Forum">Policy or Ministerial Forum</option>
                    <option value="Conference & Exhibition">Conference &amp; Exhibition</option>
                    <option value="Symposium or Workshop">Symposium or Workshop</option>
                  </select>
                </label>
              </div>
              <div className="pco-form-row">
                <label>
                  Estimated delegates
                  <select name="delegates" defaultValue="150–400">
                    <option value="Under 150">Under 150</option>
                    <option value="150–400">150–400</option>
                    <option value="400–1,000">400–1,000</option>
                    <option value="1,000+">1,000+</option>
                  </select>
                </label>
                <label>
                  Target host city or region
                  <input name="hostCity" placeholder="e.g. Harare or Victoria Falls" required />
                </label>
              </div>
              <label>
                Indicative dates or quarter
                <input name="timeframe" placeholder="e.g. Q3 2027 or flexible" />
              </label>

              <fieldset className="pco-modules-fieldset">
                <legend>Modules needed</legend>
                <div className="pco-module-chips">
                  {moduleOptions.map((option) => {
                    const active = selectedModules.includes(option);
                    return (
                      <button
                        type="button"
                        key={option}
                        className={`pco-chip ${active ? 'is-active' : ''}`}
                        aria-pressed={active}
                        onClick={() => toggleModule(option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label>
                Key objectives or notes
                <textarea name="notes" rows={3} placeholder="Share anything helpful about venue status, committees, or sponsors." />
              </label>

              <button className="pco-btn pco-btn-primary" type="submit">
                Prepare proposal email <span aria-hidden="true">↗</span>
              </button>
            </form>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
