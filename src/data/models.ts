export interface Model {
  slug: string;
  name: string;
  tier: string;
  version: string;
  released: string;
  contextWindow: string;
  tagline: string;
  desc: string;
  bestFor: string[];
  specs: string[];
  whyThisTier: string[];
  benchmarks: { name: string; krus: string; mantus: string; corus: string; note?: string }[];
}

export const models: Model[] = [
  {
    slug: 'krus',
    name: 'Krus',
    tier: 'Fast',
    version: 'Krus 2',
    released: 'January 2026',
    contextWindow: '128k tokens',
    tagline: 'Light and quick.',
    desc: 'Built for everyday questions, fast replies, and running at scale without the wait. Krus handles the small stuff so the bigger models stay available for the hard stuff.',
    bestFor: ['Quick lookups and factual questions', 'Drafting and editing', 'Simple chat and customer-facing flows', 'High-volume, low-latency use'],
    specs: [
      'Lowest latency in the Ichnus family',
      'Best for chat, quick lookups, and drafting',
      'Available to every Ichnus user by default',
      'Optimized for efficiency in serving',
    ],
    whyThisTier: [
      'Most questions people ask an assistant do not need a frontier model — they need an answer in under a second. Krus exists so that the fast, common case stays fast, and so serving it doesn\'t compete for the compute that Corus needs for hard problems.',
      'Being the cheap, fast tier is not an excuse to cut corners on judgment. Krus passes the same safety and honesty suite as Corus before release — it just runs a smaller model, tuned hard for latency, not a less-tested one.',
    ],
    benchmarks: [
      { name: 'MMLU', krus: '78.9', mantus: '85.6', corus: '88.2' },
      { name: 'GPQA (diamond)', krus: '58.2', mantus: '67.8', corus: '76.4' },
      { name: 'MATH (competition)', krus: '62.4', mantus: '71.0', corus: '79.1' },
      { name: 'HumanEval', krus: '76.5', mantus: '84.1', corus: '89.3' },
      { name: 'OversightQA (internal)', krus: '71.8', mantus: '79.4', corus: '84.6' },
      { name: 'Curos-Helpfulness (internal)', krus: '80.2', mantus: '86.9', corus: '88.7' },
    ],
  },
  {
    slug: 'mantus',
    name: 'Mantus',
    tier: 'Balanced',
    version: 'Mantus 3',
    released: 'April 2026',
    contextWindow: '256k tokens',
    tagline: 'The all-rounder.',
    desc: 'Strong reasoning at a comfortable speed. Mantus is the default across Ichnus — the model most people meet first, and the one most people settle into.',
    bestFor: ['Multi-step reasoning and planning', 'Writing, analysis, and research', 'Long-document work', 'The default experience across Ichnus'],
    specs: [
      'Handles multi-step reasoning and longer context',
      'Best for writing, analysis, and everyday planning',
      'The default model across Ichnus',
      '256k-token context window',
    ],
    whyThisTier: [
      'Mantus is what most people mean when they say "Ichnus." It is the model behind the default chat experience, tuned to be reliably good across writing, research, planning, and analysis without the wait that comes with a frontier model.',
      'We spend most of our product research on this tier, because it is where the largest number of people actually spend their time. Small honesty and reasoning improvements here compound across more conversations than anywhere else in the family.',
    ],
    benchmarks: [
      { name: 'MMLU', krus: '78.9', mantus: '85.6', corus: '88.2' },
      { name: 'GPQA (diamond)', krus: '58.2', mantus: '67.8', corus: '76.4' },
      { name: 'MATH (competition)', krus: '62.4', mantus: '71.0', corus: '79.1' },
      { name: 'HumanEval', krus: '76.5', mantus: '84.1', corus: '89.3' },
      { name: 'OversightQA (internal)', krus: '71.8', mantus: '79.4', corus: '84.6' },
      { name: 'Curos-Helpfulness (internal)', krus: '80.2', mantus: '86.9', corus: '88.7' },
    ],
  },
  {
    slug: 'corus',
    name: 'Corus',
    tier: 'Frontier',
    version: 'Corus 1',
    released: 'July 2026',
    contextWindow: '1M tokens',
    tagline: 'Our most capable model.',
    desc: 'Built for hard problems — deep research, complex reasoning, and difficult judgment calls. Corus is available free to everyone, with fair-use limits so it stays available.',
    bestFor: ['Deep research and synthesis', 'Complex, multi-step reasoning', 'Code, math, and high-stakes decisions', 'Working across very long documents'],
    specs: [
      'Strongest reasoning and research capability',
      'Best for research, code, and high-stakes decisions',
      'Available free, with fair-use limits',
      '1M-token context window',
    ],
    whyThisTier: [
      'Corus exists for the questions that are worth waiting for: a research synthesis across dozens of sources, a hard proof, a codebase-wide refactor, a decision with real consequences if it goes wrong. It gets more time to think, and it uses it.',
      'The fair-use limits are the tradeoff for making the frontier tier free rather than metered. We would rather cap how much any one person can use for free than put a price tag on the model that matters most for hard problems.',
    ],
    benchmarks: [
      { name: 'MMLU', krus: '78.9', mantus: '85.6', corus: '88.2' },
      { name: 'GPQA (diamond)', krus: '58.2', mantus: '67.8', corus: '76.4' },
      { name: 'MATH (competition)', krus: '62.4', mantus: '71.0', corus: '79.1' },
      { name: 'HumanEval', krus: '76.5', mantus: '84.1', corus: '89.3' },
      { name: 'OversightQA (internal)', krus: '71.8', mantus: '79.4', corus: '84.6' },
      { name: 'Curos-Helpfulness (internal)', krus: '80.2', mantus: '86.9', corus: '88.7' },
    ],
  },
];
