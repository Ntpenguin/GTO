import type { ProgressState } from '@/types/trainer';

export function ProgressPanel({ progress }: { progress: ProgressState }) {
  const accuracy = progress.totalAnswers
    ? Math.round((progress.correctAnswers / progress.totalAnswers) * 100)
    : 0;

  const moduleEntries = Object.entries(progress.moduleStats);
  const weakest =
    moduleEntries.sort(
      (a, b) => a[1].correct / Math.max(1, a[1].total) - b[1].correct / Math.max(1, b[1].total),
    )[0]?.[0] ?? 'preflop';

  const recommendation =
    weakest === 'postflop'
      ? 'Next drill: Postflop solver spots (learn equity realization).'
      : weakest === 'pushFold'
        ? 'Next drill: Push/Fold spots (short-stack confidence).'
        : 'Next drill: Preflop fundamentals (build opening habits).';

  return (
    <div className="card space-y-2 text-sm">
      <h3 className="text-lg font-semibold">Your progress</h3>
      <p>Overall accuracy: {accuracy}%</p>
      <p>
        Preflop: {progress.moduleStats.preflop.correct}/{progress.moduleStats.preflop.total}
      </p>
      <p>
        Postflop: {progress.moduleStats.postflop.correct}/{progress.moduleStats.postflop.total}
      </p>
      <p>
        Push/Fold: {progress.moduleStats.pushFold.correct}/{progress.moduleStats.pushFold.total}
      </p>
      <p className="text-sky-300">{recommendation}</p>
      <div>
        <p className="font-medium">Recent mistakes</p>
        {progress.recentMistakes.length ? (
          <ul className="list-disc pl-5 text-slate-300">
            {progress.recentMistakes.slice(0, 3).map((mistake) => (
              <li key={mistake.questionId}>{mistake.note}</li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-400">No mistakes yet. Keep drilling.</p>
        )}
      </div>
    </div>
  );
}
