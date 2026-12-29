import { whatsappLink } from './contact';
import { withBase } from './paths';
import { SiteFrame } from './SiteFrame';
import { Art, Band, type ArtName } from './ui';

type Picture = { name: ArtName; alt: string };

export type Training = {
  slug: string;
  title: string;
  intro: string;
  hero: Picture;
  art: ArtName;
  topicsTitle: string;
  topics: [string, string][];
  photos: [Picture, Picture];
  steps: [string, string][];
  ask: string;
  message: string;
};

// Drafted as what sessions could cover. Replace with confirmed lengths, ages and prices.
export const trainings: Training[] = [
  {
    slug: 'schools',
    title: 'Schools',
    intro: 'AI, coding and robotics that pupils do with their hands, planned with the teachers who know them.',
    hero: { name: 'photo-computer-lab', alt: 'A bright modern computer classroom with rows of screens and a projector' },
    art: 'tint-coding-tablet',
    topicsTitle: 'What pupils could learn',
    topics: [
      ['AI literacy', 'What AI is, where it goes wrong, and how to use it honestly for schoolwork.'],
      ['Coding', 'From drag-and-drop blocks to Python, by making games, stories and useful tools.'],
      ['Robotics', 'Build a robot, give it sensors, and teach it to find its own way.'],
      ['Design and 3D printing', 'Draw a part on screen, print it, test it and improve it.'],
      ['Teacher sessions', 'Time for staff to try the tools first and plan how they fit the timetable.'],
    ],
    photos: [
      { name: 'photo-robot-car', alt: 'A robot car with a micro:bit controller and distance sensor' },
      { name: 'photo-robot-blocks', alt: 'A child building a robot from colourful snap-together blocks' },
    ],
    steps: [
      ['We talk first', 'You tell us about your pupils, your equipment and what you want them to get out of it.'],
      ['We plan it together', 'Topics, group size and timing are agreed with your teachers.'],
      ['Pupils build', 'Most of the session is making and testing, not listening.'],
      ['They show their work', 'Pupils finish with something to demonstrate, and teachers keep the materials.'],
    ],
    ask: 'Plan something for your school',
    message: 'Hello Dreamverse, I would like to talk about AI and robotics for our school.',
  },
  {
    slug: 'teams',
    title: 'Teams at work',
    intro: 'Practical AI skills for the work your team already does. No coding needed.',
    hero: { name: 'photo-team-boardroom', alt: 'A presenter leading a session for a full table of colleagues in a modern boardroom' },
    art: 'tint-team-meeting',
    topicsTitle: 'What your team could learn',
    topics: [
      ['Clear prompts', 'How to ask for what you need and improve the answer in a few steps.'],
      ['Everyday tasks', 'Emails, reports, meeting notes, spreadsheets and presentations.'],
      ['Checking the answer', 'Spotting mistakes and made-up facts before they reach a customer.'],
      ['Keeping information safe', 'What should never be pasted into an AI tool, and why.'],
      ['Simple automation', 'Handing over the repetitive steps while a person stays in charge.'],
    ],
    photos: [
      { name: 'photo-team-laptops', alt: 'Colleagues with laptops talking around a meeting table' },
      { name: 'photo-team-screen', alt: 'A small team working at a whiteboard and screen in a bright meeting room' },
    ],
    steps: [
      ['We look at your work', 'You show us the tasks that take too long.'],
      ['We build the session around them', 'Examples come from your kind of work, not a generic slide deck.'],
      ['Everyone tries it', 'People work on their own laptops, with help in the room.'],
      ['You keep the results', 'Your team leaves with prompts and simple rules they can use the next day.'],
    ],
    ask: 'Plan a session for your team',
    message: 'Hello Dreamverse, I would like to talk about AI training for our team.',
  },
  {
    slug: 'individuals',
    title: 'Individuals',
    intro: 'For the curious, the career changer and the person who thinks they left it too late. You did not.',
    hero: { name: 'photo-learner-desk', alt: 'A woman taking notes beside her laptop at a tidy desk' },
    art: 'tint-robot-car',
    topicsTitle: 'What you could learn',
    topics: [
      ['Getting started', 'Set up the main AI tools and find out what each is good for.'],
      ['AI for daily life', 'Planning, writing, studying and looking things up with care.'],
      ['AI for your career', 'A better CV, interview practice and new skills for the job you want.'],
      ['First steps in code', 'Build a small website or tool, with AI helping you along.'],
      ['Making things', 'Try a micro:bit or Raspberry Pi project at home.'],
    ],
    photos: [
      { name: 'photo-learner-headphones', alt: 'A woman wearing headphones and learning on her laptop at home' },
      { name: 'photo-learner-cafe', alt: 'A man working on a laptop at a long wooden table by a window' },
    ],
    steps: [
      ['Tell us where you are', 'Complete beginner is a fine answer.'],
      ['Pick one goal', 'Something you want to be able to do, not a list of tools.'],
      ['Learn by doing it', 'You work on your own project, at your own pace.'],
      ['Keep going', 'You leave knowing what to try next.'],
    ],
    ask: 'Tell us what you want to learn',
    message: 'Hello Dreamverse, I would like to learn about AI. I am ',
  },
];

export function TrainingPage({ training }: { training: Training }) {
  return (
    <SiteFrame theme="ai">
      <section className="hero">
        <div className="wrap hero-copy">
          <div>
            <a className="crumb" href={withBase('/ai')}>AI Solutions</a>
            <h1>{training.title}</h1>
          </div>
          <div className="hero-side">
            <p>{training.intro}</p>
            <div className="actions"><a className="button" href={whatsappLink(training.message)}>Ask us about it</a></div>
          </div>
        </div>
        <Art name={training.hero.name} alt={training.hero.alt} sizes="100vw" priority className={`horizon horizon-${training.hero.name}`} />
      </section>

      <Band>
        <div className="split">
          <div>
            <h2>{training.topicsTitle}</h2>
            <Art name={training.art} alt="" sizes="180px" className="art-touch" />
          </div>
          <dl className="rows">
            {training.topics.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </Band>

      <Band tone="accent">
        <div className="photo-pair">
          {training.photos.map((photo) => (
            <Art key={photo.name} name={photo.name} alt={photo.alt} sizes="(max-width: 560px) 100vw, 680px" />
          ))}
        </div>
        <p className="small">Example photos from Unsplash. Our own will follow once sessions begin.</p>
      </Band>

      <Band>
        <div className="split">
          <h2>What to expect</h2>
          <ol className="phases">
            {training.steps.map(([title, text]) => (
              <li key={title}><strong>{title}</strong><span>{text}</span></li>
            ))}
          </ol>
        </div>
      </Band>

      <Band tone="ink">
        <div className="closing">
          <div className="prose">
            <h2>{training.ask}</h2>
            <p>We have not launched yet, so early conversations will shape what we offer.</p>
          </div>
          <div className="actions">
            <a className="button" href={whatsappLink(training.message)}>Message us on WhatsApp</a>
            <a className="text-link" href={withBase('/ai/kit')}>Browse the kit</a>
          </div>
        </div>
      </Band>
    </SiteFrame>
  );
}
