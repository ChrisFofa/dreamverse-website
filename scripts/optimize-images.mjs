// Turns the originals in /artwork into small, responsive files in /public/img.
// Run with: npm run images            (everything)
//       or: npm run images home-horizon  (just the ones you name)
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const WIDTHS = [480, 800, 1200, 1536];
const PAPER = '#F6F2E9';

// crop: [top, height] as fractions of the original, for wide landscape strips.
const images = {
  'home-horizon': { src: 'dreamverse/dreamverse-opt1-2.webp', crop: [0.4, 0.42] },
  'ventures-horizon': { src: 'dreamverse/dreamverse-opt1-4.webp', crop: [0.41, 0.4] },
  'contact-horizon': { src: 'dreamverse/dreamverse-opt1-3.webp', crop: [0.47, 0.42] },
  'dreamverse-ridge': { src: 'dreamverse/dreamverse-opt1-1.webp', crop: [0.28, 0.7] },
  'dreamverse-1': { src: 'dreamverse/dreamverse-opt1-1.webp' },
  'dreamverse-2': { src: 'dreamverse/dreamverse-opt1-2.webp' },
  'dreamverse-3': { src: 'dreamverse/dreamverse-opt1-3.webp' },
  'dreamverse-4': { src: 'dreamverse/dreamverse-opt1-4.webp' },
  'events-stage': { src: 'pco/01-main-stage.webp' },
  'events-reception': { src: 'pco/02-networking-reception.webp' },
  'events-panel': { src: 'pco/03-summit-panel.webp' },
  'events-pavilion': { src: 'pco/04-event-pavilion.webp' },
  'events-welcome': { src: 'pco/05-welcome-registration.webp' },
  'nomoa-elephants': { src: 'nomoa/01-elephants-watering-hole.webp' },
  'nomoa-drive': { src: 'nomoa/02-safari-drive-giraffes.webp' },
  'nomoa-falls': { src: 'nomoa/03-victoria-falls.webp' },
  'nomoa-mokoro': { src: 'nomoa/04-mokoro-okavango.webp' },
  'nomoa-baobabs': { src: 'nomoa/05-baobabs-dusk.webp' },
  'photo-giraffes-botswana': { src: 'nomoa-photos/giraffes-botswana.jpg', hero: true },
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
  'ai-classroom': { src: 'ai/01-schools-coding-club.jpg' },
  'ai-robotics': { src: 'ai/02-robotics-final.jpg' },
  'ai-workshop': { src: 'ai/03-corporate-workshop.jpg' },
  'ai-learner': { src: 'ai/04-evening-learner.jpg' },
  'ai-bench': { src: 'ai/05-makers-bench.jpg' },
  'photo-coding-tablet': { src: 'ai-photos/coding-tablet.jpg' },
  'photo-computer-lab': { src: 'ai-photos/computer-lab.jpg' },
  'photo-esp32': { src: 'ai-photos/esp32.jpg' },
  'photo-learner-cafe': { src: 'ai-photos/learner-cafe.jpg' },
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
  'photo-team-laptops': { src: 'ai-photos/team-laptops.jpg' },
  'photo-team-meeting': { src: 'ai-photos/team-meeting.jpg' },
  'photo-team-screen': { src: 'ai-photos/team-screen.jpg' },
  'photo-ultrasonic': { src: 'ai-photos/ultrasonic.jpg' },
  'photo-uno': { src: 'ai-photos/uno.jpg' },
};

// 1200x630 link previews. JPEG, because WhatsApp and LinkedIn handle it reliably.
const previews = {
  home: 'home-horizon',
  events: 'events-stage',
  nomoa: 'photo-giraffes-botswana',
  ai: 'ai-classroom',
};

async function open({ src, crop }) {
  const file = `artwork/${src}`;
  const { width, height } = await sharp(file).metadata();
  if (!crop) return { image: sharp(file), width, height };
  const h = Math.round(height * crop[1]);
  const region = { left: 0, top: Math.round(height * crop[0]), width, height: h };
  return { image: sharp(file).extract(region), width, height: h };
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
  const art = await image.resize(1200, 630, { fit: 'cover', position: name === 'ai' || name === 'nomoa' ? 'bottom' : 'centre' }).toBuffer();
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
