import { PRACTICE_QUESTION_BANK } from '../data/practiceBank.js';

/* =========================================================================
   AUDIO MAP — Complete Mapping for All Phases, Simulation Guidance/Hints,
   and All 100 Practice Questions + 100 Hints (Byte's Signup Lab: Sets)
   ========================================================================= */

const BASE_AUDIO_ENTRIES = {
  wonder_1: {
    text: "At Byte's Signup Lab, students keep clicking Join Robotics twice! Why does empty curly braces NOT make an empty set, and how can Byte find students who joined BOTH Robotics and Coding?",
    style: "question",
    file: "/assets/audio/wonder_1.mp3"
  },
  story_1: {
    text: "Welcome to Byte's Signup Lab! Students keep clicking Join Robotics twice, filling the list with duplicates. Byte needs a Python set, a special container that automatically keeps only unique items!",
    style: "statement",
    file: "/assets/audio/story_1.mp3"
  },
  story_2: {
    text: "To create a set with items, wrap them in curly braces separated by commas. If you drop Ada in twice, Python keeps just one Ada!",
    style: "emphasis",
    file: "/assets/audio/story_2.mp3"
  },
  story_3: {
    text: "Careful! In Python, empty curly braces create an empty dictionary, not a set! Whenever Byte starts an empty signup roster, he must write set with parentheses.",
    style: "emphasis",
    file: "/assets/audio/story_3.mp3"
  },
  story_4: {
    text: "Unlike lists, sets do not keep items in a numbered line! Trying club zero crashes with a TypeError. Instead, use in to check membership super fast!",
    style: "emphasis",
    file: "/assets/audio/story_4.mp3"
  },
  story_5: {
    text: "Sets can grow and shrink! Use dot add to insert a new member. To remove someone, dot remove crashes with a KeyError if they are missing, while dot discard safely ignores missing items.",
    style: "emphasis",
    file: "/assets/audio/story_5.mp3"
  },
  story_6: {
    text: "To get every student in either Robotics or Coding without counting anyone twice, use the pipe symbol for Union!",
    style: "encouragement",
    file: "/assets/audio/story_6.mp3"
  },
  story_7: {
    text: "Need students who joined BOTH clubs? Use the ampersand for Intersection! Need students in Robotics who are NOT in Coding? Use the minus sign for Difference!",
    style: "emphasis",
    file: "/assets/audio/story_7.mp3"
  },
  story_8: {
    text: "Awesome! You unlocked the secrets of Python sets. Now enter Byte's three Simulation Stations with six interactive labs!",
    style: "celebration",
    file: "/assets/audio/story_8.mp3"
  },

  // Simulation Guidance for all 6 Activities
  sim_act_slot: {
    text: "Set Operation Slot Challenge! Drag or tap each Python set expression card into its matching lab slot.",
    style: "encouragement",
    file: "/assets/audio/sim_act_slot.mp3"
  },
  sim_act_builder: {
    text: "Live Club Signup Builder! Test dot add, dot discard, and dot remove on Robotics and Coding, and compare them with union, intersection, and difference.",
    style: "encouragement",
    file: "/assets/audio/sim_act_builder.mp3"
  },
  sim_act_sort: {
    text: "Set versus List versus Dict Sorter! Sort each Python snippet into the matching collection pod.",
    style: "encouragement",
    file: "/assets/audio/sim_act_sort.mp3"
  },
  sim_act_detective: {
    text: "Set Clue Detective! Inspect Byte's lab logs to deduce set lengths, types, and overlaps.",
    style: "encouragement",
    file: "/assets/audio/sim_act_detective.mp3"
  },
  sim_act_fix: {
    text: "Fix the Set Bug! Squash empty dictionary traps, zero indexing errors, and KeyError crashes.",
    style: "encouragement",
    file: "/assets/audio/sim_act_fix.mp3"
  },
  sim_act_output: {
    text: "Guess the Set Output! Trace set methods and union, intersection, and difference line by line to predict print!",
    style: "encouragement",
    file: "/assets/audio/sim_act_output.mp3"
  },

  // Simulation Hints
  sim_hint_slot: {
    text: "Use set with parentheses for an empty set, pipe for union, ampersand for overlap, and minus for difference.",
    style: "thinking",
    file: "/assets/audio/sim_hint_slot.mp3"
  },
  sim_hint_builder: {
    text: "Try clicking dot add on someone already in the club to see duplicates vanish, and compare dot remove versus dot discard on a missing student.",
    style: "thinking",
    file: "/assets/audio/sim_hint_builder.mp3"
  },
  sim_hint_sort: {
    text: "Square brackets make a list. Empty curly braces or key colon value pairs make a dict. Curly braces with single items or set() make a set!",
    style: "thinking",
    file: "/assets/audio/sim_hint_sort.mp3"
  },
  sim_hint_detective: {
    text: "Count only unique items in a set, remember empty braces make a dict, and check which items appear in both sets for intersection.",
    style: "thinking",
    file: "/assets/audio/sim_hint_detective.mp3"
  },
  sim_hint_fix: {
    text: "Look at the error message: AttributeError on empty braces means use set(), TypeError on bracket zero means use in, and KeyError means use dot discard!",
    style: "thinking",
    file: "/assets/audio/sim_hint_fix.mp3"
  },
  sim_hint_output: {
    text: "Follow each line carefully, ignoring duplicate additions and checking which items survive union, intersection, or difference.",
    style: "thinking",
    file: "/assets/audio/sim_hint_output.mp3"
  },

  // Reflect & Celebrate
  reflect_1: {
    text: "Awesome work in Byte's Signup Lab! Tell Byte how a Python set differs from a list, and what union, intersection, and difference do.",
    style: "encouragement",
    file: "/assets/audio/reflect_1.mp3"
  },
  celebrate_1: {
    text: "Congratulations! Byte's Signup Lab is running at one hundred percent, and you are officially a Python Sets Master!",
    style: "celebration",
    file: "/assets/audio/celebrate_1.mp3"
  },

  // Quick Cues
  cue_correct: {
    text: "Awesome! Spot on!",
    style: "celebration",
    file: "/assets/audio/cue_correct.mp3"
  },
  cue_try_again: {
    text: "Not quite! Give it another try!",
    style: "encouragement",
    file: "/assets/audio/cue_try_again.mp3"
  }
};

const QUESTION_AUDIO_ENTRIES = {};
PRACTICE_QUESTION_BANK.forEach((worldArr) => {
  worldArr.forEach((q) => {
    QUESTION_AUDIO_ENTRIES[q.audioKey] = {
      text: q.spokenPrompt,
      style: "question",
      file: `/assets/audio/${q.audioKey}.mp3`
    };
    QUESTION_AUDIO_ENTRIES[q.hintAudioKey] = {
      text: `Hint: ${q.spokenHint}`,
      style: "thinking",
      file: `/assets/audio/${q.hintAudioKey}.mp3`
    };
  });
});

export const AUDIO_MAP = {
  ...BASE_AUDIO_ENTRIES,
  ...QUESTION_AUDIO_ENTRIES
};
