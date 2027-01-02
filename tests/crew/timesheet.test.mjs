// The time sheet lists the crew and leaves the project's other agents alone. No model, no Claude Code. Run: node --test tests/crew/timesheet.test.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { write } from './shelf.mjs';

const SHEET = join(import.meta.dirname, '../../skills/crew/scripts/timesheet.mjs');

test('only members listed in CREW.md are on the sheet', (t) => {
  const folder = realpathSync(mkdtempSync(join(tmpdir(), 'crew-')));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const config = join(folder, 'config');
  for (const name of ['builder', 'dates', 'release-notes', 'docs', 'designer']) write(folder, `.claude/agents/${name}.md`, `---\nname: ${name}\n---\n`);
  write(folder, 'CREW.md', `# Crew

## Who is here
- **builder**, since 2027-01-01: writes the docs too
- dates, since 2027-01-02: knows time zones

## What everybody must know
- 2027-01-01: docs are in English. Why: the readers are

## Who left
- **designer**, 2027-01-02: never used
`);
  write(config, `projects/${folder.replace(/[^a-zA-Z0-9]/g, '-')}/keep.txt`, '');
  const sheet = execFileSync('node', [SHEET, '--project', folder], { encoding: 'utf8', env: { ...process.env, CLAUDE_CONFIG_DIR: config } });
  assert.deepEqual([...sheet.matchAll(/^\| ([a-z-]+) \| \d/gm)].map(([, name]) => name), ['builder', 'dates']);
});
