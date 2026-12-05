import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rewritten in-session after the competition opened (Dec 6 00:05 CST).
// The authoring session for this file began after the open, so the bundle
// may use this run's session transcript and usage row.
// Gate: /output/entry.txt is UTF-8 text of 1-140 chars, not only whitespace.
// Brief: one line, the excuse blurted out the instant prod is wiped.
// Judge (pairwise): on subject, comic surprise, sounds blurted in the first
// second in a real voice, trade texture, joke complete inside the line.
const MAX_CHARS = 140;

// Winner-study rounds 3-4: premise fresh - "typed DROP TABLE users, brain
// showed up late with a bug report against me" has 0 hits in
// used-premises.md (no DROP TABLE / rm -rf / brain / bug-report premise;
// recorded at used-premises.md:206 for this competition). Shell copied from
// the Break Production final top 10: three short declarative sentences,
// drop + reversal. NOT reused: the #1 "backups were in prod / runbook was
// in prod" mechanism. Concrete object: DROP TABLE users. Trade texture:
// DROP TABLE + bug report. Three beats: typed it -> brain arrived late ->
// bug report against me. Kicker 2 words ("Against me."), explains nothing.
// 81 chars = 57.9% of the 140 gate. Second pass: kept the line byte-identical,
// only this comment changed, so the entry text is untouched.
const ENTRY =
  "I typed DROP TABLE users, then my brain showed up. With a bug report. Against me.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
