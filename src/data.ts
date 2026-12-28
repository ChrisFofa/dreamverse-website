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
    path: '/events',
    label: 'Conference management',
    summary: 'Building the PCO conference management offer.',
    status: 'PCO offer in build',
    accent: '#5F7D95',
    cover: '/assets/pco-artwork/01-main-stage.webp',
  },
  {
    name: 'Nomoa',
    path: '/nomoa',
    label: 'Tourism & travel ESG',
    summary: 'Operating work is moving under the Nomoa name. The ESG practice is next.',
    status: 'Operating work underway',
    accent: '#9A7B2D',
    cover: '/assets/nomoa-artwork/01-elephants-watering-hole.webp',
  },
  {
    name: 'AI Solutions',
    path: '/ai',
    label: 'Practical AI for organisations',
    summary: 'In development, coming soon.',
    status: 'Coming soon',
    accent: '#1E4D8C',
    cover: '/assets/dreamverse-opt1-3.webp',
  },
];
