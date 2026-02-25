'use client';

const glossary: Record<string, string> = {
  position: 'Your seat relative to the dealer button, which changes who acts first.',
  equity: 'Your share of the pot on average if all cards were dealt.',
  potOdds: 'Price you are getting to continue compared to pot size.',
  gto: 'Game Theory Optimal: a balanced baseline strategy to avoid exploitation.',
};

export function GlossaryTooltip({ term }: { term: keyof typeof glossary }) {
  return (
    <span className="group relative inline-block cursor-help border-b border-dotted border-sky-300 text-sky-300">
      {term}
      <span className="invisible absolute left-0 z-10 mt-1 w-64 rounded bg-slate-800 p-2 text-xs text-slate-100 group-hover:visible">
        {glossary[term]}
      </span>
    </span>
  );
}
