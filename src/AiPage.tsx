import { whatsappLink } from './contact';
import { SiteFrame } from './SiteFrame';
import { Art, Band, Hero, type ArtName } from './ui';

const audiences: { name: string; art: ArtName; alt: string; text: string }[] = [
  {
    name: 'Schools',
    art: 'ai-robotics',
    alt: 'Illustration of pupils watching two robots follow a glowing green track',
    text: 'AI literacy, coding clubs and robotics for primary and secondary pupils, planned with teachers so it fits the curriculum.',
  },
  {
    name: 'Teams at work',
    art: 'ai-workshop',
    alt: 'Illustration of a facilitator leading an AI workshop for a team around a table',
    text: 'Hands-on sessions with everyday AI tools: writing good prompts, checking the answers, and knowing what not to share.',
  },
  {
    name: 'Individuals',
    art: 'ai-learner',
    alt: 'Illustration of an older learner working on a laptop in the evening',
    text: 'For anyone curious, changing career or catching up. Start from where you are, at your own pace.',
  },
];

export function AiPage() {
  return (
    <SiteFrame theme="ai">
      <Hero
        title="AI Solutions"
        art="ai-classroom"
        alt="Illustration of a teacher guiding three pupils as they work with a small robot and a laptop"
      >
        <p>
          AI, coding and robotics training for schools, teams and individuals in Zimbabwe. No age is too old to start.
        </p>
        <div className="actions">
          <a className="button" href={whatsappLink('Hello Dreamverse, I am interested in AI training for ')}>Register your interest</a>
        </div>
      </Hero>

      <Band>
        <h2>Who it is for</h2>
        <div className="audiences">
          {audiences.map((audience) => (
            <article key={audience.name}>
              <Art name={audience.art} alt={audience.alt} sizes="(max-width: 780px) 100vw, 380px" />
              <h3>{audience.name}</h3>
              <p>{audience.text}</p>
            </article>
          ))}
        </div>
      </Band>

      <Band tone="sand">
        <div className="split split-art">
          <Art
            name="ai-bench"
            alt="Illustration of a workbench with a 3D printer, a robotic arm and glowing circuit boards"
            sizes="(max-width: 780px) 100vw, 560px"
          />
          <div className="prose lead">
            <h2>Kit for the classroom</h2>
            <p>
              Training goes further when learners can build something. We are setting up supply of BBC micro:bit, ESP32 and Raspberry Pi boards, sensors, robotics kits and 3D printers for schools and clubs.
            </p>
          </div>
        </div>
      </Band>

      <Band tone="ink">
        <div className="closing">
          <div className="prose">
            <h2>We are still building this</h2>
            <p>AI Solutions has not launched yet. If your school or company wants to help shape the first courses, we would like to hear from you.</p>
          </div>
          <div className="actions">
            <a className="button" href={whatsappLink('Hello Dreamverse, we would like to help shape the first AI courses.')}>Message us on WhatsApp</a>
          </div>
        </div>
      </Band>
    </SiteFrame>
  );
}
