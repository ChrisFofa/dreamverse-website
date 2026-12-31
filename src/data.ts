import type { ArtName } from './ui';
import { withBase } from './paths';

export type Venture = {
  name: string;
  path: string;
  summary: string;
  status: string;
  cover: ArtName;
  logo: string;
};

export const ventures: Venture[] = [
  {
    name: 'PCO',
    path: withBase('/events'),
    summary: 'Meetings, incentives, conferences and events, planned and run from start to finish.',
    status: 'Now taking briefs for 2027 to 2030',
    cover: 'photo-podium-speaker',
    logo: withBase('/marks/pco.webp'),
  },
  {
    name: 'Nomoa',
    path: withBase('/nomoa'),
    summary: 'ESG travel in Southern Africa and beyond: safaris and community-led journeys that respect people and places.',
    status: 'Trips running now',
    cover: 'photo-desert-suite',
    logo: withBase('/marks/nomoa.webp'),
  },
  {
    name: 'AI Solutions',
    path: withBase('/ai'),
    summary: 'Practical AI, coding and robotics training for schools, teams and individuals.',
    status: 'Launching soon',
    cover: 'photo-ai-robot',
    // Stand-in until the AI Solutions emblem is chosen.
    logo: withBase('/marks/ai-draft.svg'),
  },
];
