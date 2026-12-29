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
    name: 'Events & Conferences',
    path: withBase('/events'),
    summary: 'Conference organising for associations, institutions and companies.',
    status: 'Taking briefs for 2027',
    cover: 'photo-podium-speaker',
    logo: withBase('/marks/pco.webp'),
  },
  {
    name: 'Nomoa',
    path: withBase('/nomoa'),
    summary: 'Safaris, river journeys and community-led travel across Africa.',
    status: 'Trips running now',
    cover: 'photo-desert-suite',
    logo: withBase('/marks/nomoa.webp'),
  },
  {
    name: 'AI Solutions',
    path: withBase('/ai'),
    summary: 'AI, coding and robotics training for schools, teams and individuals.',
    status: 'Coming soon',
    cover: 'ai-workshop',
    // Stand-in until the AI Solutions emblem is chosen.
    logo: withBase('/marks/ai-draft.svg'),
  },
];
