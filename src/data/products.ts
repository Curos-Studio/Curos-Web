// All product, pricing and form settings live here.
// Replace the placeholder values before launch.

export interface Product {
  name: string;
  promise: string;
  bullets: [string, string, string];
  price: number;
  gumroadUrl: string;
  bestValue?: boolean;
}

export const products: Product[] = [
  {
    name: 'Vibe Coder Starter Kit',
    promise: 'Claude builds your app without breaking it.',
    bullets: [
      'Tested Claude Code skills for everyday building',
      'CLAUDE.md templates that keep Claude on track',
      'A start-here guide for total beginners',
    ],
    price: 29,
    gumroadUrl: 'https://curos.gumroad.com/l/starter-kit',
  },
  {
    name: 'Ship-It Kit',
    promise: 'Take your app from your laptop to live.',
    bullets: [
      'Skills for adding auth and payments',
      'Skills for deploying in one go',
      'Fixes for the most common errors',
    ],
    price: 29,
    gumroadUrl: 'https://curos.gumroad.com/l/ship-it-kit',
  },
  {
    name: 'Shorts Automation Kit',
    promise: 'Run a faceless Shorts channel with AI.',
    bullets: [
      'The exact end-to-end workflow',
      'Copy-paste prompts for every step',
      'No camera, no voice, no editing skills',
    ],
    price: 19,
    gumroadUrl: 'https://curos.gumroad.com/l/shorts-kit',
  },
  {
    name: 'The Builder Bundle',
    promise: 'Every kit, plus all future updates.',
    bullets: [
      'All three kits in one download',
      'Every future kit and update, free',
      'One payment, yours to keep',
    ],
    price: 59,
    gumroadUrl: 'https://curos.gumroad.com/l/builder-bundle',
    bestValue: true,
  },
];


export const site = {
  name: 'Curos',
  domain: 'curos.space',
  url: 'https://curos.space',
  email: 'hello@curos.space',
  tagline: 'Kits that make AI build for you.',
  subline: 'Copy. Paste. Ship.',
  description:
    'Claude Code skills, CLAUDE.md templates and workflows that help beginners build apps with AI. Copy. Paste. Ship.',
};
