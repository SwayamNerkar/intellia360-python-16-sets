import { PRACTICE_QUESTION_BANK } from './practiceBank.js';

export { PRACTICE_QUESTION_BANK };

/* =========================================================================
   PYTHON SETS DATA & QUESTION GENERATOR (GRADE 5 — BYTE'S SIGNUP LAB)
   Covers: Sets {...}, Unique Items, Empty set() vs {}, Unordered/No Indexing,
           .add(), .discard()/.remove(), Union (|), Intersection (&), Difference (-)
   ========================================================================= */

export const STORY_SLIDES = [
  {
    id: 1,
    title: "Byte's Signup Lab Overload!",
    audioKey: "story_1",
    sceneEmoji: "🤖📋",
    sceneTag: "LAB LOG 01 · SIGNUP CHAOS",
    sceneBadge: '{"Ada", "Byte", "Leo"}',
    sceneSub: "Too many duplicate signups crashed the club roster!",
    body: "Welcome to Byte's Signup Lab! Students keep clicking 'Join Robotics' twice, filling the list with duplicates. Byte needs a Python set—a special container that automatically keeps only unique items!",
    quote: "A Python set stores UNIQUE items—duplicates vanish automatically!",
    bubble: "Whoa! Why did Ada sign up 3 times? Let's switch to a Python set!",
    codePeek: [
      'signups = {"Ada", "Byte", "Ada", "Leo"}',
      'print(len(signups))  # 3 unique members!'
    ]
  },
  {
    id: 2,
    title: "Curly Braces { } & Auto-Deduplication",
    audioKey: "story_2",
    sceneEmoji: "🫧✨",
    sceneTag: "POD 01 · UNIQUE ITEMS",
    sceneBadge: "No Duplicates Allowed",
    sceneSub: "Curly braces { } pack unique items into a set",
    body: "To create a set with items, wrap them in curly braces { } separated by commas. If you drop 'Ada' in twice, Python keeps just one 'Ada'. That makes sets perfect for guest lists, tags, and club rosters!",
    quote: '{"Ada", "Byte", "Ada"}  →  {"Ada", "Byte"}',
    bubble: "Think of a set as a VIP badge scanner—each person gets only ONE badge!",
    codePeek: [
      'badges = {"Gold", "Silver", "Gold"}',
      'print(badges)  # {"Gold", "Silver"}'
    ],
    interactiveTest: {
      prompt: "Quick Check! How many items are in {'Ada', 'Byte', 'Ada', 'Zara'}?",
      options: [
        { label: "4 items", valid: false, msg: "❌ Look closer! 'Ada' appears twice, so the duplicate vanishes." },
        { label: "3 items", valid: true, msg: "✅ Spot on! Sets automatically remove duplicates, leaving 3 unique names." },
        { label: "2 items", valid: false, msg: "❌ Not quite—'Ada', 'Byte', and 'Zara' are 3 distinct names." }
      ]
    }
  },
  {
    id: 3,
    title: "The Empty set() Trap vs { }",
    audioKey: "story_3",
    sceneEmoji: "⚠️🕳️",
    sceneTag: "POD 02 · EMPTY SET TRAP",
    sceneBadge: "set() ≠ {}",
    sceneSub: "Empty curly braces {} make a dictionary, not a set!",
    body: "Careful! In Python, empty curly braces {} create an empty dictionary (dict), NOT a set! Whenever Byte starts an empty signup roster, he must write set() with parentheses.",
    quote: "set() = empty set   |   {} = empty dict!",
    bubble: "Always use set() for an empty set—{} is a sneaky dictionary trap!",
    codePeek: [
      "empty_club = set()   # type is set",
      "not_a_set = {}       # type is dict!"
    ],
    interactiveTest: {
      prompt: "Trap Check! Which line creates a brand-new EMPTY set?",
      options: [
        { label: "club = {}", valid: false, msg: "❌ Trap! {} creates an empty dict (dictionary), not a set." },
        { label: "club = set()", valid: true, msg: "✅ Correct! set() creates an empty Python set." },
        { label: "club = []", valid: false, msg: "❌ [] creates an empty list, not a set." }
      ]
    }
  },
  {
    id: 4,
    title: "Unordered & No Indexing (No [0]!)",
    audioKey: "story_4",
    sceneEmoji: "🎲🚫",
    sceneTag: "POD 03 · UNORDERED",
    sceneBadge: "Use 'in', Not [0]!",
    sceneSub: "Sets have no fixed order, so club[0] raises a TypeError",
    body: "Unlike lists, sets do NOT keep items in a numbered line! There is no first item or index [0]. Trying club[0] crashes with a TypeError. Instead, use 'Ada' in club to check membership super fast!",
    quote: "'Ada' in club  →  True   |   club[0]  →  TypeError!",
    bubble: "Sets are like a floating bubble jar—no slot #0, just instant 'in' checks!",
    codePeek: [
      'club = {"Ada", "Byte", "Leo"}',
      'print("Byte" in club)  # True',
      '# club[0] -> TypeError: not subscriptable!'
    ]
  },
  {
    id: 5,
    title: "Adding & Removing: .add(), .discard(), .remove()",
    audioKey: "story_5",
    sceneEmoji: "➕🧹",
    sceneTag: "POD 04 · MUTABLE SETS",
    sceneBadge: ".add() / .discard() / .remove()",
    sceneSub: "Update rosters safely as students join or leave",
    body: "Sets can grow and shrink! Use .add('Nova') to add a new member. To remove someone, .remove('Leo') deletes them—but crashes with a KeyError if they aren't there! Safer choice: .discard('Leo') never crashes.",
    quote: ".discard(x) = safe remove   |   .remove(x) = KeyError if missing!",
    bubble: "When in doubt, .discard() keeps Byte's lab crash-free!",
    codePeek: [
      'club = {"Ada", "Byte"}',
      'club.add("Nova")',
      'club.discard("Ghost")  # No crash!',
      'club.remove("Ada")     # Removes Ada'
    ],
    interactiveTest: {
      prompt: "Safety Check! 'Ghost' is NOT in club. Which method avoids a KeyError?",
      options: [
        { label: 'club.remove("Ghost")', valid: false, msg: "❌ Boom! .remove() raises a KeyError when the item is missing." },
        { label: 'club.discard("Ghost")', valid: true, msg: "✅ Safe! .discard() quietly does nothing if the item isn't in the set." }
      ]
    }
  },
  {
    id: 6,
    title: "Union ( | ): Combine Two Clubs!",
    audioKey: "story_6",
    sceneEmoji: "🤝🌐",
    sceneTag: "POD 05 · UNION ( | )",
    sceneBadge: "a | b  (All Unique Members)",
    sceneSub: "Merge Robotics and Coding into one duplicate-free roster",
    body: "Byte runs two clubs: robotics and coding. To get EVERY student in either club without counting anyone twice, use the pipe symbol | (Union)! Python merges both sets and keeps each name once.",
    quote: "robotics | coding  =  everyone in Robotics OR Coding",
    bubble: "The pipe | brings both clubs together—still zero duplicates!",
    codePeek: [
      'robotics = {"Ada", "Byte"}',
      'coding = {"Byte", "Leo"}',
      'all_kids = robotics | coding',
      '# {"Ada", "Byte", "Leo"}'
    ]
  },
  {
    id: 7,
    title: "Intersection ( & ) & Difference ( - )",
    audioKey: "story_7",
    sceneEmoji: "🎯✂️",
    sceneTag: "POD 06 · OVERLAP & DIFF",
    sceneBadge: "a & b  |  a - b",
    sceneSub: "Find students in BOTH clubs (&) or ONLY one club (-)",
    body: "Need students who joined BOTH clubs? Use & (Intersection) to find the overlap! Need students in Robotics who are NOT in Coding? Use - (Difference) to subtract the second set.",
    quote: "a & b = in BOTH sets   |   a - b = in a, NOT in b",
    bubble: "Think: & is the shared middle of a Venn diagram, and - subtracts!",
    codePeek: [
      'robotics = {"Ada", "Byte"}',
      'coding = {"Byte", "Leo"}',
      'both = robotics & coding   # {"Byte"}',
      'only_rob = robotics - coding  # {"Ada"}'
    ]
  },
  {
    id: 8,
    title: "Byte's Signup Lab Is Online! Let's Experiment!",
    audioKey: "story_8",
    sceneEmoji: "🧪🚀",
    sceneTag: "LAB READY · 3 STATIONS",
    sceneBadge: "6 Interactive Set Labs",
    sceneSub: "Step into Byte's Simulation Stations to build, sort, and debug!",
    body: "Awesome! You've unlocked the secrets of Python sets: unique items, set(), .add(), .discard()/.remove(), and | & - math. Now enter Byte's 3 Simulation Stations with 6 interactive labs!",
    quote: "6 Hands-On Set Labs Wait Inside the Simulation Station!",
    bubble: "Let's build live club rosters and squash set bugs together!"
  }
];

/* =========================================================================
   ACTIVITY 1: SET OPERATION SLOT CHALLENGE (4 Progressive Rounds)
   ========================================================================= */
export const SET_OP_ROUNDS = [
  {
    id: 1,
    level: "Level 1 · Starter",
    title: "Set Basics & Empty Sets",
    hint: "Use set() for an empty set (not {}), curly braces { } for items, and len() to count unique members.",
    tokens: ['set()', '{"Ada", "Byte"}', 'len(club)', '"Ada" in club'],
    slots: [
      { id: "empty", label: "empty_club =", clue: "Create an empty set safely", expected: 'set()', badge: "Empty Set" },
      { id: "team", label: "club =", clue: "Pack Ada and Byte into a set", expected: '{"Ada", "Byte"}', badge: "Set Literal" },
      { id: "count", label: "total =", clue: "Count unique members in club", expected: 'len(club)', badge: "Size" },
      { id: "check", label: "has_ada =", clue: "Check if Ada is in club", expected: '"Ada" in club', badge: "Membership" }
    ]
  },
  {
    id: 2,
    level: "Level 2 · Mutators",
    title: "Add, Discard & Remove",
    hint: ".add() inserts a new item, .discard() removes safely without crashing, and .remove() deletes or raises KeyError.",
    tokens: ['.add("Nova")', '.discard("Ghost")', '.remove("Ada")', '.clear()'],
    slots: [
      { id: "add", label: "club", clue: "Add 'Nova' to the set", expected: '.add("Nova")', badge: "Insert" },
      { id: "disc", label: "club", clue: "Safely remove 'Ghost' even if missing", expected: '.discard("Ghost")', badge: "Safe Remove" },
      { id: "rem", label: "club", clue: "Remove 'Ada' (must exist)", expected: '.remove("Ada")', badge: "Strict Remove" },
      { id: "clr", label: "club", clue: "Empty out every member at once", expected: '.clear()', badge: "Wipe Set" }
    ]
  },
  {
    id: 3,
    level: "Level 3 · Set Math",
    title: "Union, Intersection & Difference",
    hint: "Use | to combine both sets, & for items in BOTH, - for items ONLY in the first set, and ^ for items in one or the other (not both).",
    tokens: ["a | b", "a & b", "a - b", "a ^ b"],
    slots: [
      { id: "union", label: "everyone =", clue: "All unique members from a or b", expected: "a | b", badge: "Union" },
      { id: "inter", label: "both_clubs =", clue: "Members in BOTH a and b", expected: "a & b", badge: "Intersection" },
      { id: "diff", label: "only_a =", clue: "Members in a, NOT in b", expected: "a - b", badge: "Difference" },
      { id: "sym", label: "only_one =", clue: "In a or b, but NOT both", expected: "a ^ b", badge: "Sym. Diff" }
    ]
  },
  {
    id: 4,
    level: "Level 4 · Pro Lab",
    title: "Convert & Compare Sets",
    hint: "set(my_list) removes duplicates from a list! .issubset() checks if every item is inside another set.",
    tokens: ["set(names)", "b - a", "a.issubset(b)", "a.isdisjoint(b)"],
    slots: [
      { id: "dedup", label: "unique_names =", clue: "Remove duplicates from a list", expected: "set(names)", badge: "Deduplicate" },
      { id: "onlyb", label: "only_b =", clue: "Members in b, NOT in a", expected: "b - a", badge: "Difference" },
      { id: "sub", label: "all_in_b =", clue: "Check if every item in a is in b", expected: "a.issubset(b)", badge: "Subset" },
      { id: "disj", label: "no_overlap =", clue: "True if a and b share 0 items", expected: "a.isdisjoint(b)", badge: "Disjoint" }
    ]
  }
];

/* =========================================================================
   ACTIVITY 2: LIVE CLUB SIGNUP BUILDER
   ========================================================================= */
export const CLUB_STUDENTS = ["Ada", "Byte", "Leo", "Zara", "Nova", "Kai", "Mia"];

/* =========================================================================
   ACTIVITY 3: SET vs LIST vs DICT SORTER
   ========================================================================= */
export const SORT_COLLECTION_ITEMS = [
  { id: 1, code: '{"Ada", "Byte"}', type: "set", why: "Curly braces with single values (no colons) create a set!" },
  { id: 2, code: 'set()', type: "set", why: "set() is the official way to create an empty set." },
  { id: 3, code: '["Ada", "Ada", "Byte"]', type: "list", why: "Square brackets [ ] create an ordered list that allows duplicates." },
  { id: 4, code: '{}', type: "dict", why: "Empty curly braces {} create an empty dictionary (dict), NOT a set!" },
  { id: 5, code: '{"Ada": 10, "Byte": 12}', type: "dict", why: "Key: value pairs with colons inside { } create a dictionary." },
  { id: 6, code: '{1, 2, 3, 4}', type: "set", why: "Unique numbers inside { } with no colons make a set." },
  { id: 7, code: '[]', type: "list", why: "Empty square brackets [] create an empty list." },
  { id: 8, code: 'set("PYTHON")', type: "set", why: "Calling set() on a string makes a set of its unique characters!" },
  { id: 9, code: '{"club": "Robotics"}', type: "dict", why: "Has a colon key: value pair, so it is a dictionary." },
  { id: 10, code: '[10, 20, 30]', type: "list", why: "Items inside square brackets [ ] form a list." }
];

/* =========================================================================
   ACTIVITY 4: SET CLUE DETECTIVE
   ========================================================================= */
export const SET_DETECTIVE_CASES = [
  {
    id: 1,
    clueTitle: "Case #1: Duplicate Badge Mystery",
    codeLines: [
      'signups = {"Ada", "Byte", "Ada", "Leo", "Byte"}',
      "print(len(signups))"
    ],
    question: "What number will Byte's screen print?",
    options: ["3", "5", "2", "Error"],
    correctIndex: 0,
    hint: "Sets automatically delete duplicates—count only the distinct names!",
    explanation: "Ada and Byte each appear twice, so the set stores {'Ada', 'Byte', 'Leo'} — length 3."
  },
  {
    id: 2,
    clueTitle: "Case #2: The Empty Braces Disguise",
    codeLines: [
      "mystery = {}",
      "print(type(mystery))"
    ],
    question: "What type does Python report for {}?",
    options: ["<class 'dict'>", "<class 'set'>", "<class 'list'>", "<class 'tuple'>"],
    correctIndex: 0,
    hint: "Remember the Empty Set Trap! Empty { } belongs to another Python type.",
    explanation: "Empty curly braces {} always create a dict. You must use set() for an empty set."
  },
  {
    id: 3,
    clueTitle: "Case #3: Two-Club Overlap",
    codeLines: [
      'rob = {"Ada", "Byte", "Zara"}',
      'code = {"Byte", "Leo", "Zara"}',
      "print(rob & code)"
    ],
    question: "Which members appear in rob & code?",
    options: ['{"Byte", "Zara"}', '{"Ada", "Leo"}', '{"Ada", "Byte", "Zara", "Leo"}', 'set()'],
    correctIndex: 0,
    hint: "The & operator (Intersection) keeps only names found in BOTH sets.",
    explanation: "'Byte' and 'Zara' are in both rob and code, so rob & code is {'Byte', 'Zara'}."
  },
  {
    id: 4,
    clueTitle: "Case #4: Only Robotics!",
    codeLines: [
      'rob = {"Ada", "Byte", "Zara"}',
      'code = {"Byte", "Leo", "Zara"}',
      "print(rob - code)"
    ],
    question: "What is the result of rob - code?",
    options: ['{"Ada"}', '{"Leo"}', '{"Byte", "Zara"}', '{"Ada", "Leo"}'],
    correctIndex: 0,
    hint: "rob - code starts with rob and removes anyone who is also in code.",
    explanation: "Byte and Zara are in code, so subtracting code leaves only {'Ada'}."
  },
  {
    id: 5,
    clueTitle: "Case #5: Safe vs Strict Removal",
    codeLines: [
      'team = {"Ada", "Byte"}',
      'team.discard("Nova")',
      'print(len(team))'
    ],
    question: "What happens when .discard('Nova') runs?",
    options: ["Prints 2 (no error)", "KeyError crash", "Prints 1", "Prints 3"],
    correctIndex: 0,
    hint: ".discard() is the crash-proof way to remove an item that might be missing.",
    explanation: ".discard('Nova') sees 'Nova' is not in team and does nothing, so len(team) stays 2."
  },
  {
    id: 6,
    clueTitle: "Case #6: Letter Set Puzzle",
    codeLines: [
      'letters = set("BEEPER")',
      "print(len(letters))"
    ],
    question: "How many unique letters are in set('BEEPER')?",
    options: ["4", "6", "3", "5"],
    correctIndex: 0,
    hint: "List the unique letters in B-E-E-P-E-R without repeating E!",
    explanation: "The unique letters in 'BEEPER' are B, E, P, and R — that's 4 unique characters."
  }
];

/* =========================================================================
   ACTIVITY 5: FIX THE SET BUG
   ========================================================================= */
export const FIX_SET_BUGS = [
  {
    id: 1,
    title: "Bug #1: Empty Set Trap",
    buggyCode: [
      "signups = {}",
      'signups.add("Byte")  # AttributeError!'
    ],
    errorMsg: "AttributeError: 'dict' object has no attribute 'add'",
    question: "How do you fix line 1 so signups is a real empty set?",
    options: [
      "signups = set()",
      "signups = []",
      "signups = ( )",
      "signups = {None}"
    ],
    correctIndex: 0,
    hint: "Dicts don't have .add()! Use the set() constructor for an empty set.",
    explanation: "Changing {} to set() creates a true empty set that supports .add()."
  },
  {
    id: 2,
    title: "Bug #2: Indexing a Set",
    buggyCode: [
      'club = {"Ada", "Byte", "Leo"}',
      "first = club[0]  # TypeError!"
    ],
    errorMsg: "TypeError: 'set' object is not subscriptable",
    question: "Sets have no [0] index! How should Byte check if 'Ada' is in club?",
    options: [
      'has_ada = "Ada" in club',
      "first = club(0)",
      "first = club.index(0)",
      "first = club[-1]"
    ],
    correctIndex: 0,
    hint: "Use the 'in' keyword to test if a member is inside a set.",
    explanation: "Sets are unordered so [0] fails. Use '\"Ada\" in club' to check membership."
  },
  {
    id: 3,
    title: "Bug #3: Missing Item Crash",
    buggyCode: [
      'club = {"Ada", "Byte"}',
      'club.remove("Zara")  # KeyError!'
    ],
    errorMsg: "KeyError: 'Zara'",
    question: "Which fix removes 'Zara' if present, without crashing if missing?",
    options: [
      'club.discard("Zara")',
      'club.delete("Zara")',
      'club.pop("Zara")',
      'club.minus("Zara")'
    ],
    correctIndex: 0,
    hint: "There is a safe twin of .remove() that never raises a KeyError.",
    explanation: ".discard('Zara') safely removes 'Zara' if found, and does nothing if missing."
  },
  {
    id: 4,
    title: "Bug #4: Unhashable List Inside Set",
    buggyCode: [
      'groups = {["Ada", "Byte"], "Solo"}',
      "# TypeError: unhashable type: 'list'"
    ],
    errorMsg: "TypeError: unhashable type: 'list'",
    question: "Sets cannot hold mutable lists! Which item CAN go inside a set?",
    options: [
      'groups = {("Ada", "Byte"), "Solo"}',
      'groups = {["Ada"], ["Byte"]}',
      'groups = {{"Ada"}, "Solo"}',
      'groups = {[{"Ada": 1}]}'
    ],
    correctIndex: 0,
    hint: "Tuples (...) are immutable and hashable, so sets can store them!",
    explanation: "Lists and sets are mutable (unhashable), but tuples like ('Ada', 'Byte') can live inside a set."
  },
  {
    id: 5,
    title: "Bug #5: Wrong Union Symbol",
    buggyCode: [
      'a = {"Ada", "Byte"}',
      'b = {"Byte", "Leo"}',
      "both_all = a + b  # TypeError!"
    ],
    errorMsg: "TypeError: unsupported operand type(s) for +: 'set' and 'set'",
    question: "Sets don't use + to combine! Which operator creates the union?",
    options: [
      "both_all = a | b",
      "both_all = a * b",
      "both_all = a / b",
      "both_all = a == b"
    ],
    correctIndex: 0,
    hint: "Use the vertical pipe | for set union.",
    explanation: "Python sets use | (union) instead of + to combine all unique items from both sets."
  }
];

/* =========================================================================
   ACTIVITY 6: GUESS THE SET OUTPUT
   ========================================================================= */
export const GUESS_SET_OUTPUTS = [
  {
    id: 1,
    title: "Trace #1: Adding Duplicates",
    codeLines: [
      'club = {"Ada", "Byte"}',
      'club.add("Ada")',
      'club.add("Nova")',
      "print(len(club))"
    ],
    options: ["3", "4", "2", "Error"],
    correctIndex: 0,
    hint: "Adding 'Ada' when 'Ada' is already in the set changes nothing!",
    explanation: "{'Ada', 'Byte'} + 'Ada' (ignored) + 'Nova' = 3 unique members."
  },
  {
    id: 2,
    title: "Trace #2: Union Size",
    codeLines: [
      "a = {1, 2, 3}",
      "b = {3, 4, 5}",
      "print(len(a | b))"
    ],
    options: ["5", "6", "1", "3"],
    correctIndex: 0,
    hint: "3 is in both sets, so in the union it is counted only once!",
    explanation: "a | b is {1, 2, 3, 4, 5}, which has 5 unique numbers."
  },
  {
    id: 3,
    title: "Trace #3: Intersection Check",
    codeLines: [
      "a = {10, 20, 30}",
      "b = {20, 40}",
      "print(a & b)"
    ],
    options: ["{20}", "{10, 30}", "{10, 20, 30, 40}", "{40}"],
    correctIndex: 0,
    hint: "Which number is inside BOTH a and b?",
    explanation: "Only 20 appears in both a and b, so a & b is {20}."
  },
  {
    id: 4,
    title: "Trace #4: Difference & Membership",
    codeLines: [
      'rob = {"Ada", "Byte", "Leo"}',
      'art = {"Leo", "Zara"}',
      'only_rob = rob - art',
      'print("Leo" in only_rob)'
    ],
    options: ["False", "True", '{"Ada", "Byte"}', "Error"],
    correctIndex: 0,
    hint: "rob - art removes anyone who is in art. Is 'Leo' in art?",
    explanation: "Since 'Leo' is in art, rob - art removes 'Leo', leaving {'Ada', 'Byte'}. So 'Leo' in only_rob is False."
  },
  {
    id: 5,
    title: "Trace #5: Remove Then Clear",
    codeLines: [
      "nums = {5, 10, 15}",
      "nums.remove(10)",
      "nums.clear()",
      "print(nums)"
    ],
    options: ["set()", "{}", "[]", "{5, 15}"],
    correctIndex: 0,
    hint: "How does Python print an empty set?",
    explanation: "After .clear(), the set is empty, and Python prints an empty set as set()."
  }
];

/* =========================================================================
   PRACTICE WORLDS (10 Themed Galaxy Coding Worlds)
   ========================================================================= */
export const PRACTICE_WORLDS = [
  { id: 0, name: "Unique Club Basics", icon: "🫧", range: "Q1–10", difficulty: 1, focus: "basics" },
  { id: 1, name: "Empty set() Bay", icon: "🕳️", range: "Q11–20", difficulty: 1, focus: "empty" },
  { id: 2, name: "Membership & Order", icon: "🔎", range: "Q21–30", difficulty: 1, focus: "membership" },
  { id: 3, name: "Add & Update Dock", icon: "➕", range: "Q31–40", difficulty: 2, focus: "add" },
  { id: 4, name: "Discard vs Remove", icon: "🧹", range: "Q41–50", difficulty: 2, focus: "remove" },
  { id: 5, name: "Union Bridge ( | )", icon: "🤝", range: "Q51–60", difficulty: 2, focus: "union" },
  { id: 6, name: "Overlap & Diff (& -)", icon: "🎯", range: "Q61–70", difficulty: 2, focus: "inter_diff" },
  { id: 7, name: "Set vs List vs Dict", icon: "🗂️", range: "Q71–80", difficulty: 3, focus: "compare" },
  { id: 8, name: "Bug Squash Arena", icon: "🐞", range: "Q81–90", difficulty: 3, focus: "debug" },
  { id: 9, name: "Byte's Master Citadel", icon: "🤖", range: "Q91–100", difficulty: 3, focus: "master" }
];

/**
 * Returns one of the 100 unique pre-authored questions for (worldIndex, qIndex),
 * shuffling answer order while keeping correctIndex and audio keys synchronized.
 */
export function makeQuestion(worldIndex = 0, qIndex = 0) {
  const world = PRACTICE_WORLDS[worldIndex] || PRACTICE_WORLDS[0];
  const worldBank = PRACTICE_QUESTION_BANK[worldIndex] || PRACTICE_QUESTION_BANK[0];
  const item = worldBank[qIndex % worldBank.length];

  const correctAnswer = item.options[item.correctIndex];
  const shuffledOptions = [...item.options];
  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
  }

  return {
    ...item,
    world,
    options: shuffledOptions,
    correctIndex: shuffledOptions.indexOf(correctAnswer)
  };
}
