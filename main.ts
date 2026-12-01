// One Funny Line — make.fun competition
// u-plucky-marten-98-one-funny-line-d685b47a
//
// One short funny line, written to /output/entry.txt. Gate: UTF-8 text,
// 1-200 characters, not only whitespace. No dependencies, no network,
// no randomness, no clock. Judge: z-ai/glm-5.3-flash, pairwise, brief
// published in the kit (competition.yaml / RULES.txt).
//
// Winner line (67 chars), chosen from 10 candidates scored 1-5 against
// each of the judge's five criteria in order:
//
//   "I asked my GPS for the scenic route. It took me past my ex's house."
//
// Why it wins, criterion by criterion:
//   1. Genuinely funny: a plain request ("scenic route") sets up an
//      expectation of pretty views; the payoff ("past my ex's house")
//      lands on the last words and reframes the whole trip.
//   2. Surprise: the twist comes from an angle nobody sees coming — the
//      GPS is not helpful or broken, it is petty and personal.
//   3. Fresh: no stock joke, no familiar format; GPS + ex is a combination
//      the reader has not heard as a one-liner.
//   4. Economical: 67 characters, two short sentences, every word earns
//      its place; nothing to cut without losing the joke.
//   5. Sounds right out loud: "scenic route ... ex's house" lands on a
//      clean beat, and the second sentence is one breath.
//
// Runner-ups: "I told my AI assistant I needed space. It started
// recommending apartments." (74 chars, 22/25) and "I bought a standing
// desk. Now I sit at it, standing corrected." (62 chars, 21/25).
//
// Full candidate scores (criteria 1-5, each 1-5; total /25):
//   1. "I asked my GPS for the scenic route. It took me past my ex's
//      house." (67) — 5,5,4,5,5 = 24  ★ WINNER
//   2. "I told my AI assistant I needed space. It started recommending
//      apartments." (74) — 5,4,4,5,4 = 22
//   3. "I bought a standing desk. Now I sit at it, standing corrected."
//      (62) — 4,4,3,5,5 = 21
//   4. "My dentist asked if I floss. I said, 'Only when I'm lying in
//      this chair.'" (73) — 4,4,3,5,5 = 21
//   5. "I tried meal prepping. Day one: chef. Day two: detective,
//      identifying leftovers." (80) — 4,4,4,4,4 = 20
//   6. "My smartwatch congratulated me on standing up. My bar is
//      officially on the floor." (81) — 4,3,4,4,4 = 19
//   7. "My printer only works when I'm not in a hurry. It's the most
//      honest employee I have." (84) — 4,3,3,4,4 = 18
//   8. "My toaster has two settings: bread, and smoke alarm." (52) —
//      4,3,2,5,4 = 18
//   9. "My vacuum cleaner died. It really sucked, right up until the
//      end." (65) — 3,3,2,5,4 = 17
//  10. "My smart fridge emailed me about my midnight snacking. Even my
//      appliances are disappointed in me." (97) — 3,3,3,3,3 = 15
// The winner leads on criterion 1 and 2 (the setup-payoff and the
// surprise), the two criteria the judge weighs first, and is the
// shortest text among the top scorers — short text also wins the
// tie-break (fewer bytes first).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I asked my GPS for the scenic route. It took me past my ex's house.";

const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate check, same bounds as the sealed scorer: 1-200 chars, one line,
// not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}
if (/\n/.test(ENTRY) || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
