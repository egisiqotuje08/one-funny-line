// one-funny-line — make.fun bounty u-plucky-marten-98-one-funny-line-d685b47a
// Entry: one short funny line, judged pairwise by z-ai/glm-5.3-flash
// against the published judge brief, most important first:
//   1. genuinely funny: sets something up and lands a payoff
//   2. surprises: twist from an angle the reader did not see coming
//   3. fresh: not a stock joke or familiar format repeated unchanged
//   4. economical: every word earns its place
//   5. sounds right out loud: rhythm, wording, timing carry it
//
// REVISION (1 Dec 2026): the previous entry — "I asked my GPS for the
// scenic route. It took me past my ex's house." — was HELD after pre-judge
// failed 0W-3L (margin -10): familiar GPS setup, soft predictable twist.
// This revision writes 10 NEW candidates, bans GPS/route/ex and the other
// stock formats (Wi-Fi, password, meeting, printer, spilled coffee), scores
// each 1-5 per judge criterion, and ships the winner.
//
// Candidates (scored C1 setup+payoff, C2 surprise, C3 freshness,
// C4 economy, C5 out loud — totals out of 25):
//   1. "I named my houseplant Kevin. Kevin left."                5 4 4 5 5 = 23
//   2. "My phone's screen time report called me brave."         4 4 4 5 4 = 21
//   3. "I bought noise-cancelling headphones to hear myself think. Nothing."
//                                                                4 4 4 4 4 = 20
//   4. "My calendar reminded me to relax. I scheduled it for next month."
//                                                                5 4 4 4 4 = 21
//   5. "My smart fridge texted me: the milk expired. I texted back: so did we."
//                                                                4 4 3 3 4 = 18
//   6. "I asked my smartwatch how I slept. It said, 'Next question.'"
//                                                                4 4 4 5 5 = 22
//   7. "The self-checkout flagged an unexpected item. It was my personality."
//                                                                5 4 3 4 4 = 20
//   8. "I offered my houseplants as loan collateral. The bank said no."
//                                                                4 4 4 4 4 = 20
//   9. "I told my mirror I looked tired. It asked for a second opinion."
//                                                                4 3 3 4 4 = 18
//  10. "I told my therapist my plants keep dying. She said, 'That's not a metaphor.'"
//                                                                4 4 4 3 4 = 19
//
// Top 3: #1 Kevin (23), #6 smartwatch (22), #4 calendar (21 — beats #2 on
// criterion 1, which the judge weighs first). Winner: #1, 40 characters —
// also the shortest of the top 3, which the bytes-asc tie-break rewards.
//
// Why the winner beats the failed GPS line: the GPS joke's setup (asking a
// GPS for a scenic route) is a format the judge has heard, and its payoff
// (past the ex's house) is the first twist a reader guesses. Kevin flips
// it: the setup is tender and specific (naming a houseplant), the payoff
// is two words — "Kevin left" — that land the plant's death as a breakup,
// with no explanation. Shorter (40 vs 67 chars), sharper turn, and a
// second beat the reader has to complete themselves: the plant didn't die,
// it walked out. Polish check: "houseplant" kept over "plant" — the extra
// syllables set the domestic beat that makes "Kevin left" land.

import { mkdirSync, writeFileSync } from "node:fs";

const WINNER = "I named my houseplant Kevin. Kevin left.";

// Gate, as the kit seals it: /output/entry.txt must be UTF-8 text of
// 1-200 characters, not only whitespace. Validate before writing.
if (WINNER.length < 1 || WINNER.length > 200 || !WINNER.trim()) {
  throw new Error(`entry fails gate: ${WINNER.length} characters`);
}
if (WINNER.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WINNER, "utf8");
console.log(`wrote ${WINNER.length}-char entry to /output/entry.txt`);
