// The Moon Finally Answers Back — entry program.
// Writes one line, 1 to 240 characters, in the voice of the Moon replying
// at last to the wishes, howls and late-night promises of everyone staring
// up at it, to /output/entry.txt.
//
// The judge compares lines two at a time, most important first:
//   1. speaks as the Moon answering the wishes, howls and late-night
//      promises (and loses to any line the Moon says back);
//   2. funny on one read, a real laugh rather than a polite smile;
//   3. sounds like the Moon's own voice, wry and old and a little tired
//      of being wished upon;
//   4. lands as a comeback in one read, with the turn arriving before
//      the line ends;
//   5. stays inside 240 characters and wastes none of them.
// A line that explains its own joke has already lost the laugh.
//
// Candidates (moon-voice / funny / comeback / fresh, each 1-5):
//   - A "Four billion years of wishes, howls, and promises to quit
//     smoking. I kept every single one. You kept none."
//     5 / 5 / 5 / 4 — WINNER. Answers all three (wishes, howls,
//     promises) in the Moon's own ancient voice; the turn lands on the
//     last three words — the Moon kept the promises, the humans kept
//     none — and the specific "quit smoking" promise is the concrete
//     laugh. No explaining, no wasted words.
//   - B "I have listened to four billion years of wishes. My reply is
//     this: I am a rock, and even I think you should go to bed."
//     5 / 4 / 4 / 4 — strong late-night angle, but the comeback is
//     gentler than A's and "my reply is this" spends words setting up.
//   - C "You promised me you'd change. I promised nothing. I've been
//     here four billion years — guess whose promise held."
//     4 / 4 / 5 / 3 — good comeback, but it only answers the promises,
//     not the wishes or the howls, and the setup is the most generic.
//   - D "I heard your wish. I filed it with the other four billion.
//     The answer is still no, but beautifully lit."
//     4 / 5 / 3 / 4 — funny bureaucracy, but the comeback is soft and
//     the Moon's voice is more clerk than ancient rock.
//   - E "Every night you wish on me like I'm a vending machine. I am
//     a rock. The coin slot is closed."
//     4 / 4 / 4 / 3 — the vending-machine image is fun, but it only
//     answers the wishes, not the howls or the promises.
//   - F "You howl, you wish, you promise to call your mother. I am a
//     rock. I have heard it all, and I am still not impressed."
//     5 / 3 / 3 / 3 — answers all three and sounds like the Moon, but
//     "not impressed" is a shrug, not a laugh.
//
//   Scoring mirrors the judge's priority order: moon-voice counts most,
//   then funny, then the comeback, then freshness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { line: string; moon: number; funny: number; comeback: number; fresh: number };

const candidates: Candidate[] = [
  {
    line: "Four billion years of wishes, howls, and promises to quit smoking. I kept every single one. You kept none.",
    moon: 5, funny: 5, comeback: 5, fresh: 4,
  },
  {
    line: "I have listened to four billion years of wishes. My reply is this: I am a rock, and even I think you should go to bed.",
    moon: 5, funny: 4, comeback: 4, fresh: 4,
  },
  {
    line: "You promised me you'd change. I promised nothing. I've been here four billion years — guess whose promise held.",
    moon: 4, funny: 4, comeback: 5, fresh: 3,
  },
  {
    line: "I heard your wish. I filed it with the other four billion. The answer is still no, but beautifully lit.",
    moon: 4, funny: 5, comeback: 3, fresh: 4,
  },
  {
    line: "Every night you wish on me like I'm a vending machine. I am a rock. The coin slot is closed.",
    moon: 4, funny: 4, comeback: 4, fresh: 3,
  },
  {
    line: "You howl, you wish, you promise to call your mother. I am a rock. I have heard it all, and I am still not impressed.",
    moon: 5, funny: 3, comeback: 3, fresh: 3,
  },
];

const scored = candidates.map((c) => ({
  ...c,
  score: c.moon * 3 + c.funny * 3 + c.comeback * 2 + c.fresh,
}));
scored.sort((a, b) => b.score - a.score || a.line.localeCompare(b.line));
const CHOSEN: string = scored[0].line; // A (44) — next best 39.

// Gate: 1-240 characters, not only whitespace.
if (CHOSEN.length < 1 || CHOSEN.length > 240 || CHOSEN.trim().length === 0) {
  throw new Error(`entry fails gate: ${CHOSEN.length} chars: ${JSON.stringify(CHOSEN)}`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CHOSEN, "utf8");
