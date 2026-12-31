import { useState } from 'react';
import { emailLink } from './contact';
import { MessageForm } from './MessageForm';
import { withBase } from './paths';
import { SiteFrame } from './SiteFrame';
import { Art, Band, Hero } from './ui';

const mice = [
  ['M', 'Meetings', 'Board meetings, workshops and company gatherings, with the venue, equipment and catering arranged for you.'],
  ['I', 'Incentives', 'Reward trips that thank your best people and give the whole team something to aim for.'],
  ['C', 'Conferences', 'From programme and speakers to registration, delegate care and production.'],
  ['E', 'Events and exhibitions', 'Launches, galas and trade shows, with stands, sponsors and suppliers managed in one plan.'],
];

const capabilities = [
  ['Strategy and project management', 'Timelines, committees, budgets, risk planning and suppliers, from first brief to final report.'],
  ['Programme, speakers and abstracts', 'Calls for papers, scientific committee support, keynote liaison and session scheduling.'],
  ['Registration and delegate care', 'Online registration, payment tracking, badges, on-site desks and delegate communication.'],
  ['Sponsors and exhibition', 'Partner prospectuses, floorplans, stand specifications and exhibitor onboarding.'],
  ['Venues, hotels and social events', 'Venue sourcing, room blocks, airport transfers, receptions and gala dinners.'],
  ['Production and hybrid delivery', 'Staging, sound and screens, interpretation, and live streaming for people joining online.'],
];

const formats = [
  ['In-person congress', 'Venue, registration, production and hospitality across Zimbabwe and SADC', '12–18 months'],
  ['Virtual conference', 'Branded online platform, streaming and delegate engagement', '6–12 months'],
  ['Hybrid conference', 'One programme for people in the room and people online', '6–12 months'],
  ['Registration only', 'Portal, payments, badging and check-in for an event you run yourself', '3–12 months'],
];

const phases = [
  ['Feasibility and brief', 'We agree objectives, host city, delegate profile, budget and governance before anyone signs a venue contract.'],
  ['Design and programme', 'Venue, partners, speakers and delegate communication go onto one shared schedule.'],
  ['Registration and production', 'Registration opens, exhibitors and technical run-sheets are coordinated, and the on-site team is planned.'],
  ['Delivery and close-out', 'We run the event on the ground, then reconcile the finances and report back.'],
];

const modules = [
  'Full service',
  'Registration and delegate care',
  'Programme and speakers',
  'Sponsors and exhibition',
  'Venue and logistics',
  'AV and hybrid production',
];

export function PcoPage() {
  const [selected, setSelected] = useState<string[]>(['Full service']);
  const toggle = (name: string) =>
    setSelected((current) => (current.includes(name) ? current.filter((item) => item !== name) : [...current, name]));

  function compose(data: FormData) {
    const field = (name: string) => String(data.get(name) ?? '').trim();
    return [
      `Organisation: ${field('organisation')}`,
      `Contact: ${field('contactName')}`,
      `Format: ${field('eventType')}`,
      `Delegates: ${field('delegates')}`,
      `Host city or region: ${field('hostCity')}`,
      `Dates: ${field('timeframe') || 'Flexible'}`,
      `Help needed: ${selected.join(', ') || 'To be discussed'}`,
      '',
      field('notes'),
    ].join('\n').trim();
  }

  return (
    <SiteFrame theme="pco">
      <Hero logo={withBase('/marks/pco.webp')}
        title="PCO"
        art="photo-podium-speaker"
        alt="A man in a dark suit and tie standing at a podium"
      >
        <p>
          Your professional conference organiser for meetings, incentives, conferences and events (MICE). Careful planning behind the scenes, calm on the day.
        </p>
        <div className="actions">
          <a className="button" href="#brief">Send us your brief</a>
          <a className="text-link" href="#scope">What we handle</a>
        </div>
      </Hero>

      <Band>
        <h2>What is MICE?</h2>
        <div className="mice">
          {mice.map(([letter, name, text]) => (
            <div key={name}>
              <span className="mice-letter" aria-hidden="true">{letter}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="accent">
        <div className="split experience">
          <p className="big-number">30+ years</p>
          <div className="prose lead">
            <h2>Experience you can lean on</h2>
            <p>
              Our team brings over 30 years’ experience in tourism and hospitality management across Zimbabwe and the United Kingdom. We work with associations, institutions and companies, and look after every part of the event, including flights and ground transport.
            </p>
            <p>Planning an event between 2027 and 2030? Send us your brief and we will help you take the first step.</p>
            <p><a className="button" href="#brief">Send us your brief</a></p>
          </div>
        </div>
      </Band>

      <Band id="scope">
        <div className="split">
          <div>
            <h2>Hand over the whole event, or just the hard parts</h2>
            <p className="muted">
              Attending rather than organising? No public registrations are open at the moment. <a href={emailLink('Delegate enquiry')}>Ask us a question</a>.
            </p>
          </div>
          <dl className="rows">
            {capabilities.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </Band>

      <Band tone="sand">
        <h2>When to start planning</h2>
        <table className="table">
          <thead>
            <tr><th scope="col">Format</th><th scope="col">What is covered</th><th scope="col">Typical lead time</th></tr>
          </thead>
          <tbody>
            {formats.map(([format, covered, lead]) => (
              <tr key={format}><th scope="row">{format}</th><td>{covered}</td><td>{lead}</td></tr>
            ))}
          </tbody>
        </table>
      </Band>

      <Band>
        <div className="split split-art">
          <Art
            name="photo-business-delegates"
            alt="Delegates in business dress applauding at a conference table"
            sizes="(max-width: 780px) 100vw, 560px"
          />
          <div>
            <h2>How a conference comes together</h2>
            <ol className="phases">
              {phases.map(([title, text]) => (
                <li key={title}><strong>{title}</strong><span>{text}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </Band>

      <Band tone="sand" id="brief">
        <div className="split">
          <div className="prose">
            <h2>Outline your conference</h2>
            <p>It takes about two minutes. Rough answers are fine; we will work out the detail together.</p>
          </div>
          <MessageForm subject="Conference brief" compose={compose}>
            <div className="form-row">
              <label>Organisation<input name="organisation" autoComplete="organization" required /></label>
              <label>Your name<input name="contactName" autoComplete="name" required /></label>
            </div>
            <div className="form-row">
              <label>
                Event format
                <select name="eventType">
                  <option>Association congress</option>
                  <option>Corporate or industry summit</option>
                  <option>Policy or ministerial forum</option>
                  <option>Conference and exhibition</option>
                  <option>Symposium or workshop</option>
                </select>
              </label>
              <label>
                Estimated delegates
                <select name="delegates" defaultValue="150–400">
                  <option>Under 150</option>
                  <option>150–400</option>
                  <option>400–1,000</option>
                  <option>More than 1,000</option>
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>Host city or region<input name="hostCity" placeholder="Harare or Victoria Falls…" required /></label>
              <label>Dates<input name="timeframe" placeholder="Q3 2027, or flexible…" /></label>
            </div>
            <fieldset>
              <legend>What do you need help with?</legend>
              <div className="checks">
                {modules.map((name) => (
                  <label key={name} className="check">
                    <input type="checkbox" checked={selected.includes(name)} onChange={() => toggle(name)} />
                    {name}
                  </label>
                ))}
              </div>
            </fieldset>
            <label>Anything else?<textarea name="notes" rows={3} /></label>
          </MessageForm>
        </div>
      </Band>
    </SiteFrame>
  );
}
