// The time sheet lists the crew and leaves the project's other agents alone. No model, no Claude Code. Run: node --test tests/crew/timesheet.test.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { write } from './shelf.mjs';

const SHEET = join(import.meta.dirname, '../../skills/crew/scripts/timesheet.mjs');

test('only members named in CREW.md are on the sheet', (t) => {
  const folder = realpathSync(mkdtempSync(join(tmpdir(), 'crew-')));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const config = join(folder, 'config');
  for (const name of ['builder', 'release-notes']) write(folder, `.claude/agents/${name}.md`, `---\nname: ${name}\n---\n`);
  write(folder, 'CREW.md', '# Crew\n\n- **builder**, since 2027-01-01: writes the release notes too\n');
  write(config, `projects/${folder.replace(/[^a-zA-Z0-9]/g, '-')}/keep.txt`, '');
  const sheet = execFileSync('node', [SHEET, '--project', folder], { encoding: 'utf8', env: { ...process.env, CLAUDE_CONFIG_DIR: config } });
  assert.match(sheet, /\| builder \|/);
  assert.doesNotMatch(sheet, /release-notes/);
});
