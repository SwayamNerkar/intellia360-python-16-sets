import React, { useState } from 'react';
import { CLUB_STUDENTS } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function ClubSignupBuilder({ onCheer, onEncourage, onHintToggle }) {
  const [robotics, setRobotics] = useState(['Ada', 'Byte']);
  const [coding, setCoding] = useState(['Byte', 'Leo']);
  const [activeClub, setActiveClub] = useState('robotics');
  const [opView, setOpView] = useState('union');
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const targetList = activeClub === 'robotics' ? robotics : coding;
  const setTargetList = activeClub === 'robotics' ? setRobotics : setCoding;
  const clubLabel = activeClub === 'robotics' ? 'robotics' : 'coding';

  const handleAdd = (name) => {
    if (targetList.includes(name)) {
      setFeedback({
        ok: true,
        text: `🫧 ${clubLabel}.add("${name}") ran! "${name}" is already in the set, so Python kept just ONE copy (zero duplicates!).`
      });
      onCheer?.('No duplicate added!');
    } else {
      setTargetList(prev => [...prev, name]);
      setFeedback({
        ok: true,
        text: `✅ ${clubLabel}.add("${name}") added "${name}" to the ${clubLabel} set!`
      });
      onCheer?.(`Added ${name}!`);
    }
  };

  const handleDiscard = (name) => {
    if (targetList.includes(name)) {
      setTargetList(prev => prev.filter(x => x !== name));
      setFeedback({
        ok: true,
        text: `🧹 ${clubLabel}.discard("${name}") removed "${name}" safely.`
      });
    } else {
      setFeedback({
        ok: true,
        text: `🛡️ ${clubLabel}.discard("${name}") saw "${name}" wasn't in the set and stayed crash-free!`
      });
    }
  };

  const handleRemove = (name) => {
    if (targetList.includes(name)) {
      setTargetList(prev => prev.filter(x => x !== name));
      setFeedback({
        ok: true,
        text: `✅ ${clubLabel}.remove("${name}") removed "${name}".`
      });
    } else {
      setFeedback({
        ok: false,
        text: `💥 KeyError: '${name}'! .remove() crashes when "${name}" is not in ${clubLabel}. Use .discard() to avoid crashes!`
      });
      onEncourage?.('Watch out for KeyError when using .remove() on a missing item!');
    }
  };

  const unionSet = Array.from(new Set([...robotics, ...coding]));
  const interSet = robotics.filter(x => coding.includes(x));
  const diffSet = robotics.filter(x => !coding.includes(x));

  const formatPySet = (arr) => arr.length === 0 ? 'set()' : `{${arr.map(x => `"${x}"`).join(', ')}}`;

  const activeResult =
    opView === 'union' ? unionSet : opView === 'inter' ? interSet : diffSet;
  const activeExpr =
    opView === 'union' ? 'robotics | coding' : opView === 'inter' ? 'robotics & coding' : 'robotics - coding';

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Target Club Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <span className="text-xs sm:text-sm font-extrabold text-slate-200">
          1. Pick a Club Set to Edit:
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveClub('robotics')}
            className={`px-3.5 py-1.5 rounded-xl font-mono text-xs sm:text-sm font-black cursor-pointer transition border ${
              activeClub === 'robotics'
                ? 'bg-cyan-400 text-slate-950 border-white'
                : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/20'
            }`}
          >
            🤖 robotics ({robotics.length})
          </button>
          <button
            onClick={() => setActiveClub('coding')}
            className={`px-3.5 py-1.5 rounded-xl font-mono text-xs sm:text-sm font-black cursor-pointer transition border ${
              activeClub === 'coding'
                ? 'bg-purple-400 text-slate-950 border-white'
                : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/20'
            }`}
          >
            💻 coding ({coding.length})
          </button>
        </div>
      </div>

      {/* Student Roster Controls */}
      <div className="bg-[#110728] border border-purple-400/30 rounded-2xl p-3 flex flex-col gap-2">
        <span className="text-xs font-extrabold text-slate-300">
          2. Test <code className="text-emerald-300">.add()</code>, <code className="text-amber-300">.discard()</code>, and <code className="text-rose-300">.remove()</code> on <code className="text-cyan-300">{clubLabel}</code>:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CLUB_STUDENTS.map(name => {
            const inClub = targetList.includes(name);
            return (
              <div
                key={name}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${
                  inClub ? 'bg-cyan-950/50 border-cyan-400/50' : 'bg-[#170b36] border-white/10'
                }`}
              >
                <span className="font-mono font-extrabold text-xs sm:text-sm text-white">
                  {inClub ? '🟢' : '⚪'} &quot;{name}&quot;
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleAdd(name)}
                    className="px-2 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/40 border border-emerald-400/50 text-emerald-200 font-mono text-[11px] font-bold cursor-pointer"
                  >
                    .add
                  </button>
                  <button
                    onClick={() => handleDiscard(name)}
                    className="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/40 border border-amber-400/50 text-amber-200 font-mono text-[11px] font-bold cursor-pointer"
                  >
                    .discard
                  </button>
                  <button
                    onClick={() => handleRemove(name)}
                    className="px-2 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/40 border border-rose-400/50 text-rose-200 font-mono text-[11px] font-bold cursor-pointer"
                  >
                    .remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Set Math Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-purple-400/30">
        <span className="text-xs font-extrabold text-slate-200">3. Compare Both Clubs:</span>
        <div className="flex items-center gap-1.5">
          {[
            { id: 'union', label: 'a | b (Union)' },
            { id: 'inter', label: 'a & b (Both)' },
            { id: 'diff', label: 'a - b (Only Robotics)' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setOpView(tab.id)}
              className={`px-3 py-1 rounded-lg font-mono text-xs font-black cursor-pointer transition ${
                opView === tab.id
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <CodeBox
        lines={[
          `robotics = ${formatPySet(robotics)}`,
          `coding = ${formatPySet(coding)}`,
          `result = ${activeExpr}`,
          `print(result)  # len: ${activeResult.length}`
        ]}
        output={formatPySet(activeResult)}
        title="signup_lab.py"
        compact
      />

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
          💡 Try clicking .add on someone already in the club—sets ignore duplicates! Try .remove on a missing student vs .discard to see the difference.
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
