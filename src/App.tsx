import { Suspense, lazy, useEffect, useState } from 'react';
import { ventures } from './data';
import { groupEmail, phones, whatsappLink } from './contact';
import { currentRoute, withBase } from './paths';
import { Art, Band, Hero } from './ui';
import { MessageForm } from './MessageForm';
import { SiteFrame } from './SiteFrame';
import { PcoPage } from './PcoPage';
import { NomoaPage } from './NomoaPage';
import { AiPage } from './AiPage';
import { TrainingPage, trainings } from './TrainingPage';
import { KitPage, ProductPage } from './KitPage';
import { products } from './kit';
import { PrivacyPage } from './PrivacyPage';

// The design studio is heavy and internal, so visitors never download it.
const WebdevPage = lazy(() => import('./WebdevPage').then((module) => ({ default: module.WebdevPage })));

/** Accordion: the panel you point at or tab to opens up. On a phone all three are open. */
function VenturePanels() {
  const [active, setActive] = useState(0);
  return (
    <div className="panels">
      {ventures.map((venture, i) => (
        <a
          key={venture.path}
          href={venture.path}
          className={`panel ${i === active ? 'is-open' : ''}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          <Art name={venture.cover} alt="" sizes="(max-width: 780px) 100vw, 700px" />
          <span className="panel-text">
            <strong><span className="panel-logo"><img src={venture.logo} alt="" width="44" height="44" /></span>{venture.name}</strong>
            <span className="panel-more">{venture.summary}</span>
            <span className="panel-more panel-status">{venture.status}</span>
            <span className="panel-more panel-link">Visit {venture.name}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function Home() {
  return (
    <SiteFrame>
      <Hero
        title={<>Possibilities, <em>connected.</em></>}
        art="photo-city-dusk"
        alt="City office towers lit up at dusk, with light trails from passing cars"
      >
        <p>
          Dreamverse is a Harare-based holding company, registered in Zimbabwe. We build specialist teams in business events, ESG travel and AI training. Tell us your goals and we will connect you with the right people to reach them.
        </p>
        <div className="actions">
          <a className="button" href={withBase('/contact')}>Start a conversation</a>
          <a className="text-link" href="#ventures">See our ventures</a>
        </div>
      </Hero>

      <Band id="ventures">
        <div className="intro">
          <h2>Our ventures</h2>
          <p>Each venture has its own team, focus and identity. Dreamverse is what connects them.</p>
        </div>
        <VenturePanels />
      </Band>

      <Band tone="sand">
        <div className="split experience">
          <p className="big-number">30+ years</p>
          <div className="prose lead">
            <h2>Experience you can lean on</h2>
            <p>
              Our events team brings over 30 years’ experience in tourism and hospitality management across Zimbabwe and the United Kingdom.
            </p>
            <p>A conference often needs travel. A school trip can need a robotics workshop. Bring us the whole job and keep one point of contact until it is done.</p>
            <p><a href={withBase('/events')}>See how we run events</a></p>
          </div>
        </div>
      </Band>

      <Band>
        <div className="split split-art">
          <Art
            name="photo-partners"
            alt="A man and a woman in business dress talking over a laptop"
            sizes="(max-width: 780px) 100vw, 560px"
          />
          <div className="prose lead">
            <h2>People make the calls</h2>
            <p>
              We use AI for the slow work: research, first drafts and scheduling. Decisions about your trip, your event or your training are made by a person who will answer for them.
            </p>
          </div>
        </div>
      </Band>

      <Band tone="ink">
        <div className="closing">
          <h2>Tell us what you are planning</h2>
          <div className="actions">
            <a className="button" href={whatsappLink('Hello Dreamverse, I would like to talk about ')}>Message us on WhatsApp</a>
            <a className="text-link" href={withBase('/contact')}>Other ways to reach us</a>
          </div>
        </div>
      </Band>
    </SiteFrame>
  );
}

function Divisions() {
  return (
    <SiteFrame>
      <Hero
        title="Our ventures"
        art="photo-office-talk"
        alt="A man and a woman in business dress talking in a glass-walled office"
        size="short"
      >
        <p>Each venture has its own team, its own work and its own look. Dreamverse is what connects them.</p>
      </Hero>
      <Band>
        <ul className="venture-list">
          {ventures.map((venture) => (
            <li key={venture.path}>
              <a href={venture.path}>
                <Art name={venture.cover} alt="" sizes="(max-width: 780px) 100vw, 380px" />
                <span className="venture-list-text">
                  <strong><img className="venture-logo" src={venture.logo} alt="" width="64" height="64" />{venture.name}</strong>
                  <span>{venture.summary}</span>
                  <span className="status">{venture.status}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="small">More ventures will be added here as they are ready.</p>
      </Band>
    </SiteFrame>
  );
}

function Contact() {
  return (
    <SiteFrame>
      <Hero
        title="Talk to us"
        art="photo-office-phone"
        alt="A smiling woman holding her phone in a bright, modern office"
        size="short"
      >
        <p>WhatsApp is quickest. If you would rather write, use the form or send an email.</p>
      </Hero>
      <Band>
        <div className="split">
          <div>
            <h2>Reach us directly</h2>
            <dl className="contact-list">
              <div>
                <dt>Tel / WhatsApp</dt>
                {phones.map((phone) => (
                  <dd key={phone.digits}>
                    <a href={`tel:+${phone.digits}`}>{phone.label}</a>
                    <a className="contact-chat" href={whatsappLink(undefined, phone.digits)} aria-label={`WhatsApp ${phone.label}`}>WhatsApp</a>
                  </dd>
                ))}
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${groupEmail}`}>{groupEmail}</a></dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Harare, Zimbabwe</dd>
              </div>
            </dl>
          </div>
          <MessageForm
            subject="Enquiry from the Dreamverse website"
            compose={(data) => `Name: ${data.get('name')}\nAbout: ${data.get('about')}\n\n${data.get('message')}`}
          >
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>
              What is it about?
              <select name="about">
                <option>Travel with Nomoa</option>
                <option>An event or conference</option>
                <option>AI or robotics training</option>
                <option>Something else</option>
              </select>
            </label>
            <label>Message<textarea name="message" rows={5} required /></label>
          </MessageForm>
        </div>
      </Band>
    </SiteFrame>
  );
}

function Brand() {
  return (
    <SiteFrame>
      <Band>
        <h1>Brand review</h1>
        <p className="lead">The brand kits live in the <a href={withBase('/webdev')}>Webdev studio</a>.</p>
      </Band>
    </SiteFrame>
  );
}

function NotFound() {
  return (
    <SiteFrame>
      <Band>
        <h1>Page not found</h1>
        <p className="lead">That address does not exist. It may have moved.</p>
        <a className="button" href={withBase('/')}>Go to the home page</a>
      </Band>
    </SiteFrame>
  );
}

function Redirect({ to }: { to: string }) {
  useEffect(() => { window.location.replace(to); }, [to]);
  return <p className="wrap band">This page has moved. <a href={to}>Continue</a>.</p>;
}

export default function App() {
  const route = currentRoute();
  const training = trainings.find((item) => route === `/ai/${item.slug}`);
  if (training) return <TrainingPage training={training} />;
  const product = products.find((item) => route === `/ai/kit/${item.slug}`);
  if (product) return <ProductPage product={product} />;

  switch (route) {
    case '/ai/kit': return <KitPage />;
    case '/': return <Home />;
    case '/divisions': return <Divisions />;
    case '/events': return <PcoPage />;
    case '/nomoa': return <NomoaPage />;
    case '/ai': return <AiPage />;
    case '/contact': return <Contact />;
    case '/privacy': return <PrivacyPage />;
    case '/brand': return <Brand />;
    case '/webdev': return <Suspense fallback={null}><WebdevPage /></Suspense>;
    case '/pco': return <Redirect to={withBase('/events')} />;
    case '/namoa':
    case '/namoaaafrica': return <Redirect to={withBase('/nomoa')} />;
    default: return <NotFound />;
  }
}
