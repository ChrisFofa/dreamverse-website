import { SiteFrame } from './SiteFrame';
import { withBase } from './paths';

function Kicker({ children }: { children: string }) {
  return <p className="kicker"><span aria-hidden="true" />{children}</p>;
}

function Artwork({ file, alt, className = 'square', caption }: { file: string; alt: string; className?: string; caption?: string }) {
  return (
    <figure className={`art-slot ${className}`}>
      <img src={withBase(`/assets/ai-artwork/${file}`)} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

const trainingPillars = [
  {
    tag: 'Schools',
    title: 'AI & coding for learners',
    summary: 'Age-appropriate AI literacy, coding clubs and robotics for primary and secondary schools, aligned with teachers and curricula.',
  },
  {
    tag: 'Corporates',
    title: 'Workplace AI skills',
    summary: 'Practical, hands-on training for teams: everyday AI tools, prompt practice, and safe, sensible use at work.',
  },
  {
    tag: 'Individuals',
    title: 'Personal AI advancement',
    summary: 'For anyone who wants to advance and learn more about AI skills. No age is too old to start.',
  },
];

const hardwareItems = [
  'BBC micro:bit',
  'ESP32 boards',
  'Raspberry Pi & Pico',
  '3D printers & filament',
  'Sensors & electronics kits',
  'Robotics starter kits',
];

export function AiPage() {
  return (
    <SiteFrame pageLabel="AI Solutions" theme="ai">
      <section className="page-intro">
        <Kicker>AI training &amp; solutions · Zimbabwe</Kicker>
        <h1>AI Solutions</h1>
        <p>
          AI training and solutions for schools, corporate companies and individuals who want to advance and learn more about AI skills. Don&apos;t get left behind in the AI race; no age is too old to start.
        </p>
        <Artwork
          file="01-schools-coding-club.jpg"
          alt="Illustration of a teacher leaning in to guide three pupils working with a small robot and a laptop"
          className="banner"
        />
      </section>

      <section className="page-section">
        <div className="section-heading"><Kicker>Training</Kicker><h2>Three audiences, one goal.</h2></div>
        <div className="ai-pillars">
          {trainingPillars.map((pillar) => (
            <article className="ai-pillar" key={pillar.tag}>
              <span className="pillar-tag">{pillar.tag}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section reveal-up tbd-section">
        <span className="tbd-tag">Owner content coming</span>
        <div className="section-heading"><Kicker>Solutions</Kicker><h2>Practical AI solutions.</h2></div>
        <div className="tbd-placeholder">
          AI solutions offering to be written by the owner: products, services and outcomes for schools, corporates and individuals.
        </div>
        <p className="tbd-note">This section is framed for the owner to fill with the actual AI content and offerings.</p>
      </section>

      <section className="page-section">
        <div className="section-heading"><Kicker>STEAM hardware</Kicker><h2>Electronics &amp; robotics supply.</h2></div>
        <p className="section-intro" style={{ maxWidth: '60ch' }}>
          A provider of popular electronics and robotics hardware for schools, clubs and makers in Zimbabwe, from classroom micro:bits to full 3D printing setups.
        </p>
        <div className="hardware-chips">
          {hardwareItems.map((item) => (
            <span className="hardware-chip" key={item}>{item}</span>
          ))}
        </div>
        <Artwork
          file="05-makers-bench.jpg"
          alt="Illustration of a makers' bench with a 3D printer, a robotic arm and glowing circuit boards"
          className="feature"
        />
        <div className="tbd-section reveal-up" style={{ marginTop: '18px' }}>
          <span className="tbd-tag">Market note</span>
          <p>
            Zimbabwe already has kit retailers and training clubs such as Douglas Engineering, WeCodeZW, ZimRobotics, Qurious Mind and Mukutronics. Dreamverse AI Solutions is positioned to work with them, not against them: supplying hardware in bulk to schools and providers, training teachers and learners, and hosting interschools robotics competitions that feed into international pathways such as WRO 2028 in Johannesburg, the first World Robot Olympiad International Final on African soil.
          </p>
        </div>
      </section>

      <section className="page-section reveal-up tbd-section delay-1">
        <span className="tbd-tag">To be worked on</span>
        <div className="section-heading"><Kicker>Competitions &amp; ecosystem</Kicker><h2>Interschools robotics challenge.</h2></div>
        <p>
          Working concept: host a Dreamverse Interschools Robotics Challenge starting with 8 to 10 Harare schools and one accessible category (micro:bit line-follower or maze), using the venue model that the UN Robotics for Good Youth Challenge used at Harare Institute of Technology. Winning teams progress toward WRO 2028 in Johannesburg, the first World Robot Olympiad International Final on African soil.
        </p>
        <ul>
          <li>Existing Zimbabwe challenges to partner with, not fight: WRO nationals, FIRST Global Team Zimbabwe, Robotics for Good Youth Challenge (Westridge Primary, RoboWolves).</li>
          <li>Supply-chain note: local retailers Netro Electronics, BlitzTech Electronics and Synergy Robotics stock DFRobot, Waveshare, Arduino, ESP32 and Raspberry Pi lines; South Africa (PiShop) and Shenzhen (Made-in-China, Alibaba) are the import routes.</li>
          <li>First edition runs lean and sponsored, judged by school signups for training and hardware, not by event profit.</li>
        </ul>
        <Artwork
          file="02-robotics-final.jpg"
          alt="Illustration of pupils watching two robots follow a glowing green track at a robotics final"
          className="feature"
        />
        <p className="tbd-note">Owner to confirm: pilot school list, category, venue, judges, prize hardware, and sponsor approach.</p>
      </section>

      <section className="page-section reveal-up tbd-section delay-1">
        <span className="tbd-tag">Update later</span>
        <div className="ai-store-frame">
          <span className="store-mark" aria-hidden="true">◈</span>
          <h3>Store</h3>
          <p>Online store for STEAM kits, electronics and learning packs. Storefront to be built here when stock and pricing are confirmed.</p>
          <div className="tbd-placeholder">Store product grid placeholder</div>
        </div>
        <p className="tbd-note">Owner to confirm: stock list, pricing, and whether the store starts as a simple order form or a full checkout.</p>
      </section>

      <section className="page-section reveal-up tbd-section delay-2">
        <span className="tbd-tag">Update later</span>
        <div className="guide-download">
          <div className="guide-meta">
            <h3>Getting Started with AI &amp; STEAM</h3>
            <p>Free download: an entry guide for schools, corporates and individuals starting AI skills and robotics. File to be added by the owner.</p>
          </div>
          <a className="guide-btn" href="mailto:info@dreamverse.africa?subject=AI%20%26%20STEAM%20starter%20guide%20request">Request the guide <span aria-hidden="true">↗</span></a>
        </div>
        <p className="tbd-note">Owner to supply the PDF file; the button then links to the download instead of email.</p>
      </section>

      <section className="page-section"><Kicker>Venture artwork</Kicker><div className="media-grid">
        <Artwork
          file="03-corporate-workshop.jpg"
          alt="Illustration of a facilitator leading a practical AI workshop for a corporate team"
          caption="Corporate teams · Illustrative artwork, to be replaced with real workshop photography."
        />
        <Artwork
          file="04-evening-learner.jpg"
          alt="Illustration of an older learner working on a laptop in the evening"
          caption="Individuals · Illustrative artwork. No age is too old to start."
        />
      </div></section>
      <section className="page-section"><a className="action-link" href="mailto:info@dreamverse.africa">Write to us <span aria-hidden="true">↗</span></a></section>
    </SiteFrame>
  );
}
