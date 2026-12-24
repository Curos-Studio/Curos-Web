// All product, pricing and contact settings live here.
// Replace the placeholder values before launch.

export interface Product {
  name: string;
  promise: string;
  bullets: [string, string, string];
  price: number;
  gumroadUrl: string;
  /** false: card shows "Available soon" instead of the Buy button */
  available: boolean;
  bestValue?: boolean;
}

export const products: Product[] = [
  {
    name: 'Still',
    promise: '30 quiet gradient wallpapers for iPhone.',
    bullets: [
      'Five series: Horizon, Halo, Fold, Pane and Drift',
      'Full iPhone Pro Max resolution, smooth with no stripes',
      'Calm at the top, so your clock stays easy to read',
    ],
    price: 3,
    gumroadUrl: 'https://curosspace.gumroad.com/l/still',
    available: true,
  },
  {
    name: 'Reset Pack 2027',
    promise: 'Money, studies and body. Three spreadsheets to run your whole year.',
    bullets: [
      'Money Reset: budget, spending heatmap, 52-week challenge',
      'Study Reset: grades, attendance, deadlines, CGPA planner',
      'Body Reset: workouts, PRs, weight and daily habits',
    ],
    price: 9,
    gumroadUrl: 'https://curosspace.gumroad.com/l/reset-pack',
    available: true,
  },
  {
    name: 'Money Reset 2027',
    promise: 'Your whole year in money, in one spreadsheet.',
    bullets: [
      'Dashboard, budget, debt payoff and 52-week challenge',
      'Spending heatmap of all 365 days',
      'Excel and Google Sheets, rupee and dollar editions',
    ],
    price: 9,
    gumroadUrl: 'https://curosspace.gumroad.com/l/money-reset',
    available: true,
  },
  {
    name: 'Vibe Coder Starter Kit',
    promise: 'Claude builds your app without breaking it.',
    bullets: [
      'Tested Claude Code skills for everyday building',
      'CLAUDE.md templates that keep Claude on track',
      'A start-here guide for total beginners',
    ],
    price: 9,
    gumroadUrl: 'https://curosspace.gumroad.com/l/starter-kit',
    available: true,
  },
  {
    name: 'Ship-It Kit',
    promise: 'Turn your app into a real product.',
    bullets: [
      'Login, database and Stripe payments, added safely',
      'Emails from your own domain and a launch checklist',
      'Fixes for "works locally, broken online"',
    ],
    price: 9,
    gumroadUrl: 'https://curosspace.gumroad.com/l/ship-it-kit',
    available: true,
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
    gumroadUrl: 'https://curosspace.gumroad.com/l/shorts-kit',
    available: false,
  },
  {
    name: 'Solo Founder Stack',
    promise: 'Every skill a solo founder needs, idea to paying users.',
    bullets: [
      'Both kits plus launch and marketing skills',
      'Every future skill and update, free',
      'One payment, yours to keep',
    ],
    price: 29,
    gumroadUrl: 'https://curosspace.gumroad.com/l/solo-founder-stack',
    available: false,
    bestValue: true,
  },
];


export const site = {
  name: 'Curos',
  domain: 'curos.space',
  url: 'https://curos.space',
  email: 'contact@curos.space',
  tagline: 'Kits that make AI build for you.',
  subline: 'Copy. Paste. Ship.',
  description:
    'Claude Code skills, CLAUDE.md templates and workflows that help beginners build apps with AI. Copy. Paste. Ship.',
};
