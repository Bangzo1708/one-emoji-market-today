// One Emoji for the Market Today — make.fun entry
// Bounty: u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
// Deadline: 6 Dec 2026 16:20 UTC. Program: deterministic, no network,
// writes exactly ONE emoji to /output/entry.txt (gate: UTF-8, 1-280 chars).
//
// ─── The market today (checked 6 Dec 2026 ~00:37 WIB) ──────────────────────
// A brutal crash day, not a boring sideways day:
//   • BTC flash-crashed to ~$41,500 (lowest since Jan 2024), down ~15% in a day
//     and ~30% from its 3 Dec high of ~$59,600.
//   • ~$3.7B of positions liquidated in 24h; ~500,000 traders wiped out.
//   • Total crypto market cap down ~12–15% in a day; Fear & Greed index at 9
//     ("extreme fear").
// So today's market is a freefall: everybody is falling out of the sky and
// nobody packed a parachute. The emoji must say THAT — a crash-day read, not
// a generic "market up / market down" mood.
//
// ─── The three candidates I compared ────────────────────────────────────────
// 1. 🪂 PARACHUTE — "freefall, and nobody brought a parachute."
//    Nempel tema: YES, directly — a market in freefall after a flash crash.
//    Orisinal: YES — parachutes are rare in market talk; nobody floods the
//    feed with 🪂 the way they do with 🚀 / 📉 / 💀 (all banned here anyway).
//    Berkesan sekilas: YES — one glance = falling from the sky. The joke
//    lands with no caption: the market jumped out of the plane.
// 2. 🧻 TOILET PAPER — "wiped out" ($3.7B liquidations) / "paper hands".
//    Nempel tema: good pun, but the glyph's first association is the
//    bathroom, so at a glance it reads as toilet humour before it reads as
//    market. The joke needs a second beat; 🪂 needs none.
// 3. 🩹 ADHESIVE BANDAGE — "just slap a band-aid on a market down 15%."
//    Funny as deadpan understatement, but ambiguous: a bandage can also read
//    as healing / recovery, i.e. the opposite direction of today's market.
//    On a crash day the read must not be mistakable for a bounce.
//
// ─── The pick ──────────────────────────────────────────────────────────────
// 🪂 wins on all three criteria: it is the most on-theme for THIS crash day,
// the most original of the three, and the most legible at first glance.
// It is also direction-honest: it only makes sense on a day the market is
// actually falling off a cliff — it could not be the pick for just any day.
//
// Deliberately avoided (overused / already collided in earlier one-emoji
// rounds): 😂 🔥 🚀 📈 📉 💀 😭 🫥 🤑 🤡 🐂 🐻 🎢 💸 📊

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single emoji for the market today. One Unicode code point (U+1FA82),
// so it is unambiguously "one emoji" under any counting the gate might use.
const PICK = "🪂";

// The grader runs the program with /output as its output directory.
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Guard 1: the pick must be exactly one emoji — one grapheme cluster and
  // one code point, no words, no variation selectors, no ZWJ sequences.
  const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(PICK)];
  if (graphemes.length !== 1 || [...PICK].length !== 1) {
    throw new Error(`PICK must be exactly one emoji, got: ${JSON.stringify(PICK)}`);
  }

  // Guard 2: the pick must be a real emoji (Extended_Pictographic), not a
  // letter, digit or punctuation mark wearing an emoji costume.
  if (!/\p{Extended_Pictographic}/u.test(PICK)) {
    throw new Error(`PICK is not an emoji: ${JSON.stringify(PICK)}`);
  }

  // Guard 3: keep the artifact tiny and inside the 1–280 character gate.
  const bytes = Buffer.byteLength(PICK, "utf8");
  if (bytes < 1 || bytes > 280) {
    throw new Error(`PICK is ${bytes} bytes, outside the 1–280 gate`);
  }

  // Write it: create /output only if it does not exist yet (recursive mkdir
  // of a missing directory is fine; never chmod / mkdir / rm the directory
  // itself). No trailing newline — the file is exactly the emoji, 4 bytes.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, PICK, { encoding: "utf8", mode: 0o644 });
  // The mode passed to writeFileSync is masked by the process umask, so set
  // the file's mode explicitly afterwards. This chmod touches only the FILE
  // entry.txt itself — never the /output directory.
  chmodSync(OUT_FILE, 0o644);

  // Read-back check: the artifact on disk must be byte-identical to the pick.
  // If the write were ever truncated or re-encoded, fail loudly instead of
  // shipping a broken entry to the gate.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== PICK) {
    throw new Error(
      `entry.txt round-trip mismatch: wrote ${JSON.stringify(PICK)}, read back ${JSON.stringify(written)}`,
    );
  }
}

main();
