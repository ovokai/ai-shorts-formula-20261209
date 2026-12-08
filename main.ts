// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the formula to <OUT_DIR>/entry.txt.
// Gate: entry.txt must be UTF-8 text of 1-280 characters.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The formula, compressed to fit the 280-character gate. It names the hook
// template (opening frame, first line, open loop), the caption system
// (word-by-word, font, placement, highlight rule), the second-by-second
// retention beats applied to the example Short, the tool chain with exact
// settings, and how the locks carry into the next episode.
const ENTRY =
  "HOOK 0-2s: 06:00 alarm; text 'AI FARMED ALL NIGHT'; voice 'Richer overnight.' Loop: win? " +
  "CAPS: word-by-word, bold white, yellow $, low third. " +
  "BEATS 0-2 hook, 2-9 logs 02:00,03:30,05:00, 9-17 fail, 17-26 balance, 26-30 'Tomorrow?' " +
  "TOOLS: CapCut, 11Labs, 9:16, cut 1.5; same lock.";

// Resolve the output directory: the grader's mount wins, local fallback
// keeps `node main.ts` working on a developer machine.
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return join(process.cwd(), "output");
}

// Clear ONLY the contents of outDir. Never remove or chmod outDir itself:
// the grader mounts it read-only at the parent level and fails if touched.
function clearContents(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
}

// Entry point: validate the gate, then write entry.txt deterministically.
function main(): void {
  const text = ENTRY.trim();
  // The gate rejects anything outside 1-280 characters, so fail loudly
  // here instead of shipping an invalid entry.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside gate 1-280`);
  }
  const outDir = resolveOutDir();
  clearContents(outDir);
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
