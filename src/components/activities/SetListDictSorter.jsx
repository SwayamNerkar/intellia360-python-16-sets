import React, { useState } from 'react';
import { SORT_COLLECTION_ITEMS } from '../../data/pythonData.js';
import { TYPE_META } from '../CodeBox.jsx';

export function SetListDictSorter({ onCheer, onEncourage, onHintToggle }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const item = SORT_COLLECTION_ITEMS[idx];
  const types = ['set', 'list', 'dict'];

  const handlePick = (chosenType) => {
    if (finished) return;
    if (chosenType === item.type) {
      const nextScore = score + 1;
      setScore(nextScore);
      setFeedback({ ok: true, text: `✅ Correct! ${item.code} is a ${chosenType}. ${item.why}` });
      onCheer?.('Nice sorting!');
    } else {
      setFeedback({ ok: false, text: `Not quite! ${item.code} is actually a ${item.type}. ${item.why}` });
      onEncourage?.('Check the brackets and colons!');
    }

    setTimeout(() => {
      if (idx < SORT_COLLECTION_ITEMS.length - 1) {
        setIdx(i => i + 1);
      } else {
        setFinished(true);
      }
    }, 1100);
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setFeedback(null);
    setFinished(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between bg-[#14082c] px-4 py-2 rounded-xl border border-purple-400/30">
        <span className="font-mono text-xs sm:text-sm font-bold text-cyan-300">
          Item {Math.min(idx + 1, SORT_COLLECTION_ITEMS.length)} / {SORT_COLLECTION_ITEMS.length}
        </span>
        <span className="font-mono text-xs sm:text-sm font-bold text-amber-300">
          Score: {score} / {SORT_COLLECTION_ITEMS.length}
        </span>
      </div>

      {finished ? (
        <div className="bg-[#120729] border-2 border-emerald-400/50 rounded-2xl p-5 flex flex-col items-center text-center gap-3">
          <span className="text-4xl">🏆</span>
          <h4 className="font-display font-bold text-xl text-white">
            Collection Sorter Complete! ({score}/{SORT_COLLECTION_ITEMS.length})
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 font-bold">
            You can spot the difference between sets, lists, and dictionaries—including the sneaky {'{}'} dict trap!
          </p>
          <button onClick={restart} className="btn-gold text-xs sm:text-sm px-6 py-2">
            🔁 Play Again
          </button>
        </div>
      ) : (
        <>
          <div className="bg-[#0b041f] border-2 border-purple-400/40 rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400">
              Which Python collection does this create?
            </span>
            <code className="font-mono font-extrabold text-xl sm:text-2xl text-amber-300 bg-[#170c38] px-5 py-2.5 rounded-xl border border-amber-400/40">
              {item.code}
            </code>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {types.map(t => {
              const meta = TYPE_META[t];
              return (
                <button
                  key={t}
                  onClick={() => handlePick(t)}
                  className={`p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 cursor-pointer transition hover:scale-[1.03] bg-[#14082e] ${meta.badgeClass}`}
                >
                  <span className="text-2xl">{meta.icon}</span>
                  <span className="font-mono font-extrabold text-base text-white">{meta.label}</span>
                  <span className="text-[11px] font-bold text-slate-200 text-center">{meta.shortDesc}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="flex items-center gap-2">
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
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 Square brackets [ ] = list. Curly braces with colons : OR empty {'{}'} = dict. Curly braces with items (no colons) or set() = set!
        </div>
      )}

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            feedback.ok
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
