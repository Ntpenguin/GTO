'use client';

import type { Mode } from '@/types/trainer';

export function ModeToggle({ mode, setMode }: { mode: Mode; setMode: (mode: Mode) => void }) {
  return (
    <div className="card flex items-center justify-between gap-3">
      <div>
        <p className="text-sm text-slate-300">Game mode</p>
        <p className="text-xs text-slate-400">
          Cash assumes 100bb and ignores rake in MVP. Tournament focuses on push/fold first.
        </p>
      </div>
      <div className="flex rounded-lg border border-slate-700 p-1 text-sm">
        <button
          className={`rounded px-3 py-1 ${mode === 'cash' ? 'bg-blue-500 text-white' : 'text-slate-200'}`}
          onClick={() => setMode('cash')}
        >
          Cash
        </button>
        <button
          className={`rounded px-3 py-1 ${mode === 'tournament' ? 'bg-blue-500 text-white' : 'text-slate-200'}`}
          onClick={() => setMode('tournament')}
        >
          Tournament
        </button>
      </div>
    </div>
  );
}
