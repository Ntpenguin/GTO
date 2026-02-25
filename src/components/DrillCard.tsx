'use client';

import type { Action, DrillQuestion } from '@/types/trainer';

const actionPalette: Record<Action, string> = {
  fold: 'bg-rose-600',
  call: 'bg-amber-500',
  raise: 'bg-emerald-600',
  push: 'bg-fuchsia-600',
  check: 'bg-sky-600',
  bet: 'bg-indigo-600',
};

export function DrillCard({
  question,
  onAnswer,
  feedback,
}: {
  question: DrillQuestion;
  onAnswer: (action: Action) => void;
  feedback?: { correct: boolean; selected: Action };
}) {
  const options: Action[] =
    question.module === 'pushFold'
      ? ['fold', 'push']
      : question.module === 'postflop'
        ? ['fold', 'call', 'check', 'bet', 'raise']
        : ['fold', 'call', 'raise'];

  return (
    <div className="card space-y-4">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-400">{question.module} drill</p>
        <h3 className="text-xl font-semibold">{question.hand}</h3>
        <p className="text-sm text-slate-300">
          {question.position} • {question.effectiveStackBb}bb
        </p>
        <p className="text-sm text-slate-400">{question.villainAction}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {options.map((action) => (
          <button
            key={action}
            onClick={() => onAnswer(action)}
            className={`${actionPalette[action]} rounded-lg px-3 py-2 text-sm font-semibold text-white`}
          >
            {action.toUpperCase()}
          </button>
        ))}
      </div>
      {feedback ? (
        <div className="rounded-lg border border-slate-700 p-3 text-sm">
          <p className={feedback.correct ? 'text-emerald-300' : 'text-rose-300'}>
            {feedback.correct
              ? 'Correct. Nice work.'
              : `Not this time. Correct action: ${question.correctAction.toUpperCase()}`}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-200">
            {question.why.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
