/* =========================================================================
   100 DISTINCT GRADE 5 PYTHON SETS QUESTIONS (10 WORLDS x 10 UNIQUE QUESTIONS)
   Theme: Byte's Signup Lab
   Difficulty: Easy (W1-W3) -> Medium (W4-W7) -> Hard (W8-W10)
   ========================================================================= */

export function toSpokenPython(text) {
  return String(text)
    .replace(/\bset\(\)/g, 'empty set')
    .replace(/\blen\(([^)]*)\)/g, 'length of $1')
    .replace(/\bprint\(([^)]*)\)/g, 'print $1')
    .replace(/\btype\(([^)]*)\)/g, 'type of $1')
    .replace(/\|/g, ' union ')
    .replace(/&/g, ' intersection ')
    .replace(/\^/g, ' symmetric difference ')
    .replace(/==/g, 'double equals')
    .replace(/=/g, ' equals ')
    .replace(/\s+/g, ' ')
    .trim();
}

const RAW_WORLDS_QUESTIONS = [
  // ================= WORLD 0 (EASY): UNIQUE CLUB BASICS =================
  [
    {
      prompt: "What is the superpower of a Python set in Byte's Signup Lab?",
      hint: "Think about what happens when the same student signs up twice.",
      options: ["It keeps only unique items", "It sorts items alphabetically", "It numbers items from 0", "It saves items to a PDF"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte"}', dataType: "set", hideTypeBadge: true, codeLines: ['club = {"Ada", "Byte"}'] },
      explanation: "A Python set automatically removes duplicates so every item appears only once."
    },
    {
      prompt: "Which brackets are used to write a non-empty Python set?",
      hint: "Look at the symbols around Ada and Byte in Byte's code.",
      options: ["Curly braces { }", "Square brackets [ ]", "Angle brackets < >", "Double quotes \" \""],
      correctIndex: 0,
      diagramData: { varName: "team", valueDisplay: '{"Ada", "Leo"}', dataType: "set", codeLines: ['team = {"Ada", "Leo"}'] },
      explanation: "Non-empty sets are written with curly braces { } separated by commas."
    },
    {
      prompt: "How many items are stored in signups after this line runs?",
      hint: "Duplicates vanish inside a set! Count only the unique names.",
      options: ["3", "4", "2", "1"],
      correctIndex: 0,
      diagramData: { varName: "signups", valueDisplay: "len = ?", dataType: "set", codeLines: ['signups = {"Ada", "Byte", "Ada", "Leo"}', "print(len(signups))"] },
      explanation: "'Ada' appears twice, so Python keeps {'Ada', 'Byte', 'Leo'} — 3 unique items."
    },
    {
      prompt: "What does len({'A', 'B', 'A', 'B', 'C'}) return?",
      hint: "Count the distinct letters A, B, and C.",
      options: ["3", "5", "2", "6"],
      correctIndex: 0,
      diagramData: { varName: "letters", valueDisplay: "{'A', 'B', 'C'}", dataType: "set", codeLines: ["letters = {'A', 'B', 'A', 'B', 'C'}", "print(len(letters))"] },
      explanation: "Duplicates of 'A' and 'B' are removed, leaving 3 unique letters."
    },
    {
      prompt: "Which of these is a valid Python set of numbers?",
      hint: "Sets use curly braces { } with comma-separated values.",
      options: ["{10, 20, 30}", "[10, 20, 30]", "(10, 20, 30)", "<10, 20, 30>"],
      correctIndex: 0,
      diagramData: { varName: "nums", valueDisplay: "{10, 20, 30}", dataType: "set", codeLines: ["nums = {10, 20, 30}"] },
      explanation: "{10, 20, 30} uses curly braces with single values, creating a set."
    },
    {
      prompt: "If badge_ids = {7, 7, 7, 7}, how many items are in badge_ids?",
      hint: "A set never stores the same number more than once.",
      options: ["1", "4", "7", "0"],
      correctIndex: 0,
      diagramData: { varName: "badge_ids", valueDisplay: "{7}", dataType: "set", codeLines: ["badge_ids = {7, 7, 7, 7}", "print(len(badge_ids))"] },
      explanation: "All extra 7s are ignored, leaving just {7} with length 1."
    },
    {
      prompt: "Which Python function counts how many unique items are in a set?",
      hint: "It is short for 'length'.",
      options: ["len()", "count()", "size()", "total()"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte"}', dataType: "set", codeLines: ['club = {"Ada", "Byte"}', "print(len(club))"] },
      explanation: "len(club) returns the number of unique elements in the set."
    },
    {
      prompt: "Can a Python set hold both strings and integers at the same time?",
      hint: "Strings and integers are both hashable types.",
      options: ["Yes, e.g. {'Byte', 42}", "No, only strings", "No, only integers", "Only if sorted first"],
      correctIndex: 0,
      diagramData: { varName: "mix", valueDisplay: "{'Byte', 42}", dataType: "set", codeLines: ["mix = {'Byte', 42}"] },
      explanation: "A set can mix immutable types like strings, ints, floats, and Booleans."
    },
    {
      prompt: "Why is a set great for tracking website visitors?",
      hint: "Think about counting each person once even if they refresh the page.",
      options: ["Each visitor ID is counted once", "It plays sound effects", "It keeps exact click timestamps", "It creates animations"],
      correctIndex: 0,
      diagramData: { varName: "visitors", valueDisplay: "{101, 102}", dataType: "set", codeLines: ["visitors = {101, 102, 101}"] },
      explanation: "Sets automatically deduplicate repeated visitor IDs."
    },
    {
      prompt: "What happens when Python prints {'Ada', 'Ada', 'Byte'}?",
      hint: "Only one 'Ada' survives inside the set.",
      options: ["{'Ada', 'Byte'} (in any order)", "{'Ada', 'Ada', 'Byte'}", "['Ada', 'Byte']", "Error"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{'Ada', 'Byte'}", dataType: "set", codeLines: ["s = {'Ada', 'Ada', 'Byte'}", "print(s)"] },
      explanation: "The duplicate 'Ada' is removed, leaving {'Ada', 'Byte'}."
    }
  ],

  // ================= WORLD 1 (EASY): EMPTY SET() BAY =================
  [
    {
      prompt: "How do you create a brand-new EMPTY set in Python?",
      hint: "Empty curly braces {} are a trap! Use the set constructor.",
      options: ["set()", "{}", "[]", "empty()"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "set()", dataType: "set", codeLines: ["club = set()"] },
      explanation: "set() creates an empty set, whereas {} creates an empty dictionary."
    },
    {
      prompt: "What data type does x = {} actually create in Python?",
      hint: "Python reserves empty {} for key-value dictionaries.",
      options: ["dict (dictionary)", "set", "list", "tuple"],
      correctIndex: 0,
      diagramData: { varName: "x", valueDisplay: "{}", dataType: "dict", codeLines: ["x = {}", "print(type(x))"] },
      explanation: "Empty curly braces {} create an empty dict, not a set."
    },
    {
      prompt: "What does print(type(set())) output?",
      hint: "set() creates a real set object.",
      options: ["<class 'set'>", "<class 'dict'>", "<class 'list'>", "<class 'str'>"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "set()", dataType: "set", codeLines: ["s = set()", "print(type(s))"] },
      explanation: "type(set()) returns <class 'set'>."
    },
    {
      prompt: "What is len(set())?",
      hint: "An empty set has zero items inside it.",
      options: ["0", "1", "None", "Error"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "set()", dataType: "set", codeLines: ["s = set()", "print(len(s))"] },
      explanation: "An empty set has 0 elements, so len(set()) is 0."
    },
    {
      prompt: "What does set(['Ada', 'Ada', 'Byte']) produce?",
      hint: "Passing a list into set() strips out duplicate items.",
      options: ["{'Ada', 'Byte'}", "['Ada', 'Byte']", "{'Ada', 'Ada', 'Byte'}", "set()"],
      correctIndex: 0,
      diagramData: { varName: "roster", valueDisplay: "{'Ada', 'Byte'}", dataType: "set", codeLines: ["names = ['Ada', 'Ada', 'Byte']", "roster = set(names)"] },
      explanation: "set(names) converts the list into a set and removes duplicates."
    },
    {
      prompt: "How many items are in set('HELLO')?",
      hint: "Look at the unique letters in H-E-L-L-O.",
      options: ["4", "5", "3", "1"],
      correctIndex: 0,
      diagramData: { varName: "chars", valueDisplay: "{'H','E','L','O'}", dataType: "set", codeLines: ["chars = set('HELLO')", "print(len(chars))"] },
      explanation: "The letter 'L' repeats, so set('HELLO') has 4 unique letters: H, E, L, O."
    },
    {
      prompt: "What does bool(set()) evaluate to in Python?",
      hint: "Empty collections are considered False (falsy) in Python.",
      options: ["False", "True", "0", "Error"],
      correctIndex: 0,
      diagramData: { varName: "empty", valueDisplay: "set()", dataType: "set", codeLines: ["empty = set()", "print(bool(empty))"] },
      explanation: "An empty set is falsy, so bool(set()) is False."
    },
    {
      prompt: "Which line creates a set with ONE item, the word 'Byte'?",
      hint: "Compare {'Byte'} vs set('Byte')!",
      options: ["s = {'Byte'}", "s = set('Byte')", "s = {}", "s = ['Byte']"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{'Byte'}", dataType: "set", codeLines: ["s = {'Byte'}"] },
      explanation: "{'Byte'} creates a 1-item set. Note: set('Byte') would split it into 4 letters {'B','y','t','e'}!"
    },
    {
      prompt: "What does set('AAA') contain?",
      hint: "All three characters are the exact same letter 'A'.",
      options: ["{'A'}", "{'A', 'A', 'A'}", "'A'", "set()"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{'A'}", dataType: "set", codeLines: ["s = set('AAA')", "print(s)"] },
      explanation: "set('AAA') keeps only one 'A', producing {'A'}."
    },
    {
      prompt: "How does Python display an empty set when you print(set())?",
      hint: "Python avoids printing {} because {} means dict.",
      options: ["set()", "{}", "[]", "empty"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "set()", dataType: "set", codeLines: ["s = set()", "print(s)"] },
      explanation: "Python prints an empty set as set() so it isn't confused with an empty dict {}."
    }
  ],

  // ================= WORLD 2 (EASY): MEMBERSHIP & ORDER =================
  [
    {
      prompt: "Are items in a Python set kept in a guaranteed index order?",
      hint: "Think of a floating bubble jar—there is no slot #0.",
      options: ["No, sets are unordered", "Yes, always alphabetical", "Yes, always smallest to largest", "Yes, locked by index 0, 1, 2"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte"}', dataType: "set", codeLines: ['club = {"Ada", "Byte"}'] },
      explanation: "Sets are unordered collections and do not support positional indexing."
    },
    {
      prompt: "What happens if you run club[0] on a set?",
      hint: "Sets do not have index numbers like lists do.",
      options: ["TypeError: 'set' object is not subscriptable", "Prints the first item", "Returns None", "Removes the first item"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "club[0] ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada", "Byte"}', "print(club[0])"] },
      explanation: "Because sets are unordered, indexing with [0] raises a TypeError."
    },
    {
      prompt: "How do you check if 'Byte' is in the club set?",
      hint: "Use Python's membership keyword.",
      options: ['"Byte" in club', 'club.has("Byte")', 'club[0] == "Byte"', 'club.find("Byte")'],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte"}', dataType: "set", codeLines: ['club = {"Ada", "Byte"}', 'print("Byte" in club)'] },
      explanation: "The 'in' operator checks membership in a set and returns True or False."
    },
    {
      prompt: "What does 'Nova' not in {'Ada', 'Byte'} return?",
      hint: "Is 'Nova' missing from {'Ada', 'Byte'}?",
      options: ["True", "False", "None", "KeyError"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte"}', dataType: "set", codeLines: ['club = {"Ada", "Byte"}', 'print("Nova" not in club)'] },
      explanation: "'Nova' is indeed not in club, so 'Nova' not in club evaluates to True."
    },
    {
      prompt: "What does {'Ada', 'Byte'} == {'Byte', 'Ada'} evaluate to?",
      hint: "Order doesn't matter in a set—only the unique items matter!",
      options: ["True", "False", "Error", "None"],
      correctIndex: 0,
      diagramData: { varName: "compare", valueDisplay: "==", dataType: "set", codeLines: ['print({"Ada", "Byte"} == {"Byte", "Ada"})'] },
      explanation: "Two sets are equal if they contain the exact same items, regardless of order."
    },
    {
      prompt: "Which loop prints every member in club = {'Ada', 'Byte', 'Leo'}?",
      hint: "You can loop directly over a set with 'for'.",
      options: ["for name in club:", "for i in club[0]:", "while club[0]:", "loop club:"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte", "Leo"}', dataType: "set", codeLines: ['club = {"Ada", "Byte", "Leo"}', "for name in club:", "    print(name)"] },
      explanation: "A 'for name in club:' loop visits each unique element in the set."
    },
    {
      prompt: "What does 5 in {1, 3, 5, 7} return?",
      hint: "Look inside {1, 3, 5, 7} for the number 5.",
      options: ["True", "False", "5", "2"],
      correctIndex: 0,
      diagramData: { varName: "odds", valueDisplay: "{1, 3, 5, 7}", dataType: "set", codeLines: ["print(5 in {1, 3, 5, 7})"] },
      explanation: "5 is inside the set, so 5 in {1, 3, 5, 7} returns True."
    },
    {
      prompt: "Why is 'in' super fast on a Python set compared to a huge list?",
      hint: "Sets jump straight to an item's slot using a hash table.",
      options: ["Sets use hashing for instant lookup", "Sets delete half the items", "Sets are always 3 items long", "Sets only store numbers"],
      correctIndex: 0,
      diagramData: { varName: "fast", valueDisplay: "O(1) lookup", dataType: "set", codeLines: ['"Byte" in big_set'] },
      explanation: "Sets use a hash table under the hood, making 'in' checks nearly instant."
    },
    {
      prompt: "What happens if you try to slice a set with club[0:2]?",
      hint: "Slicing uses index positions, which sets don't have.",
      options: ["TypeError", "First 2 items", "Empty set", "['Ada', 'Byte']"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "club[0:2] ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada", "Byte", "Leo"}', "print(club[0:2])"] },
      explanation: "Sets do not support indexing or slicing, so club[0:2] raises a TypeError."
    },
    {
      prompt: "What does sorted({30, 10, 20}) return?",
      hint: "sorted() takes any iterable and returns a new sorted list.",
      options: ["[10, 20, 30]", "{10, 20, 30}", "(10, 20, 30)", "Error"],
      correctIndex: 0,
      diagramData: { varName: "nums", valueDisplay: "{30, 10, 20}", dataType: "list", codeLines: ["print(sorted({30, 10, 20}))"] },
      explanation: "sorted() returns a new sorted list [10, 20, 30] from the set's items."
    }
  ],

  // ================= WORLD 3 (MEDIUM): ADD & UPDATE DOCK =================
  [
    {
      prompt: "Which method adds a single new item 'Nova' to a set?",
      hint: "Lists use .append(), but sets use a shorter 3-letter word!",
      options: ['club.add("Nova")', 'club.append("Nova")', 'club.push("Nova")', 'club.insert("Nova")'],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Nova"}', dataType: "set", codeLines: ['club = {"Ada"}', 'club.add("Nova")'] },
      explanation: "Sets use .add(item) to insert a single element."
    },
    {
      prompt: "What happens if you run club.add('Ada') when 'Ada' is already in club?",
      hint: "Sets never allow duplicates.",
      options: ["Nothing changes; no error", "Adds a second 'Ada'", "Raises ValueError", "Deletes 'Ada'"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte"}', dataType: "set", codeLines: ['club = {"Ada", "Byte"}', 'club.add("Ada")', "print(len(club))"] },
      explanation: "Adding an item that is already in a set leaves the set unchanged without any error."
    },
    {
      prompt: "What is len(s) after these lines run?",
      hint: "Track each unique number added to s.",
      options: ["2", "3", "1", "0"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "set()", dataType: "set", codeLines: ["s = set()", "s.add(5)", "s.add(10)", "s.add(5)", "print(len(s))"] },
      explanation: "5 is added once, 10 is added, and the second 5 is ignored. Total = 2."
    },
    {
      prompt: "Which method adds multiple items from a list into an existing set?",
      hint: "Think of updating the set with a whole batch of new items.",
      options: [".update()", ".add_all()", ".append()", ".extend()"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada","Leo","Zara"}', dataType: "set", codeLines: ['club = {"Ada"}', 'club.update(["Leo", "Zara"])'] },
      explanation: "club.update([...]) adds all unique items from another iterable into the set."
    },
    {
      prompt: "What does club.append('Byte') do on a set?",
      hint: "Sets do NOT have an .append() method—only lists do!",
      options: ["AttributeError", "Adds 'Byte' to the end", "Creates a list", "Prints 'Byte'"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: ".append() ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada"}', 'club.append("Byte")'] },
      explanation: "Sets have .add(), not .append(), so calling .append() raises an AttributeError."
    },
    {
      prompt: "What is len(s) after s = {1, 2}; s.update([2, 3, 4])?",
      hint: "2 is already in s, while 3 and 4 are new.",
      options: ["4", "5", "3", "2"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{1, 2, 3, 4}", dataType: "set", codeLines: ["s = {1, 2}", "s.update([2, 3, 4])", "print(len(s))"] },
      explanation: "s becomes {1, 2, 3, 4}, which has 4 unique numbers."
    },
    {
      prompt: "What does s.add('HI') add to s = set()?",
      hint: ".add() inserts the whole string as one item, unlike .update('HI').",
      options: ["One string 'HI'", "Two letters 'H' and 'I'", "Nothing", "Error"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{'HI'}", dataType: "set", codeLines: ["s = set()", "s.add('HI')", "print(s)"] },
      explanation: ".add('HI') adds the single string 'HI' as one element."
    },
    {
      prompt: "What happens if you run s = set(); s.update('HI')?",
      hint: ".update() loops over the string character by character!",
      options: ["Adds 'H' and 'I' separately", "Adds 'HI' as one string", "Raises TypeError", "Leaves s empty"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{'H', 'I'}", dataType: "set", codeLines: ["s = set()", "s.update('HI')", "print(s)"] },
      explanation: ".update('HI') iterates through 'HI', adding 'H' and 'I' as separate items."
    },
    {
      prompt: "Are Python sets mutable (can you change them after creating them)?",
      hint: "You can call .add() and .remove() on a set!",
      options: ["Yes, sets are mutable", "No, sets are frozen", "Only empty sets are mutable", "Only number sets are mutable"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "Mutable 🫧", dataType: "set", codeLines: ["s = {1, 2}", "s.add(3)"] },
      explanation: "Regular sets are mutable—you can add and remove items in place."
    },
    {
      prompt: "What does s.add(True) do if s = {1}?",
      hint: "Fun Python quirk: True == 1 in Python!",
      options: ["s stays {1} because True == 1", "s becomes {1, True}", "Raises TypeError", "s becomes {True}"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{1}", dataType: "set", codeLines: ["s = {1}", "s.add(True)", "print(len(s))"] },
      explanation: "In Python, True equals 1, so a set treats 1 and True as the same value!"
    }
  ],

  // ================= WORLD 4 (MEDIUM): DISCARD VS REMOVE =================
  [
    {
      prompt: "What happens when you call club.remove('Zara') and 'Zara' is NOT in club?",
      hint: ".remove() is strict and complains if the item is missing.",
      options: ["Raises a KeyError", "Does nothing safely", "Returns False", "Adds 'Zara'"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "KeyError ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada", "Byte"}', 'club.remove("Zara")'] },
      explanation: ".remove() raises a KeyError if the item is not found in the set."
    },
    {
      prompt: "Which method removes an item if present, and does NOTHING if missing?",
      hint: "Byte's favorite crash-proof removal method!",
      options: [".discard()", ".remove()", ".delete()", ".pop()"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Ada", "Byte"}', dataType: "set", codeLines: ['club = {"Ada", "Byte"}', 'club.discard("Zara")'] },
      explanation: ".discard() safely ignores missing items without raising an error."
    },
    {
      prompt: "What is printed after these lines run?",
      hint: ".discard('Ada') removes 'Ada' since she is in the set.",
      options: ["1", "2", "0", "KeyError"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: '{"Byte"}', dataType: "set", codeLines: ['club = {"Ada", "Byte"}', 'club.discard("Ada")', "print(len(club))"] },
      explanation: "'Ada' is removed, leaving {'Byte'}, so len(club) is 1."
    },
    {
      prompt: "What does club.clear() do?",
      hint: "Think of wiping the entire whiteboard clean.",
      options: ["Removes all items, leaving set()", "Deletes the variable completely", "Removes only the last item", "Sorts the set"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "set()", dataType: "set", codeLines: ['club = {"Ada", "Byte"}', "club.clear()", "print(club)"] },
      explanation: ".clear() empties the set so it becomes set() with length 0."
    },
    {
      prompt: "What does s.pop() do on a non-empty set?",
      hint: "Sets have no end, so .pop() removes an arbitrary item.",
      options: ["Removes and returns an arbitrary item", "Removes only index 0", "Always removes the largest item", "Copies the set"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "pop()", dataType: "set", codeLines: ["s = {10, 20, 30}", "item = s.pop()"] },
      explanation: "Because sets are unordered, .pop() removes and returns an arbitrary element."
    },
    {
      prompt: "What happens if you call set().pop() on an empty set?",
      hint: "There is nothing left to pop!",
      options: ["Raises KeyError", "Returns None", "Returns set()", "Returns 0"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "set().pop() ❌", dataType: "set", isInvalid: true, codeLines: ["s = set()", "s.pop()"] },
      explanation: "Calling .pop() on an empty set raises a KeyError."
    },
    {
      prompt: "What does club.remove('Byte') return?",
      hint: "Set mutator methods change the set in place and return None.",
      options: ["None", "'Byte'", "True", '{"Ada"}'],
      correctIndex: 0,
      diagramData: { varName: "res", valueDisplay: "None", dataType: "set", codeLines: ['club = {"Ada", "Byte"}', 'res = club.remove("Byte")', "print(res)"] },
      explanation: ".remove() modifies the set in place and returns None."
    },
    {
      prompt: "Which line safely removes 99 from nums = {10, 20} without crashing?",
      hint: "99 is not in nums, so avoid .remove()!",
      options: ["nums.discard(99)", "nums.remove(99)", "nums.pop(99)", "del nums[99]"],
      correctIndex: 0,
      diagramData: { varName: "nums", valueDisplay: "{10, 20}", dataType: "set", codeLines: ["nums = {10, 20}", "nums.discard(99)"] },
      explanation: "nums.discard(99) does nothing and avoids a KeyError."
    },
    {
      prompt: "What is len(s) after s = {1, 2, 3}; s.remove(2); s.discard(2)?",
      hint: "First .remove(2) deletes 2, then .discard(2) sees 2 is already gone.",
      options: ["2", "3", "1", "KeyError"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{1, 3}", dataType: "set", codeLines: ["s = {1, 2, 3}", "s.remove(2)", "s.discard(2)", "print(len(s))"] },
      explanation: "2 is removed once; .discard(2) safely ignores the missing 2, leaving {1, 3} (len 2)."
    },
    {
      prompt: "How can you make an independent copy of set a before removing items?",
      hint: "Use the .copy() method so a isn't changed!",
      options: ["b = a.copy()", "b = a", "b = a[0:]", "b = a + set()"],
      correctIndex: 0,
      diagramData: { varName: "b", valueDisplay: "a.copy()", dataType: "set", codeLines: ['a = {"Ada", "Byte"}', "b = a.copy()", 'b.remove("Ada")'] },
      explanation: "a.copy() creates a separate shallow copy of the set."
    }
  ],

  // ================= WORLD 5 (MEDIUM): UNION BRIDGE ( | ) =================
  [
    {
      prompt: "What does the | operator (Union) do with two sets a and b?",
      hint: "Think of merging two club rosters with zero duplicates.",
      options: ["Combines all unique items from a and b", "Keeps only items in both a and b", "Subtracts b from a", "Multiplies their lengths"],
      correctIndex: 0,
      diagramData: { varName: "union", valueDisplay: "a | b", dataType: "set", codeLines: ["a = {1, 2}", "b = {2, 3}", "print(a | b)"] },
      explanation: "a | b returns a new set containing every unique item from a or b."
    },
    {
      prompt: "What is {1, 2} | {2, 3}?",
      hint: "2 appears in both, so it is only kept once.",
      options: ["{1, 2, 3}", "{2}", "{1, 3}", "{1, 2, 2, 3}"],
      correctIndex: 0,
      diagramData: { varName: "u", valueDisplay: "{1, 2, 3}", dataType: "set", codeLines: ["print({1, 2} | {2, 3})"] },
      explanation: "Union merges {1, 2} and {2, 3} into {1, 2, 3}."
    },
    {
      prompt: "Which method does the exact same thing as a | b?",
      hint: "The method name is the English word for |.",
      options: ["a.union(b)", "a.join(b)", "a.merge(b)", "a.add(b)"],
      correctIndex: 0,
      diagramData: { varName: "u", valueDisplay: "a.union(b)", dataType: "set", codeLines: ["a = {1, 2}", "b = {2, 3}", "print(a.union(b))"] },
      explanation: "a.union(b) is the method equivalent of a | b."
    },
    {
      prompt: "What is len({'Ada', 'Byte'} | {'Byte', 'Leo', 'Zara'})?",
      hint: "Count the distinct names: Ada, Byte, Leo, Zara.",
      options: ["4", "5", "1", "3"],
      correctIndex: 0,
      diagramData: { varName: "all_kids", valueDisplay: "len = 4", dataType: "set", codeLines: ['r = {"Ada", "Byte"}', 'c = {"Byte", "Leo", "Zara"}', "print(len(r | c))"] },
      explanation: "The union is {'Ada', 'Byte', 'Leo', 'Zara'}, which has 4 unique names."
    },
    {
      prompt: "What is {1, 2} | set()?",
      hint: "Merging with an empty set adds zero new items.",
      options: ["{1, 2}", "set()", "{1, 2, 0}", "Error"],
      correctIndex: 0,
      diagramData: { varName: "u", valueDisplay: "{1, 2}", dataType: "set", codeLines: ["print({1, 2} | set())"] },
      explanation: "The union of any set with an empty set is just the original set."
    },
    {
      prompt: "Does a | b change set a in place?",
      hint: "| creates and returns a brand-new set.",
      options: ["No, it returns a new set", "Yes, it modifies a", "Yes, it modifies both a and b", "It deletes b"],
      correctIndex: 0,
      diagramData: { varName: "c", valueDisplay: "new set", dataType: "set", codeLines: ["a = {1, 2}", "b = {3}", "c = a | b"] },
      explanation: "The | operator returns a new set without modifying a or b."
    },
    {
      prompt: "What is {1} | {2} | {3}?",
      hint: "You can chain multiple | operators together!",
      options: ["{1, 2, 3}", "{1}", "Error", "{6}"],
      correctIndex: 0,
      diagramData: { varName: "u", valueDisplay: "{1, 2, 3}", dataType: "set", codeLines: ["print({1} | {2} | {3})"] },
      explanation: "Chaining | combines all three sets into {1, 2, 3}."
    },
    {
      prompt: "What happens if you try {1, 2} + {3, 4} in Python?",
      hint: "Sets use | for union, NOT the + operator!",
      options: ["TypeError", "{1, 2, 3, 4}", "{4, 6}", "set()"],
      correctIndex: 0,
      diagramData: { varName: "err", valueDisplay: "+ ❌", dataType: "set", isInvalid: true, codeLines: ["print({1, 2} + {3, 4})"] },
      explanation: "Sets do not support +, so {1, 2} + {3, 4} raises a TypeError."
    },
    {
      prompt: "Which expression combines robotics and art sets into one?",
      hint: "Use the pipe | symbol.",
      options: ["robotics | art", "robotics + art", "robotics & art", "robotics - art"],
      correctIndex: 0,
      diagramData: { varName: "both", valueDisplay: "robotics | art", dataType: "set", codeLines: ["all_students = robotics | art"] },
      explanation: "robotics | art creates the union of both club sets."
    },
    {
      prompt: "What is len(a | b) if a = {1, 2, 3} and b = {1, 2, 3}?",
      hint: "Both sets have the exact same 3 numbers.",
      options: ["3", "6", "0", "1"],
      correctIndex: 0,
      diagramData: { varName: "u", valueDisplay: "{1, 2, 3}", dataType: "set", codeLines: ["a = {1, 2, 3}", "b = {1, 2, 3}", "print(len(a | b))"] },
      explanation: "Merging two identical sets still leaves just {1, 2, 3} with length 3."
    }
  ],

  // ================= WORLD 6 (MEDIUM): OVERLAP & DIFF (& -) =================
  [
    {
      prompt: "What does a & b (Intersection) find?",
      hint: "Think of the middle overlap of a Venn diagram.",
      options: ["Items in BOTH a and b", "All items from a and b", "Items only in a", "Items in neither set"],
      correctIndex: 0,
      diagramData: { varName: "both", valueDisplay: "a & b", dataType: "set", codeLines: ["a = {1, 2, 3}", "b = {2, 3, 4}", "print(a & b)"] },
      explanation: "Intersection (&) keeps only elements that exist in both sets."
    },
    {
      prompt: "What is {'Ada', 'Byte'} & {'Byte', 'Leo'}?",
      hint: "Which name is in both clubs?",
      options: ["{'Byte'}", "{'Ada', 'Leo'}", "{'Ada', 'Byte', 'Leo'}", "set()"],
      correctIndex: 0,
      diagramData: { varName: "both", valueDisplay: "{'Byte'}", dataType: "set", codeLines: ['r = {"Ada", "Byte"}', 'c = {"Byte", "Leo"}', "print(r & c)"] },
      explanation: "Only 'Byte' is in both sets, so r & c is {'Byte'}."
    },
    {
      prompt: "What does {1, 2} & {3, 4} return?",
      hint: "Do {1, 2} and {3, 4} share any numbers?",
      options: ["set()", "{1, 2, 3, 4}", "None", "{0}"],
      correctIndex: 0,
      diagramData: { varName: "overlap", valueDisplay: "set()", dataType: "set", codeLines: ["print({1, 2} & {3, 4})"] },
      explanation: "Since there are no common items, the intersection is an empty set: set()."
    },
    {
      prompt: "What does a - b (Difference) return?",
      hint: "Start with a, and take away anything that also appears in b.",
      options: ["Items in a that are NOT in b", "Items in both a and b", "Items in b that are NOT in a", "All items except common ones"],
      correctIndex: 0,
      diagramData: { varName: "diff", valueDisplay: "a - b", dataType: "set", codeLines: ["a = {1, 2, 3}", "b = {2, 3, 4}", "print(a - b)"] },
      explanation: "a - b keeps elements from a that are not present in b."
    },
    {
      prompt: "What is {'Ada', 'Byte', 'Leo'} - {'Byte', 'Zara'}?",
      hint: "Remove 'Byte' from the first set; 'Zara' isn't in it anyway.",
      options: ["{'Ada', 'Leo'}", "{'Zara'}", "{'Byte'}", "{'Ada', 'Leo', 'Zara'}"],
      correctIndex: 0,
      diagramData: { varName: "only_r", valueDisplay: "{'Ada', 'Leo'}", dataType: "set", codeLines: ['r = {"Ada", "Byte", "Leo"}', 'c = {"Byte", "Zara"}', "print(r - c)"] },
      explanation: "Subtracting c removes 'Byte', leaving {'Ada', 'Leo'}."
    },
    {
      prompt: "Is a - b always equal to b - a?",
      hint: "Try {1, 2} - {2, 3} vs {2, 3} - {1, 2}.",
      options: ["No, order matters for -", "Yes, always equal", "Only for numbers", "Only for strings"],
      correctIndex: 0,
      diagramData: { varName: "diff", valueDisplay: "a - b != b - a", dataType: "set", codeLines: ["print({1, 2} - {2, 3})  # {1}", "print({2, 3} - {1, 2})  # {3}"] },
      explanation: "Difference is not symmetric: {1, 2} - {2, 3} is {1}, while {2, 3} - {1, 2} is {3}."
    },
    {
      prompt: "What does the ^ operator (Symmetric Difference) return for {1, 2} ^ {2, 3}?",
      hint: "^ keeps items in one set OR the other, but NOT in both!",
      options: ["{1, 3}", "{2}", "{1, 2, 3}", "set()"],
      correctIndex: 0,
      diagramData: { varName: "sym", valueDisplay: "{1, 3}", dataType: "set", codeLines: ["print({1, 2} ^ {2, 3})"] },
      explanation: "2 is in both, so ^ excludes 2 and keeps {1, 3}."
    },
    {
      prompt: "Which method is the same as a & b?",
      hint: "Think of the English name for &.",
      options: ["a.intersection(b)", "a.union(b)", "a.difference(b)", "a.overlap(b)"],
      correctIndex: 0,
      diagramData: { varName: "both", valueDisplay: "a.intersection(b)", dataType: "set", codeLines: ["a.intersection(b)"] },
      explanation: "a.intersection(b) returns the common elements just like a & b."
    },
    {
      prompt: "Which method is the same as a - b?",
      hint: "Think of the English name for subtracting set b from set a.",
      options: ["a.difference(b)", "a.intersection(b)", "a.subtract(b)", "a.minus(b)"],
      correctIndex: 0,
      diagramData: { varName: "diff", valueDisplay: "a.difference(b)", dataType: "set", codeLines: ["a.difference(b)"] },
      explanation: "a.difference(b) is the method equivalent of a - b."
    },
    {
      prompt: "What is len({10, 20, 30} & {20, 30, 40})?",
      hint: "Find which numbers are in both sets, then count them.",
      options: ["2", "4", "1", "3"],
      correctIndex: 0,
      diagramData: { varName: "n", valueDisplay: "len = 2", dataType: "set", codeLines: ["print(len({10, 20, 30} & {20, 30, 40}))"] },
      explanation: "The intersection is {20, 30}, which has length 2."
    }
  ],

  // ================= WORLD 7 (HARD): SET vs LIST vs DICT =================
  [
    {
      prompt: "Which collection should Byte use to keep an ORDERED race leaderboard where ties/duplicates are allowed?",
      hint: "Sets are unordered and drop duplicates, so pick the ordered bracket type!",
      options: ["list [ ]", "set { }", "dict {k: v}", "empty set()"],
      correctIndex: 0,
      diagramData: { varName: "ranks", valueDisplay: '["Ada", "Ada"]', dataType: "list", codeLines: ['ranks = ["Ada", "Ada", "Byte"]'] },
      explanation: "Lists preserve order, allow duplicates, and support [0] indexing."
    },
    {
      prompt: "Which collection should Byte use to store each student's name paired with their score?",
      hint: "You need key: value pairs!",
      options: ["dict {'Ada': 95}", "set {'Ada', 95}", "list ['Ada', 95]", "tuple ('Ada', 95)"],
      correctIndex: 0,
      diagramData: { varName: "scores", valueDisplay: "{'Ada': 95}", dataType: "dict", codeLines: ["scores = {'Ada': 95, 'Byte': 100}"] },
      explanation: "A dictionary maps keys (names) to values (scores)."
    },
    {
      prompt: "How do you remove all duplicates from a list my_list = [1, 2, 2, 3, 1] and get a list back?",
      hint: "Convert to a set to deduplicate, then convert back to a list!",
      options: ["list(set(my_list))", "set(my_list)", "my_list.unique()", "dict(my_list)"],
      correctIndex: 0,
      diagramData: { varName: "clean", valueDisplay: "[1, 2, 3]", dataType: "list", codeLines: ["my_list = [1, 2, 2, 3, 1]", "clean = list(set(my_list))"] },
      explanation: "set(my_list) removes duplicates, and list(...) turns it back into a list."
    },
    {
      prompt: "What does {1, 2}.issubset({1, 2, 3, 4}) return?",
      hint: "Is every item of {1, 2} also inside {1, 2, 3, 4}?",
      options: ["True", "False", "{1, 2}", "{3, 4}"],
      correctIndex: 0,
      diagramData: { varName: "sub", valueDisplay: "True", dataType: "set", codeLines: ["print({1, 2}.issubset({1, 2, 3, 4}))"] },
      explanation: "Since both 1 and 2 are in {1, 2, 3, 4}, .issubset() returns True."
    },
    {
      prompt: "What does {1, 2}.isdisjoint({3, 4}) return?",
      hint: "Disjoint means two sets share ZERO items in common.",
      options: ["True", "False", "set()", "{1, 2, 3, 4}"],
      correctIndex: 0,
      diagramData: { varName: "disj", valueDisplay: "True", dataType: "set", codeLines: ["print({1, 2}.isdisjoint({3, 4}))"] },
      explanation: "{1, 2} and {3, 4} have no overlap, so .isdisjoint() is True."
    },
    {
      prompt: "Which expression checks if set a is a subset of set b using an operator?",
      hint: "Think of <= meaning 'contained inside'.",
      options: ["a <= b", "a in b", "a & b", "a == b"],
      correctIndex: 0,
      diagramData: { varName: "sub", valueDisplay: "a <= b", dataType: "set", codeLines: ["print({1, 2} <= {1, 2, 3})  # True"] },
      explanation: "For sets, <= tests if all elements of the left set are in the right set."
    },
    {
      prompt: "Why can't you put a list [1, 2] inside a Python set?",
      hint: "Lists can change after creation, so Python cannot hash them.",
      options: ["Lists are mutable (unhashable)", "Lists are too long", "Lists only hold strings", "Sets only hold 1 item"],
      correctIndex: 0,
      diagramData: { varName: "bad", valueDisplay: "{[1, 2]} ❌", dataType: "set", isInvalid: true, codeLines: ["bad = {[1, 2]}  # TypeError!"] },
      explanation: "Set items must be hashable (immutable). Lists are mutable, so they raise TypeError: unhashable type: 'list'."
    },
    {
      prompt: "Which container CAN live inside a Python set?",
      hint: "Tuples (...) are immutable and hashable!",
      options: ["A tuple (1, 2)", "A list [1, 2]", "Another set {1, 2}", "A dict {'a': 1}"],
      correctIndex: 0,
      diagramData: { varName: "ok", valueDisplay: "{(1, 2)}", dataType: "set", codeLines: ["ok = {(1, 2), (3, 4)}"] },
      explanation: "Tuples of immutable items are hashable, so they can be stored in a set."
    },
    {
      prompt: "What is the type of {'Ada': 1, 'Byte': 2}?",
      hint: "Notice the colons : between keys and values!",
      options: ["dict", "set", "list", "tuple"],
      correctIndex: 0,
      diagramData: { varName: "d", valueDisplay: "{'Ada': 1}", dataType: "dict", codeLines: ["d = {'Ada': 1, 'Byte': 2}", "print(type(d))"] },
      explanation: "Curly braces with key: value colons create a dictionary (dict)."
    },
    {
      prompt: "What does frozenset([1, 2, 2]) create?",
      hint: "A frozen set cannot be modified after creation.",
      options: ["An immutable set", "A regular list", "An empty dict", "A syntax error"],
      correctIndex: 0,
      diagramData: { varName: "fs", valueDisplay: "frozenset({1, 2})", dataType: "set", codeLines: ["fs = frozenset([1, 2, 2])"] },
      explanation: "frozenset creates an immutable set that can even be placed inside another set."
    }
  ],

  // ================= WORLD 8 (HARD): BUG SQUASH ARENA =================
  [
    {
      prompt: "Spot the bug! Why does this code crash with AttributeError?",
      hint: "Look closely at line 1: what did {} actually create?",
      options: ["{} made a dict, not a set()", "add() needs two arguments", "'Ada' needs single quotes", "len() doesn't work on sets"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "{} ❌", dataType: "dict", isInvalid: true, codeLines: ["club = {}", 'club.add("Ada")'] },
      explanation: "{} creates an empty dict, which has no .add() method. Use club = set()."
    },
    {
      prompt: "Spot the bug! Why does print(club[0]) fail?",
      hint: "Sets don't have index positions!",
      options: ["Sets do not support indexing [0]", "0 is not a string", "club only has 1 item", "print() cannot print sets"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "club[0] ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada", "Byte"}', "print(club[0])"] },
      explanation: "Sets are unordered and not subscriptable; club[0] raises TypeError."
    },
    {
      prompt: "Spot the bug! Why does club.remove('Leo') crash here?",
      hint: "Is 'Leo' inside club?",
      options: ["'Leo' is not in club (KeyError)", "remove() only takes numbers", "club must be a list", "Needs .remove['Leo']"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "KeyError ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada", "Byte"}', 'club.remove("Leo")'] },
      explanation: ".remove() raises KeyError if the item is missing. Use .discard('Leo') instead."
    },
    {
      prompt: "Spot the bug! Why does {1, 2} + {3, 4} raise TypeError?",
      hint: "Python sets use a vertical bar to combine, not a plus sign.",
      options: ["Use | instead of + for set union", "Sets cannot hold numbers", "Use & instead of +", "Put them in [ ] first"],
      correctIndex: 0,
      diagramData: { varName: "u", valueDisplay: "+ ❌", dataType: "set", isInvalid: true, codeLines: ["a = {1, 2}", "b = {3, 4}", "c = a + b"] },
      explanation: "The + operator is not defined for sets; use a | b."
    },
    {
      prompt: "Spot the bug! Why does s = {['Ada', 'Byte']} fail?",
      hint: "Lists inside a set are unhashable!",
      options: ["Lists are unhashable; use a tuple", "Sets need at least 2 items", "Strings cannot be in lists", "Missing a colon :"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "unhashable ❌", dataType: "set", isInvalid: true, codeLines: ['s = {["Ada", "Byte"]}'] },
      explanation: "Lists are mutable (unhashable) and cannot be set elements. Use ('Ada', 'Byte') instead."
    },
    {
      prompt: "Spot the bug! Byte wrote club.append('Nova'). What's the fix?",
      hint: "Sets don't have .append()!",
      options: ['club.add("Nova")', 'club.push("Nova")', 'club.insert(0, "Nova")', 'club += "Nova"'],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: ".append ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada"}', 'club.append("Nova")'] },
      explanation: "Replace .append('Nova') with .add('Nova') for Python sets."
    },
    {
      prompt: "Spot the bug! Why does set(12345) raise a TypeError?",
      hint: "set() expects an iterable (like a string '12345' or list [1, 2]), not a single int!",
      options: ["An integer 12345 is not iterable", "12345 is too big", "Sets cannot hold digits", "Missing curly braces"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "set(12345) ❌", dataType: "set", isInvalid: true, codeLines: ["s = set(12345)"] },
      explanation: "set() requires an iterable. Use {12345} for the number, or set('12345') for its digits."
    },
    {
      prompt: "Byte wanted a set with ONE word 'CODE', so he wrote s = set('CODE'). What bug happened?",
      hint: "set('CODE') iterates over each letter of the string!",
      options: ["s has 4 letters {'C','O','D','E'} instead of {'CODE'}", "s is empty", "Python crashed", "s became a list"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "{'C','O','D','E'}", dataType: "set", codeLines: ["s = set('CODE')", "print(len(s))  # 4!"] },
      explanation: "set('CODE') splits the string into characters. Use s = {'CODE'} for the whole word."
    },
    {
      prompt: "Spot the bug! Why does club.discard() with NO arguments fail?",
      hint: ".discard() needs to know WHICH item to remove.",
      options: ["Missing the item argument inside ()", "discard() only works on lists", "Use discard[] instead", "Sets cannot be emptied"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: ".discard() ❌", dataType: "set", isInvalid: true, codeLines: ['club = {"Ada"}', "club.discard()"] },
      explanation: ".discard(item) requires 1 argument specifying what to remove."
    },
    {
      prompt: "Spot the bug! Why does s = {1, 2}; s.remove(1); s.remove(1) crash on line 3?",
      hint: "Line 2 already removed 1, so by line 3 it's gone!",
      options: ["1 was already removed, causing KeyError", "You can only call remove() once", "Sets can't hold 1", "Line 2 deleted the whole set"],
      correctIndex: 0,
      diagramData: { varName: "s", valueDisplay: "KeyError ❌", dataType: "set", isInvalid: true, codeLines: ["s = {1, 2}", "s.remove(1)", "s.remove(1)"] },
      explanation: "Removing 1 a second time raises KeyError because 1 is no longer in s."
    }
  ],

  // ================= WORLD 9 (HARD): BYTE'S MASTER CITADEL =================
  [
    {
      prompt: "Trace Byte's code! What is printed at the end?",
      hint: "Follow .add(), .discard(), and len() step by step.",
      options: ["3", "4", "2", "KeyError"],
      correctIndex: 0,
      diagramData: { varName: "club", valueDisplay: "Trace", dataType: "set", codeLines: ['club = {"Ada", "Byte"}', 'club.add("Ada")', 'club.add("Leo")', 'club.discard("Zara")', "print(len(club))"] },
      explanation: "Ada is already there, Leo is added (3 items), Zara isn't there (ignored). len(club) = 3."
    },
    {
      prompt: "What is printed by this set math expression?",
      hint: "First compute (a | b), then subtract c!",
      options: ["{1, 2}", "{1, 2, 3}", "{3}", "{1, 2, 3, 4}"],
      correctIndex: 0,
      diagramData: { varName: "res", valueDisplay: "(a | b) - c", dataType: "set", codeLines: ["a = {1, 2}", "b = {2, 3}", "c = {3, 4}", "print((a | b) - c)"] },
      explanation: "a | b is {1, 2, 3}. Subtracting {3, 4} removes 3, leaving {1, 2}."
    },
    {
      prompt: "What does len((a & b) | c) print?",
      hint: "a & b is {2}. Now union {2} with c = {4, 5}.",
      options: ["3", "2", "4", "1"],
      correctIndex: 0,
      diagramData: { varName: "res", valueDisplay: "len = ?", dataType: "set", codeLines: ["a = {1, 2}", "b = {2, 3}", "c = {4, 5}", "print(len((a & b) | c))"] },
      explanation: "a & b = {2}. {2} | {4, 5} = {2, 4, 5}, which has length 3."
    },
    {
      prompt: "What is printed when Byte compares two sets?",
      hint: "Does set('TAB') have the exact same letters as set('BAT')?",
      options: ["True", "False", "{'T', 'A', 'B'}", "Error"],
      correctIndex: 0,
      diagramData: { varName: "eq", valueDisplay: "==", dataType: "set", codeLines: ["print(set('TAB') == set('BAT'))"] },
      explanation: "Both sets contain {'T', 'A', 'B'}, and set order doesn't matter, so == is True."
    },
    {
      prompt: "Trace the membership check! What is printed?",
      hint: "Find rob - code first, then check if 'Byte' is in it.",
      options: ["False", "True", "{'Ada'}", "Error"],
      correctIndex: 0,
      diagramData: { varName: "check", valueDisplay: "in", dataType: "set", codeLines: ['rob = {"Ada", "Byte"}', 'code = {"Byte", "Leo"}', "only_rob = rob - code", 'print("Byte" in only_rob)'] },
      explanation: "rob - code removes 'Byte', leaving {'Ada'}. 'Byte' in {'Ada'} is False."
    },
    {
      prompt: "What is printed by len(set([1, 1, 2, 2, 3]) & {2, 3, 4})?",
      hint: "set([1, 1, 2, 2, 3]) is {1, 2, 3}. Intersect that with {2, 3, 4}.",
      options: ["2", "3", "4", "1"],
      correctIndex: 0,
      diagramData: { varName: "n", valueDisplay: "len = ?", dataType: "set", codeLines: ["x = set([1, 1, 2, 2, 3])", "y = {2, 3, 4}", "print(len(x & y))"] },
      explanation: "x & y is {2, 3}, which has 2 elements."
    },
    {
      prompt: "What is printed after a |= b?",
      hint: "a |= b is shorthand for a = a | b (in-place union update).",
      options: ["3", "2", "1", "Error"],
      correctIndex: 0,
      diagramData: { varName: "a", valueDisplay: "a |= b", dataType: "set", codeLines: ["a = {10, 20}", "b = {20, 30}", "a |= b", "print(len(a))"] },
      explanation: "a |= b updates a to {10, 20, 30}, so len(a) is 3."
    },
    {
      prompt: "What is printed after these lines run?",
      hint: "a &= b keeps only items in BOTH a and b.",
      options: ["{20}", "{10, 30}", "{10, 20, 30}", "set()"],
      correctIndex: 0,
      diagramData: { varName: "a", valueDisplay: "a &= b", dataType: "set", codeLines: ["a = {10, 20}", "b = {20, 30}", "a &= b", "print(a)"] },
      explanation: "a &= b updates a to the intersection of a and b, which is {20}."
    },
    {
      prompt: "What is printed by print(len({'a', 'b', 'c'} ^ {'b', 'c', 'd'}))?",
      hint: "^ keeps items in one set or the other, NOT both ('b' and 'c' are dropped).",
      options: ["2", "4", "1", "3"],
      correctIndex: 0,
      diagramData: { varName: "sym", valueDisplay: "^", dataType: "set", codeLines: ["print(len({'a', 'b', 'c'} ^ {'b', 'c', 'd'}))"] },
      explanation: "Symmetric difference is {'a', 'd'}, which has length 2."
    },
    {
      prompt: "Final Boss! What does print(len(set('MISSISSIPPI'))) output?",
      hint: "Count the unique letters in M-I-S-S-I-S-S-I-P-P-I.",
      options: ["4", "11", "5", "3"],
      correctIndex: 0,
      diagramData: { varName: "boss", valueDisplay: "MISSISSIPPI", dataType: "set", codeLines: ["print(len(set('MISSISSIPPI')))"] },
      explanation: "The unique letters are M, I, S, and P — just 4 unique letters!"
    }
  ]
];

export const PRACTICE_QUESTION_BANK = RAW_WORLDS_QUESTIONS.map((worldArr, wIdx) =>
  worldArr.map((q, qIdx) => {
    const audioKey = `q_w${wIdx}_i${qIdx}`;
    const hintAudioKey = `h_w${wIdx}_i${qIdx}`;
    return {
      ...q,
      spokenPrompt: q.spokenPrompt || toSpokenPython(q.prompt),
      spokenHint: q.spokenHint || toSpokenPython(q.hint),
      audioKey,
      hintAudioKey
    };
  })
);
