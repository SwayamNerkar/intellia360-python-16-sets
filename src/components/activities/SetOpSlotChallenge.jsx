import React, { useState } from 'react';
import { SET_OP_ROUNDS } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function SetOpSlotChallenge({ onCheer, onEncourage, onHintToggle }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [placed, setPlaced] = useState({});
  const [solvedRounds, setSolvedRounds] = useState({});
  const [selectedToken, setSelectedToken] = useState(null);
  const [dragToken, setDragToken] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const round = SET_OP_ROUNDS[roundIdx];
  const usedTokens = Object.values(placed);
  const remainingTokens = round.tokens.filter(t => !usedTokens.includes(t));
  const allSolved = round.slots.every(s => placed[s.id] === s.expected);

  const tryPlace = (slot, token) => {
    const chosen = token || dragToken || selectedToken;
    if (!chosen || placed[slot.id]) return;
    setSelectedToken(null);
    setDragToken(null);

    if (chosen === slot.expected) {
      const nextPlaced = { ...placed, [slot.id]: chosen };
      setPlaced(nextPlaced);
      setFeedback({
        ok: true,
        text: `✅ Locked in! ${slot.label}${slot.label.endsWith('=') ? ' ' : ''}${chosen} (${slot.clue}).`
      });
      if (Object.keys(nextPlaced).length === round.slots.length) {
        setSolvedRounds(prev => ({ ...prev, [round.id]: true }));
        onCheer?.(`Awesome! Level ${roundIdx + 1} set slots complete!`);
      } else {
        onCheer?.('Great match!');
      }
    } else {
      setFeedback({
        ok: false,
        text: `Not quite! ${chosen} doesn't match "${slot.clue}". Try another slot!`
      });
      onEncourage?.('Check the clue on the slot and try again!');
    }
  };

  const changeRound = (nextIdx) => {
    setRoundIdx(nextIdx);
    setPlaced({});
    setSelectedToken(null);
    setDragToken(null);
    setFeedback(null);
    setShowHint(false);
  };

  const resetCurrent = () => {
    setPlaced({});
    setSelectedToken(null);
    setDragToken(null);
    setFeedback(null);
  };

  const previewLines = round.slots.map(s => {
    const sep = s.label.endsWith('=') ? ' ' : '';
    return placed[s.id] ? `${s.label}${sep}${placed[s.id]}` : `${s.label}${sep}___`;
  });

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Round Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-cyan-300">{round.level}</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{round.title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {SET_OP_ROUNDS.map((r, i) => (
            <button
              key={r.id}
              onClick={() => changeRound(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer transition ${
                i === roundIdx
                  ? 'bg-amber-400 text-slate-950'
                  : solvedRounds[r.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              L{i + 1}{solvedRounds[r.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Token Bank */}
      <div className="bg-[#120729] border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2">
        <span className="text-xs font-extrabold text-slate-300 text-center">
          {remainingTokens.length > 0
            ? 'Drag a Python set card into its matching slot below (or tap card, then tap slot):'
            : '🎉 All slots packed! Inspect your Python set code below:'}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2.5 min-h-[44px]">
          {remainingTokens.map(token => {
            const isPicked = selectedToken === token;
            return (
              <button
                key={token}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', token);
                  setDragToken(token);
                }}
                onDragEnd={() => setDragToken(null)}
                onClick={() => setSelectedToken(isPicked ? null : token)}
                className={`font-mono font-extrabold text-xs sm:text-sm px-3.5 py-2 rounded-xl border-2 cursor-grab active:cursor-grabbing transition select-none min-h-[40px] ${
                  isPicked
                    ? 'bg-amber-400 text-slate-950 border-white scale-105 shadow-[0_0_16px_rgba(250,204,21,0.7)]'
                    : 'bg-[#1e1244] text-cyan-200 border-cyan-400/50 hover:border-cyan-300 hover:scale-105'
                }`}
              >
                {token}
              </button>
            );
          })}
        </div>
      </div>

      {/* Target Slots */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {round.slots.map(slot => {
          const val = placed[slot.id];
          return (
            <div
              key={slot.id}
              onDragOver={e => e.preventDefault()}
              onDrop={e => {
                e.preventDefault();
                const dt = e.dataTransfer?.getData('text/plain');
                tryPlace(slot, dt || dragToken);
              }}
              onClick={() => selectedToken && tryPlace(slot, selectedToken)}
              className={`rounded-2xl border-2 p-3 flex flex-col justify-between gap-2 transition-all min-h-[92px] ${
                val
                  ? 'bg-[#16103c] border-emerald-400/70 shadow-[0_0_18px_rgba(52,211,153,0.28)]'
                  : selectedToken || dragToken
                    ? 'bg-[#1a1040] border-dashed border-cyan-300 cursor-pointer hover:bg-[#231654]'
                    : 'bg-[#100826] border-dashed border-purple-400/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="bg-amber-400 text-slate-950 font-mono font-extrabold text-xs px-2.5 py-0.5 rounded-full">
                  🫧 {slot.label}
                </span>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/40">
                  {slot.badge}
                </span>
              </div>

              <span className="text-xs font-bold text-slate-300 leading-tight">{slot.clue}</span>

              <div className="mt-1">
                {val ? (
                  <span className="font-mono font-extrabold text-sm sm:text-base text-emerald-300">
                    {val}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-slate-400 italic">
                    Drop matching expression here…
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <CodeBox
        lines={previewLines}
        output={allSolved ? '✅ All set expressions verified in Byte’s Lab!' : null}
        title="set_slots.py"
        compact
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHint(h => {
              const next = !h;
              onHintToggle?.(next);
              return next;
            })}
            className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
          >
            💡 {showHint ? 'Hide Hint' : 'Hint'}
          </button>

          {usedTokens.length > 0 && (
            <button
              onClick={resetCurrent}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 font-display font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
            >
              🔄 Reset
            </button>
          )}
        </div>

        {allSolved && roundIdx < SET_OP_ROUNDS.length - 1 && (
          <button
            onClick={() => changeRound(roundIdx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Level →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {round.hint}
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
