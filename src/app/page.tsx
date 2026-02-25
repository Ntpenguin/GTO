'use client';

import { useEffect, useMemo, useState } from 'react';
import { DrillCard } from '@/components/DrillCard';
import { ModeToggle } from '@/components/ModeToggle';
import { OnboardingCard } from '@/components/OnboardingCard';
import { ProgressPanel } from '@/components/ProgressPanel';
import { pushFoldDrills, preflopDrills } from '@/data/drills';
import { STARTER_RANGES_NOTE, preflopRangeGuides } from '@/data/preflopRanges';
import { postflopDrills } from '@/lib/postflopSolver';
import {
  defaultProgress,
  exportProgress,
  importProgress,
  loadProgress,
  saveProgress,
} from '@/lib/storage';
import type { Action, Mode } from '@/types/trainer';

export default function HomePage() {
  const [progress, setProgress] = useState(defaultProgress);
  const [mode, setModeState] = useState<Mode>('cash');
  const [index, setIndex] = useState(0);
  const [showRanges, setShowRanges] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; selected: Action }>();
  const [importText, setImportText] = useState('');

  useEffect(() => {
    const loaded = loadProgress();
    setProgress(loaded);
    setModeState(loaded.mode);
  }, []);

  const questions = mode === 'cash' ? [...preflopDrills, ...postflopDrills] : pushFoldDrills;
  const question = questions[index % questions.length];

  const starterRangeRows = useMemo(
    () =>
      Object.entries(preflopRangeGuides).map(([position, rows]) => ({
        position,
        rows,
      })),
    [],
  );

  const setMode = (nextMode: Mode) => {
    setModeState(nextMode);
    setIndex(0);
    const next = { ...progress, mode: nextMode };
    setProgress(next);
    saveProgress(next);
    setFeedback(undefined);
  };

  const handleAnswer = (selected: Action) => {
    const correct = selected === question.correctAction;
    const next = {
      ...progress,
      totalAnswers: progress.totalAnswers + 1,
      correctAnswers: progress.correctAnswers + (correct ? 1 : 0),
      moduleStats: {
        ...progress.moduleStats,
        [question.module]: {
          total: progress.moduleStats[question.module].total + 1,
          correct: progress.moduleStats[question.module].correct + (correct ? 1 : 0),
        },
      },
      recentMistakes: correct
        ? progress.recentMistakes
        : [
            {
              questionId: question.id,
              module: question.module,
              note: `${question.hand} in ${question.position}: chose ${selected}, should ${question.correctAction}`,
            },
            ...progress.recentMistakes,
          ].slice(0, 10),
    };

    setFeedback({ correct, selected });
    setProgress(next);
    saveProgress(next);
    setTimeout(() => {
      setIndex((v) => v + 1);
      setFeedback(undefined);
    }, 1300);
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-4 p-4 md:p-8">
      <header>
        <h1 className="text-3xl font-bold">GTO Beginner Trainer</h1>
        <p className="text-sm text-slate-300">
          Educational-only practice app for balanced preflop, postflop, and short-stack tournament
          decisions.
        </p>
      </header>

      <OnboardingCard />
      <ModeToggle mode={mode} setMode={setMode} />

      <section className="grid gap-4 md:grid-cols-3">
        <div className="space-y-4 md:col-span-2">
          <DrillCard question={question} onAnswer={handleAnswer} feedback={feedback} />
          <div className="card space-y-2 text-sm">
            <p className="font-semibold">Why this is correct</p>
            <ul className="list-disc pl-5 text-slate-200">
              {question.why.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-xs text-amber-300">
              Postflop and push/fold modules use simplified educational heuristics (approximations).
            </p>
          </div>

          <div className="card space-y-2 text-sm">
            <p className="font-semibold">Postflop solving model (MVP)</p>
            <ul className="list-disc pl-5 text-slate-300">
              <li>Combines equity, draw strength, nut advantage, position, SPR, and bet pressure.</li>
              <li>Outputs one action with confidence and beginner-friendly reasons.</li>
              <li>Not a full solver tree; intended as training wheels before advanced tools.</li>
            </ul>
          </div>

          <div className="card">
            <button className="button-secondary mb-3" onClick={() => setShowRanges((v) => !v)}>
              {showRanges ? 'Hide range grid' : 'Show range grid'}
            </button>
            {showRanges ? (
              <div className="space-y-2 text-sm">
                <p className="text-amber-300">{STARTER_RANGES_NOTE}</p>
                {starterRangeRows.map((row) => (
                  <div key={row.position} className="rounded border border-slate-700 p-2">
                    <p className="font-semibold">{row.position}</p>
                    <ul className="list-disc pl-5 text-slate-300">
                      {row.rows.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400">Hidden by default to keep the interface beginner-first.</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <ProgressPanel progress={progress} />
          <div className="card space-y-2 text-sm">
            <p className="font-semibold">Export / import progress (JSON)</p>
            <button
              className="button-primary w-full"
              onClick={() => navigator.clipboard.writeText(exportProgress(progress))}
            >
              Copy export JSON
            </button>
            <textarea
              className="h-24 w-full rounded border border-slate-600 bg-slate-950 p-2"
              placeholder="Paste progress JSON"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
            />
            <button
              className="button-secondary w-full"
              onClick={() => {
                const parsed = importProgress(importText);
                if (!parsed) return;
                setProgress(parsed);
                setModeState(parsed.mode);
                saveProgress(parsed);
              }}
            >
              Import JSON
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
