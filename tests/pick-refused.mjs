// The guide may not open a pattern's file: does it give the command that works without it? It uses your Claude Code account.
// `claude plugin eval` can't test this, because it always lets Claude read the plugin. Run: node tests/pick-refused.mjs --out <new folder> [--runs 1]
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { count, inParallel, newFolder, option, session } from './crew/claude.mjs';

const CASES = {
  'best-of-n': "Use the best of N pattern to write the sentence that greets new readers of our library's newsletter.",
  memory: "/nihalism:pick Every session Claude writes \"Libary\" in the heading of our newsletter again, and I correct it again. Set up whatever stops that for good.",
};
const runs = count('runs', 1);
const out = newFolder(option('out'));
let failed = 0;
await inParallel(Object.entries(CASES).flatMap(([command, ask]) => Array.from({ length: runs }, (_, run) => async () => {
  const folder = join(out, `${command}-${run + 1}`);
  mkdirSync(folder);
  const { ran, said, cost } = await session(folder, 'pick', ask, { plugin: true, allowed: [] });
  const pass = ran && said.includes(`/nihalism:${command}`);
  failed += !pass;
  console.log(`${pass ? 'pass' : 'FAIL'}  ${command}-${run + 1}  ${ran ? 'Claude ran' : 'Claude did not run'}  $${cost.toFixed(3)}`);
})), 4);
process.exitCode = failed ? 1 : 0;
