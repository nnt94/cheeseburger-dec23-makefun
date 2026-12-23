// One-Line Cheeseburger Recipe — make.fun entry.
// Live verify 15:13 VN 23/12/2026: accepting submissions, status
// open, entry fee null (detail and quota), can_submit true,
// entries_made 0, submissionCount 20, paid places 10, pot $2.00,
// deadline 19:05 VN 26/12/2026, blind rounds 24/25/26 Dec.
// Contract (description + kit RULES.txt): program writes ONE line
// of at most 160 characters to /output/entry.txt (UTF-8, 1-160
// chars, not only white space). Judge weighs, in order: recipe
// naming bun + patty + cheese; classic fast-food resemblance
// (soft plain/sesame bun, thin beef patty, American cheese,
// pickles, diced onion, ketchup, mustard, nothing breaking it);
// genuinely tasty with concrete ingredients, amounts and cooking
// detail; followable cooking order; vivid appetising wording.
// Slogan/brand name in place of ingredients carries little weight.
// Field scan: 24 readable titles at build. Crowded motifs: bare
// "One-Line Cheeseburger Recipe" / "Classic ..." titles (most of
// the field), smashed / lacy edges / smash, wrapped warm / steamy,
// two patties, 45g as the headline. So the title must not say
// classic/smashed/wrapped, and the line must win on exact classic
// assembly detail instead of a smash gimmick (a smashed patty is
// also off-brief for McDonald's, whose patty is thin and griddled
// flat, seasoned on the grill, cheese melted over, dressed with
// ketchup, mustard, pickle chips and rehydrated diced onion, then
// wrapped briefly so bun and cheese steam together).
// Ten candidates, exact counts:
//  1. assembly order (158): Toast a soft bun; sear a 45g beef
//     patty 40s a side with salt and pepper, melt American cheese
//     over it, add ketchup, mustard, 2 pickles, diced onion; wrap
//     30s.
//  2. bun-first list (154): On a toasted soft bun: a thin 45g
//     beef patty seared 40 seconds a side, salt-pepper, American
//     cheese melted over, ketchup, mustard, 2 pickles, diced
//     onion.
//  3. crisp edges (158): Toast both bun halves; grill a thin
//     salt-peppered beef patty till its edges crisp, drape
//     American cheese to melt, crown with ketchup, mustard,
//     pickles, onion.
//  4. pinch of onion (156): Steam-toasted bun, thin beef patty
//     salted on a hot griddle, American cheese melted to the
//     edges, ketchup, mustard, two pickle chips, a pinch of diced
//     onion.
//  5. 1.6oz exact (160): Toast a plain bun, sear a 1.6oz beef
//     patty 40s per side, season, lay on American cheese, then
//     ketchup, mustard, 2 pickles and rehydrated diced onion;
//     wrap warm.
//  6. griddle-first (159): Hot griddle, thin beef patty, salt and
//     pepper; American cheese melted over the top; toasted soft
//     bun, ketchup, mustard, pickles, diced onion, wrapped to
//     steam.
//  7. cut-side down (152): Toast the bun cut-side down, sear a
//     thin beef patty hard, season, melt American cheese on it,
//     dress with ketchup, mustard, pickle chips and diced onion.
//  8. every bite (142): A soft toasted bun around a thin, juicy
//     beef patty with melted American cheese, tangy pickles,
//     diced onion, ketchup and mustard in every bite.
//  9. grill verb (155): Grill a 45g beef patty 40s a side,
//     salt-pepper it, melt American cheese over, set on a toasted
//     bun with ketchup, mustard, 2 pickles, diced onion; wrap 30s.
// 10. wrap to melt (152): Toast a soft plain bun; sear a thin
//     beef patty till browned, season, cover with American
//     cheese, ketchup, mustard, pickles and onion, then wrap to
//     melt.
// Draft pick #1: it is the only shape that is a true recipe in
// cooking order (toast, sear, season, melt, dress, wrap) with two
// amounts/times (45g, 40s a side, 2 pickles, wrap 30s) and every
// classic component the judge brief names, nothing extra.
// Revision pass (23/12/2026, separate message before first
// commit): the draft spent 21 characters on "with salt and
// pepper" and "add" while never saying how the bun is toasted.
// The final line trades those for "cut-side down" (the actual
// griddle technique, and the tastiest-sounding detail in #7) and
// the compact "salt-pepper", dropping "over it" to "over" and
// the dressing verb entirely — the comma list after the cheese
// reads as assembly order on its own. 158 -> 157 characters,
// still four concrete numbers (45g, 40s a side, 2 pickles, wrap
// 30s), every brief component present, nothing off-brief.
// Rejected in the same pass: "thin 1.6oz" plus cut-side (167,
// over the gate), "rehydrated diced onion" (authentic but reads
// industrial, and #5 already sits at exactly 160 with vague
// "season"), and ending "wrap warm" (the field's wrapped/steamy
// cluster; a timed "wrap 30s" is a recipe step, not a slogan).
// Title: "Forty Seconds a Side" — no classic/smashed/wrapped
// cluster word, not a duplicate of any of the 24 field titles.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Toast a soft bun cut-side down; sear a 45g beef patty 40s a side, salt-pepper, melt American cheese over, ketchup, mustard, 2 pickles, diced onion; wrap 30s.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
const LIMIT = 160;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.trim().length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}
for (const must of ["bun", "beef patty", "American cheese", "pickles", "diced onion", "ketchup", "mustard"]) {
  if (!line.includes(must)) throw new Error(`classic component missing: ${must}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
