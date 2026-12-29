import { withBase } from './paths';

export type Venture = {
  name: string;
  path: string;
  label: string;
  summary: string;
  status: string;
  accent: string;
  cover: string;
};

export const ventures: Venture[] = [
  {
    name: 'Events & Conferences',
    path: withBase('/events'),
    label: 'Conference management',
    summary: 'Building the PCO conference management offer.',
    status: 'PCO offer in build',
    accent: '#5F7D95',
    cover: withBase('/assets/pco-artwork/01-main-stage.webp'),
  },
  {
    name: 'Nomoa',
    path: withBase('/nomoa'),
    label: 'Tourism & travel ESG',
    summary: 'Operating work is moving under the Nomoa name. The ESG practice is next.',
    status: 'Operating work underway',
    accent: '#9A7B2D',
    cover: withBase('/assets/nomoa-artwork/01-elephants-watering-hole.webp'),
  },
  {
    name: 'AI Solutions',
    path: withBase('/ai'),
    label: 'Practical AI for organisations',
    summary: 'In development, coming soon.',
    status: 'Coming soon',
    accent: '#3F7039',
    cover: withBase('/assets/ai-artwork/02-robotics-final.jpg'),
  },
];
