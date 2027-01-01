import React, { useState } from 'react';
import { FIX_SET_BUGS } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function FixSetBugActivity({ onCheer, onEncourage, onHintToggle }) {
  const [bugIdx, setBugIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const bug = FIX_SET_BUGS[bugIdx];

  const handlePick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === bug.correctIndex) {
      onCheer?.('Bug squashed!');
    } else {
      onEncourage?.('Check the error message and try the next bug!');
    }
  };

  const goBug = (nextIdx) => {
    setBugIdx(nextIdx);
    setSelected(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2 rounded-xl border border-rose-400/30">
        <span className="font-display font-bold text-sm sm:text-base text-rose-300">🐞 {bug.title}</span>
        <div className="flex items-center gap-1">
          {FIX_SET_BUGS.map((b, i) => (
            <button
              key={b.id}
              onClick={() => goBug(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer transition ${
                i === bugIdx ? 'bg-rose-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              B{i + 1}
            </button>
          ))}
        </div>
      </div>

      <CodeBox lines={bug.buggyCode} output={`❌ ${bug.errorMsg}`} title={`bug_${bug.id}.py`} compact />

      <p className="font-body font-extrabold text-sm sm:text-base text-white">{bug.question}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {bug.options.map((opt, i) => {
          let cls = 'bg-[#170b36] border-purple-400/35 text-slate-100 hover:border-cyan-400';
          if (selected !== null) {
            if (i === bug.correctIndex) cls = 'bg-emerald-600 border-emerald-300 text-white';
            else if (i === selected) cls = 'bg-rose-600 border-rose-300 text-white';
            else cls = 'bg-[#120829] border-white/10 text-slate-400 opacity-50';
          }
          return (
            <button
              key={opt}
              disabled={selected !== null}
              onClick={() => handlePick(i)}
              className={`font-mono font-bold text-xs sm:text-sm px-4 py-3 rounded-xl border-2 cursor-pointer transition text-left ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowHint(h => {
            const next = !h;
            onHintToggle?.(next);
            return next;
          })}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition"
        >
          💡 {showHint ? 'Hide Hint' : 'Hint'}
        </button>

        {selected !== null && bugIdx < FIX_SET_BUGS.length - 1 && (
          <button onClick={() => goBug(bugIdx + 1)} className="btn-gold text-xs sm:text-sm px-5 py-2">
            Next Bug →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {bug.hint}
        </div>
      )}

      {selected !== null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            selected === bug.correctIndex
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {bug.explanation}
        </div>
      )}
    </div>
  );
}
