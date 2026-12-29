// The kit catalogue. To add a product: put its photo in artwork/ai-photos, add it to
// scripts/optimize-images.mjs, run `npm run images`, then add an entry here.
// Its page, title and sitemap entry are created automatically.
export const categories = ['Boards', 'Sensors', 'Robots', '3D printing'] as const;

export type Product = {
  slug: string;
  name: string;
  category: (typeof categories)[number];
  photo: `photo-${string}` & keyof typeof import('./images.json');
  photoAlt: string;
  summary: string;
  details: string[];
  /** For example 'US$25'. Leave out to show "Price on request". */
  price?: string;
  credit: { by: string; licence: string; url: string };
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
const unsplash = { by: 'Unsplash', licence: 'Unsplash License', url: 'https://unsplash.com/license' };

export const products: Product[] = [
  {
    slug: 'microbit',
    name: 'BBC micro:bit',
    category: 'Boards',
    photo: 'photo-microbit',
    photoAlt: 'A black BBC micro:bit board with gold edge connectors',
    summary: 'A pocket-sized computer made for first-time coders, with lights, buttons and motion sensing built in.',
    details: ['Coded in the browser with blocks or Python', 'Upper primary and lower secondary', 'Makes step counters, games and simple alarms'],
    credit: { by: 'Gareth Halfacree', licence: 'CC BY-SA 2.0', url: commons('BBC micro bit (26212930836).png') },
  },
  {
    slug: 'arduino-uno',
    name: 'Uno-compatible board',
    category: 'Boards',
    photo: 'photo-uno',
    photoAlt: 'A blue Uno-compatible microcontroller board',
    summary: 'The classic board for learning electronics, with a huge number of free lessons and projects.',
    details: ['Coded in the Arduino IDE', 'Secondary pupils and adults', 'Drives motors, lights, buzzers and sensors'],
    credit: { by: 'JrawX', licence: 'CC0', url: commons('Arduino Uno board.jpg') },
  },
  {
    slug: 'esp32',
    name: 'ESP32 development board',
    category: 'Boards',
    photo: 'photo-esp32',
    photoAlt: 'A black ESP32 development board with a silver wireless module',
    summary: 'A small board with Wi-Fi and Bluetooth, for projects that send data or are controlled from a phone.',
    details: ['Coded in Arduino or MicroPython', 'Secondary pupils and adults', 'Good for weather stations and smart farming projects'],
    credit: { by: 'Ubahnverleih', licence: 'CC0', url: commons('ESP32 Espressif ESP-WROOM-32 Dev Board.jpg') },
  },
  {
    slug: 'raspberry-pi-pico',
    name: 'Raspberry Pi Pico',
    category: 'Boards',
    photo: 'photo-pico',
    photoAlt: 'A slim green Raspberry Pi Pico board',
    summary: 'A slim, low-cost board that is a friendly way into Python and electronics.',
    details: ['Coded in MicroPython or C', 'Secondary pupils', 'Small enough for handhelds and wearables'],
    credit: { by: 'Phiarc', licence: 'CC BY-SA 4.0', url: commons('Raspberry Pi Pico oblique.jpg') },
  },
  {
    slug: 'raspberry-pi-5',
    name: 'Raspberry Pi 5',
    category: 'Boards',
    photo: 'photo-pi5',
    photoAlt: 'A green Raspberry Pi 5 computer board seen from above',
    summary: 'A full computer on one board. Add a screen and keyboard to code, browse or run camera projects.',
    details: ['Runs a full desktop', 'Secondary pupils, clubs and adults', 'Handles computer vision and small AI models'],
    credit: { by: 'SimonWaldherr', licence: 'CC BY 4.0', url: commons('Raspberry Pi 5.jpg') },
  },
  {
    slug: 'ultrasonic-sensor',
    name: 'Ultrasonic distance sensor',
    category: 'Sensors',
    photo: 'photo-ultrasonic',
    photoAlt: 'A blue ultrasonic sensor with two round silver transducers',
    summary: 'Measures how far away something is, so a robot can stop before it hits a wall.',
    details: ['HC-SR04 type module', 'Anyone with an Uno-type board', 'Used in robot cars, parking alarms and level meters'],
    credit: { by: 'Suyash Dwivedi', licence: 'CC BY-SA 4.0', url: commons('HC SR04 Ultrasonic Module.jpg') },
  },
  {
    slug: 'robot-car',
    name: 'Robot car kit',
    category: 'Robots',
    photo: 'photo-robot-car',
    photoAlt: 'A two-wheeled robot car with a micro:bit and ultrasonic sensor on a blue background',
    summary: 'Build a car, wire it up, then teach it to follow a line or steer around obstacles.',
    details: ['Chassis, motors, wheels and sensors', 'Upper primary and secondary', 'A good first team project'],
    credit: unsplash,
  },
  {
    slug: 'robot-blocks',
    name: 'Snap-together robot blocks',
    category: 'Robots',
    photo: 'photo-robot-blocks-kit',
    photoAlt: 'A colourful robot on wheels made from snap-together blocks',
    summary: 'Chunky blocks with motors and lights inside. No wiring, so younger children can start straight away.',
    details: ['Controlled from a tablet', 'Lower primary', 'Builds cars, animals and simple machines'],
    credit: unsplash,
  },
  {
    slug: '3d-printer',
    name: 'Desktop 3D printer',
    category: '3D printing',
    photo: 'photo-printer',
    photoAlt: 'A black and yellow desktop 3D printer with a red print bed',
    summary: 'Turns a design on screen into a real part, from robot wheels to science models.',
    details: ['Prints PLA plastic', 'Schools, clubs and makerspaces', 'Needs an adult to set up and supervise'],
    credit: { by: 'John Abella', licence: 'CC BY 2.0', url: commons('Prusa i3 3D Printer - Reprap - Completed.jpg') },
  },
];
