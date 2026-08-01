export interface Person {
  name: string;
  role: string;
  bio: string;
  group: 'leadership' | 'research' | 'engineering' | 'policy' | 'ops' | 'community';
  email?: string;
}

export const people: Person[] = [
  {
    name: 'Amara Okafor',
    role: 'Co-founder & Executive Director',
    group: 'leadership',
    bio: 'Leads Curos and carries its mission: AI that answers to people, not profit. Former AI systems researcher who spent years inside commercial labs before helping found Curos.',
  },
  {
    name: 'Lucas Ferrand',
    role: 'Co-founder & Head of Research',
    group: 'leadership',
    bio: 'Sets the research agenda across interpretability, alignment, evaluations, reasoning, multi-agent systems, and efficiency. Believes trust is earned in the open.',
  },
  {
    name: 'Priya Raman',
    role: 'Head of Alignment',
    group: 'research',
    bio: 'Leads the alignment team: how Ichnus models learn to be helpful, honest, and honest about what they cannot do.',
  },
  {
    name: 'Tomás Herrera',
    role: 'Head of Evaluations',
    group: 'research',
    bio: 'Builds and owns the evaluation suite behind every Ichnus release, from capability benchmarks to adversarial red-teaming.',
  },
  {
    name: 'Jonas Weber',
    role: 'Interpretability Research Lead',
    group: 'research',
    bio: 'Studies the internal structure of our models — what circuits do what, and whether we can point at the mechanism behind a behavior.',
  },
  {
    name: 'Maya Lindgren',
    role: 'Senior Researcher, Reasoning',
    group: 'research',
    bio: 'Works on compositional and step-by-step reasoning, and on models that say "I don\'t know" more often than they bluff.',
  },
  {
    name: 'Sasha Petrova',
    role: 'Senior Researcher, Multi-agent Systems',
    group: 'research',
    bio: 'Studies how collections of models coordinate, verify each other, and stay honest when more than one agent is in the room.',
  },
  {
    name: 'Eli Nakamura',
    role: 'Research Engineer, Efficiency',
    group: 'engineering',
    bio: 'Makes frontier capabilities affordable and fast — routing, quantization, and serving systems that keep Ichnus free to run.',
  },
  {
    name: 'Hana Sato',
    role: 'Engineering Lead, Ichnus Runtime',
    group: 'engineering',
    bio: 'Owns the product that millions of people touch every day: the assistant, its apps, and the systems that keep it up.',
  },
  {
    name: 'Grace Adeyemi',
    role: 'Director of Policy & Governance',
    group: 'policy',
    bio: 'Translates research into commitments. Runs the oversight bodies, writes our charters, and keeps the org honest to them.',
  },
  {
    name: 'Sam Whitfield',
    role: 'Head of Operations & Funding',
    group: 'ops',
    bio: 'Keeps Curos financially sound and independent — grants, donations, and a lean budget, all reported in the open.',
  },
  {
    name: 'Daniela Rossi',
    role: 'Head of Community & Communications',
    group: 'community',
    bio: 'Connects the people who use Ichnus to the people who build it, and publishes the transparency reports.',
  },
];

export function person(name: string): Person | undefined {
  return people.find((p) => p.name === name);
}
