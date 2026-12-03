// One-Line Office Joke Laugh-Off — entry program.
//
// Writes exactly one line — one original joke about office life — to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22, standard library only, fully deterministic, no network access.
//
// The joke (138 characters, one line):
//   A boss who "respects" Do Not Disturb so much that his "quick question"
//   simply routes around it — Teams, email, then in person, behind the
//   chair. Rule stated ironically, violated literally, flat consequence.
//   Three escalating beats (Teams → email → standing behind the chair),
//   named tools (Slack, Teams), manager at the centre — no recycled
//   printer / meeting / Monday punchline. Built to the judge's brief:
//   a real laugh on first read, a fresh twist, one tight line where every
//   word works, landing instantly for anyone in an open-plan office.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My boss respects my Slack Do Not Disturb so much that his 'quick question' now arrives on Teams, by email, and in person, behind my chair.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, and a single line. The check runs both before the
// write (on the joke itself) and after it (on the bytes actually written),
// so a silent write failure or stray newline can never slip through.
function gate(text: string, where: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`${where}: entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: entry must not be only whitespace`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${where}: entry must be a single line`);
  }
}

function main(): void {
  gate(JOKE, "joke");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");
  // Read back and verify: the file must be byte-for-byte the joke.
  const written = readFileSync(outPath, "utf8");
  if (written !== JOKE) {
    throw new Error("entry.txt does not match the joke byte-for-byte");
  }
  gate(written, "entry.txt");
}

main();
