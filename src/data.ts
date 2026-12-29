import type { ArtName } from './ui';
import { withBase } from './paths';

export type Venture = {
  name: string;
  path: string;
  summary: string;
  status: string;
  cover: ArtName;
};

export const ventures: Venture[] = [
  {
    name: 'Events & Conferences',
    path: withBase('/events'),
    summary: 'Conference organising for associations, institutions and companies.',
    status: 'Taking briefs for 2027',
    cover: 'events-stage',
  },
  {
    name: 'Nomoa',
    path: withBase('/nomoa'),
    summary: 'Safaris, river journeys and community-led travel across Africa.',
    status: 'Trips running now',
    cover: 'nomoa-elephants',
  },
  {
    name: 'AI Solutions',
    path: withBase('/ai'),
    summary: 'AI, coding and robotics training for schools, teams and individuals.',
    status: 'Coming soon',
    cover: 'ai-classroom',
  },
];
