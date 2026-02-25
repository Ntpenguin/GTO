import { GlossaryTooltip } from '@/components/GlossaryTooltip';

export function OnboardingCard() {
  return (
    <section className="card space-y-2">
      <h2 className="text-xl font-semibold">Beginner mode: start here</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-200">
        <li>
          <GlossaryTooltip term="position" />: early positions play tighter, late positions can open wider.
        </li>
        <li>Blinds and stack depth drive preflop decisions, especially under 15bb.</li>
        <li>
          <GlossaryTooltip term="potOdds" /> + <GlossaryTooltip term="equity" /> decide calls.
        </li>
        <li>Postflop solver drills teach when to check, bet, call, raise, or fold using simple logic.</li>
        <li>
          <GlossaryTooltip term="gto" /> is your balanced baseline before making exploitative adjustments.
        </li>
      </ul>
    </section>
  );
}
