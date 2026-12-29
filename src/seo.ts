// One place for page titles, descriptions and link previews.
// vite.config.ts turns each entry into its own HTML file at build time.
export const SITE_URL = 'https://chrisfofa.github.io/dreamverse-website';

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  image: 'home' | 'events' | 'nomoa' | 'ai';
  imageAlt: string;
  /** Keep out of search engines and the sitemap. */
  hidden?: boolean;
  /** Old address that forwards to another page. */
  redirect?: string;
};

const landscape = 'Illustration of an acacia tree on a ridge with a terracotta sun behind the hills';

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Dreamverse Group | Travel, events and AI training from Harare',
    description:
      'Dreamverse is a holding company in Harare, Zimbabwe, building teams in African travel, conference management and practical AI training.',
    image: 'home',
    imageAlt: landscape,
  },
  {
    path: '/divisions',
    title: 'Our ventures | Dreamverse Group',
    description: 'The ventures behind Dreamverse: Nomoa for travel, Events & Conferences, and AI Solutions.',
    image: 'home',
    imageAlt: landscape,
  },
  {
    path: '/events',
    title: 'Conference management in Zimbabwe | Dreamverse Events',
    description:
      'Professional conference organising from Harare: programme, registration, venues, sponsors and production for associations and institutions.',
    image: 'events',
    imageAlt: 'Illustration of a speaker addressing a full conference hall',
  },
  {
    path: '/nomoa',
    title: 'Nomoa | Responsible travel across Africa',
    description:
      'Safaris, river journeys and community-led travel in Zimbabwe, Botswana, Namibia, Zambia and beyond, planned from Harare.',
    image: 'nomoa',
    imageAlt: 'Illustration of an elephant family at a watering hole under a golden sun',
  },
  {
    path: '/ai',
    title: 'AI and robotics training | Dreamverse AI Solutions',
    description:
      'Practical AI, coding and robotics training for schools, teams and individuals in Zimbabwe. No age is too old to start.',
    image: 'ai',
    imageAlt: 'Illustration of a teacher and three pupils working with a small robot',
  },
  {
    path: '/contact',
    title: 'Contact | Dreamverse Group',
    description: 'Call, WhatsApp or email Dreamverse in Harare, Zimbabwe.',
    image: 'home',
    imageAlt: landscape,
  },
  {
    path: '/privacy',
    title: 'Privacy | Dreamverse Group',
    description: 'What this website does and does not collect, and how messages you send us are handled.',
    image: 'home',
    imageAlt: landscape,
  },
  {
    path: '/webdev',
    title: 'Webdev studio | Dreamverse Group',
    description: 'Internal design studies and brand kits.',
    image: 'home',
    imageAlt: landscape,
    hidden: true,
  },
  {
    path: '/brand',
    title: 'Brand review | Dreamverse Group',
    description: 'Internal brand review page.',
    image: 'home',
    imageAlt: landscape,
    hidden: true,
  },
  ...['/pco', '/namoa', '/namoaaafrica'].map((path): PageMeta => ({
    path,
    title: 'This page has moved | Dreamverse Group',
    description: 'This page has moved.',
    image: 'home',
    imageAlt: landscape,
    hidden: true,
    redirect: path === '/pco' ? '/events' : '/nomoa',
  })),
];

export const notFound: PageMeta = {
  path: '/404',
  title: 'Page not found | Dreamverse Group',
  description: 'That page does not exist.',
  image: 'home',
  imageAlt: landscape,
  hidden: true,
};
