import { whatsappLink } from './contact';
import { SiteFrame } from './SiteFrame';
import { products } from './kit';
import { withBase } from './paths';
import { Art, Band, Hero, Reveal, type ArtName } from './ui';

const shelf = ['microbit', 'robot-car', 'raspberry-pi-5', '3d-printer'];

const audiences: { name: string; path: string; art: ArtName; photo: ArtName; alt: string; text: string }[] = [
  {
    name: 'Schools',
    path: '/ai/schools',
    art: 'ai-robotics',
    photo: 'photo-coding-tablet',
    alt: 'Illustration of pupils watching two robots follow a glowing green track',
    text: 'AI literacy, coding clubs and robotics for primary and secondary pupils, planned with teachers so it fits the curriculum.',
  },
  {
    name: 'Teams at work',
    path: '/ai/teams',
    art: 'ai-presenter',
    photo: 'photo-team-meeting',
    alt: 'Illustration of a man in a suit pointing to an AI diagram on a large screen',
    text: 'Hands-on sessions with everyday AI tools: writing good prompts, checking the answers, and knowing what not to share.',
  },
  {
    name: 'Individuals',
    path: '/ai/individuals',
    art: 'ai-learner',
    photo: 'photo-learner-smile',
    alt: 'Illustration of an older learner working on a laptop in the evening',
    text: 'For anyone curious, changing career or catching up. Start from where you are, at your own pace.',
  },
];

export function AiPage() {
  return (
    <SiteFrame theme="ai">
      <Hero logo={withBase('/marks/ai-draft.svg')}
        title="AI Solutions"
        art="photo-ai-meeting"
        alt="A man in a shirt and tie explaining printed charts to a colleague in a suit, with a laptop on the table"
      >
        <p>
          Practical AI, coding and robotics training for schools, teams and individuals. As the innovation arm of Dreamverse, we help people build skills they can use now and in the years ahead.
        </p>
        <p className="status">Launching soon</p>
        <div className="actions">
          <a className="button" href={whatsappLink('Hello Dreamverse, I am interested in AI training for ')}>Register your interest</a>
        </div>
      </Hero>

      <Band>
        <h2>Who it is for</h2>
        <div className="audiences">
          {audiences.map((audience) => (
            <a key={audience.name} className="reveal-link" href={withBase(audience.path)}>
              <Reveal art={<Art name={audience.art} alt={audience.alt} sizes="(max-width: 780px) 100vw, 380px" />}>
                <Art name={audience.photo} alt="" sizes="(max-width: 780px) 100vw, 380px" />
              </Reveal>
              <h3>{audience.name}</h3>
              <p>{audience.text}</p>
              <span className="more">What to expect</span>
            </a>
          ))}
        </div>
      </Band>

      <Band tone="sand">
        <div className="split split-art">
          <a className="reveal-link" href={withBase('/ai/kit')} aria-label="Browse the kit catalogue">
            <Reveal
              art={
                <Art
                  name="ai-bench"
                  alt="Illustration of a workbench with a 3D printer, a robotic arm and glowing circuit boards"
                  sizes="(max-width: 780px) 100vw, 560px"
                />
              }
            >
              <span className="shelf">
                {products.filter((product) => shelf.includes(product.slug)).map((product) => (
                  <span key={product.slug} className="shelf-item">
                    <Art name={product.photo} alt="" sizes="260px" />
                    <span>{product.name}</span>
                  </span>
                ))}
              </span>
            </Reveal>
          </a>
          <div className="prose lead">
            <h2>Kit for the classroom</h2>
            <p>
              Training goes further when learners can build something. We are setting up supply of BBC micro:bit, ESP32 and Raspberry Pi boards, sensors, robotics kits and 3D printers for schools and clubs.
            </p>
            <p><a className="button" href={withBase('/ai/kit')}>Browse the kit</a></p>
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
