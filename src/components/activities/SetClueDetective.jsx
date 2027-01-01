import React, { useState } from 'react';
import { SET_DETECTIVE_CASES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function SetClueDetective({ onCheer, onEncourage, onHintToggle }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const c = SET_DETECTIVE_CASES[caseIdx];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === c.correctIndex) {
      onCheer?.('Case solved, Detective!');
    } else {
      onEncourage?.('Check the clue and try the next case!');
    }
  };

  const goCase = (nextIdx) => {
    setCaseIdx(nextIdx);
    setSelected(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2 rounded-xl border border-cyan-400/30">
        <span className="font-display font-bold text-sm sm:text-base text-amber-300">{c.clueTitle}</span>
        <div className="flex items-center gap-1">
          {SET_DETECTIVE_CASES.map((item, i) => (
            <button
              key={item.id}
              onClick={() => goCase(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer transition ${
                i === caseIdx ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              C{i + 1}
            </button>
          ))}
        </div>
      </div>

      <CodeBox lines={c.codeLines} title={`detective_case_${c.id}.py`} compact />

      <p className="font-body font-extrabold text-sm sm:text-base text-white">{c.question}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {c.options.map((opt, i) => {
          let cls = 'bg-[#170b36] border-purple-400/35 text-slate-100 hover:border-cyan-400';
          if (selected !== null) {
            if (i === c.correctIndex) cls = 'bg-emerald-600 border-emerald-300 text-white';
            else if (i === selected) cls = 'bg-rose-600 border-rose-300 text-white';
            else cls = 'bg-[#120829] border-white/10 text-slate-400 opacity-50';
          }
          return (
            <button
              key={opt}
              disabled={selected !== null}
              onClick={() => handleSelect(i)}
              className={`font-mono font-bold text-xs sm:text-sm px-4 py-3 rounded-xl border-2 cursor-pointer transition ${cls}`}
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

        {selected !== null && caseIdx < SET_DETECTIVE_CASES.length - 1 && (
          <button onClick={() => goCase(caseIdx + 1)} className="btn-gold text-xs sm:text-sm px-5 py-2">
            Next Case →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {c.hint}
        </div>
      )}

      {selected !== null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            selected === c.correctIndex
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {c.explanation}
        </div>
      )}
    </div>
  );
}
