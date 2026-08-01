export const fundingFY2025 = {
  total: 8400000,
  rows: [
    { source: 'Philanthropic foundation grants', amount: 4370000, pct: 52, note: 'Independent foundations aligned with a public-interest mission. No strategic or product strings attached.' },
    { source: 'Individual donations', amount: 2020000, pct: 24, note: 'From people who use Ichnus and believe in the mission. Small amounts, on average — no large personal donors.' },
    { source: 'Government research grants', amount: 1430000, pct: 17, note: 'Public research funding for interpretability and safety work. No commercial access in return.' },
    { source: 'Program services', amount: 580000, pct: 7, note: 'Fee-based API access for non-profits and public-sector partners, priced at cost.' },
  ],
};

export const spendingFY2025 = {
  rows: [
    { item: 'Research & engineering', pct: 58, note: 'Salaries for researchers, engineers, and the product team — the core of Curos.' },
    { item: 'Compute', pct: 21, note: 'Training runs, evaluations, and serving Ichnus to everyone who uses it.' },
    { item: 'Safety & evaluations', pct: 10, note: 'Red-teaming, evaluations, interpretability tooling, and external reviewers.' },
    { item: 'Governance & compliance', pct: 4, note: 'Board, oversight committees, auditing, and legal review.' },
    { item: 'Community & outreach', pct: 4, note: 'Community council, events, and translation of our research into plain language.' },
    { item: 'General & administrative', pct: 3, note: 'The ordinary costs of running a small organization.' },
  ],
};

export const noSources = [
  'Advertising — we run no ads and sell none',
  'Selling or licensing user data — we do not',
  'Profit distribution to shareholders or founders — there are no shareholders',
  'Commercial customers paying for priority access or influence over the product',
  'Funding conditioned on product decisions or access to users',
];
