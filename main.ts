// sol-tomorrow-01 — make.fun entry for
// "SOL Tomorrow: The Sharpest One-Line Call"
// (u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4).
//
// Node 22, standard library only. Writes one sentence — an exact
// SOL/USD price call for tomorrow (Dec 11) plus the single catalyst
// behind it — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
// Deterministic: no network, no model call, no randomness.
//
// The call is grounded in the spot check at build time (SOL about
// $62.25, up roughly 4% in 24h): a second leg higher driven not by
// fresh spot demand but by shorts forced to buy back.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// Revision 1: $64.80 demanded a second straight +4% day off the
// $62.25 spot check and read as a round-number guess, so the level
// came down to a credible exact $64.35; "crowded perp shorts cover"
// also hid why they would buy, so the catalyst now names the trade
// being unwound — shorts who faded today's 4% pop, stopped above $63.
// Revision 2: that draft ran to 159 of 160 characters and buried
// the call behind "as ... squeezing spot higher". A colon after the
// level puts price, day and catalyst readable at a glance, and
// "their forced buybacks squeeze spot" says the same mechanism in
// fewer, sharper words, landing at 149 characters.
const LINE =
  "SOL closes tomorrow, Dec 11, at $64.35: shorts who faded today's 4% pop get stopped above $63, and their forced buybacks squeeze spot into the close.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
