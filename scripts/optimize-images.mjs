// Turns the originals in /artwork into small, responsive files in /public/img.
// Run with: npm run images            (everything)
//       or: npm run images home-horizon  (just the ones you name)
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const WIDTHS = [480, 800, 1200, 1536];
const PAPER = '#F6F2E9';

// hero: also make a 2000px version.
const images = {
  'photo-giraffes-botswana': { src: 'nomoa-photos/giraffes-botswana.jpg' },
  'photo-victoria-falls': { src: 'nomoa-photos/victoria-falls.jpg' },
  'photo-okavango-delta': { src: 'nomoa-photos/okavango-delta.jpg' },
  'photo-namib-coast': { src: 'nomoa-photos/namib-coast.jpg' },
  'photo-lioness-zambia': { src: 'nomoa-photos/lioness-zambia.jpg' },
  'photo-wild-coast': { src: 'nomoa-photos/wild-coast.jpg' },
  'photo-kilimanjaro': { src: 'nomoa-photos/kilimanjaro.jpg' },
  'photo-le-morne-mauritius': { src: 'nomoa-photos/le-morne-mauritius.jpg' },
  'photo-game-drive': { src: 'nomoa-photos/game-drive.jpg' },
  'photo-balloons': { src: 'nomoa-photos/balloons.jpg' },
  'photo-canoe': { src: 'nomoa-photos/canoe.jpg' },
  'photo-river-lodge': { src: 'nomoa-photos/river-lodge.jpg' },
  'photo-coding-tablet': { src: 'ai-photos/coding-tablet.jpg' },
  'photo-computer-lab': { src: 'ai-photos/computer-lab.jpg' },
  'photo-esp32': { src: 'ai-photos/esp32.jpg' },
  'photo-learner-desk': { src: 'ai-photos/learner-desk.jpg' },
  'photo-learner-headphones': { src: 'ai-photos/learner-headphones.jpg' },
  'photo-microbit': { src: 'ai-photos/microbit.png' },
  'photo-pi5': { src: 'ai-photos/pi5.jpg' },
  'photo-pico': { src: 'ai-photos/pico.jpg' },
  'photo-printer': { src: 'ai-photos/printer.jpg' },
  'photo-robot-blocks-kit': { src: 'ai-photos/robot-blocks-kit.jpg' },
  'photo-robot-blocks': { src: 'ai-photos/robot-blocks.jpg' },
  'photo-robot-car': { src: 'ai-photos/robot-car.jpg' },
  'photo-team-boardroom': { src: 'ai-photos/team-boardroom.jpg' },
  'photo-team-meeting': { src: 'ai-photos/team-meeting.jpg' },
  'photo-team-screen': { src: 'ai-photos/team-screen.jpg' },
  'photo-ultrasonic': { src: 'ai-photos/ultrasonic.jpg' },
  'photo-uno': { src: 'ai-photos/uno.jpg' },
  'photo-city-dusk': { src: 'site-photos/city-dusk.jpg', hero: true },
  'photo-office-lounge': { src: 'site-photos/office-lounge.jpg', hero: true },
  'photo-reception': { src: 'site-photos/reception.jpg', hero: true },
  'photo-keynote': { src: 'site-photos/keynote.jpg', hero: true },
  'photo-office-talk': { src: 'site-photos/office-talk.jpg', hero: true },
  'photo-ai-meeting': { src: 'site-photos/ai-meeting.jpg', hero: true },
  'photo-ai-robot': { src: 'site-photos/ai-robot.jpg' },
  'photo-podium-speaker': { src: 'site-photos/podium-speaker.jpg', hero: true },
  'photo-partners': { src: 'site-photos/partners.jpg' },
  'photo-team-pair': { src: 'site-photos/team-pair.jpg' },
  'photo-learner-smile': { src: 'site-photos/learner-smile.jpg' },
  'photo-developer': { src: 'site-photos/developer.jpg' },
  'photo-office-phone': { src: 'site-photos/office-phone.jpg', hero: true },
  'photo-business-delegates': { src: 'site-photos/business-delegates.jpg' },
  'photo-desert-suite': { src: 'site-photos/desert-suite.jpg', hero: true },
  'photo-colleagues': { src: 'site-photos/colleagues.jpg' },
  'photo-delegates': { src: 'site-photos/delegates.jpg' },

  // AI Solutions artwork, shown until hover.
  'ai-robotics': { src: 'ai/02-robotics-final.jpg' },
  'ai-presenter': { src: 'ai/03b-workshop-presenter.jpg' },
  'ai-learner': { src: 'ai/04-evening-learner.jpg' },
  'ai-bench': { src: 'ai/05-makers-bench.jpg' },
};

// 1200x630 link previews. JPEG, because WhatsApp and LinkedIn handle it reliably.
const previews = {
  home: 'photo-city-dusk',
  events: 'photo-podium-speaker',
  nomoa: 'photo-desert-suite',
  ai: 'photo-ai-robot',
};

async function open({ src }) {
  const file = `artwork/${src}`;
  const { width, height } = await sharp(file).metadata();
  return { image: sharp(file), width, height };
}

await mkdir('public/img', { recursive: true });
await mkdir('public/og', { recursive: true });

const only = process.argv.slice(2);
const manifest = only.length ? JSON.parse(await readFile('src/images.json', 'utf8')) : {};
for (const [name, spec] of Object.entries(images)) {
  if (only.length && !only.includes(name)) continue;
  const { image, width, height } = await open(spec);
  const widths = [...new Set((spec.hero ? [...WIDTHS, 2000] : WIDTHS).map((w) => Math.min(w, width)))];
  for (const w of widths) {
    const resized = image.clone().resize({ width: w });
    await resized.clone().avif({ quality: 48, effort: 5 }).toFile(`public/img/${name}-${w}.avif`);
    await resized.clone().webp({ quality: 68, effort: 5 }).toFile(`public/img/${name}-${w}.webp`);
  }
  manifest[name] = { width, height, widths };
}
await writeFile('src/images.json', `${JSON.stringify(manifest, null, 2)}\n`);

const emblem = 'artwork/dreamverse/hoopoe-emblem.png';
for (const [name, source] of Object.entries(previews)) {
  const { image } = await open(images[source]);
  const art = await image.resize(1200, 630, { fit: 'cover', position: 'centre' }).toBuffer();
  const mark = await sharp(emblem).resize(110).toBuffer();
  await sharp(art)
    .composite([{ input: mark, left: 48, top: 40 }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(`public/og/${name}.jpg`);
}

await sharp(emblem).resize(96).webp({ quality: 85 }).toFile('public/img/emblem.webp');
await sharp(emblem).resize(96, 96).png({ palette: true }).toFile('public/favicon-96.png');
await sharp(emblem)
  .resize(140, 140)
  .extend({ top: 20, bottom: 20, left: 20, right: 20, background: PAPER })
  .flatten({ background: PAPER })
  .png({ palette: true })
  .toFile('public/apple-touch-icon.png');
