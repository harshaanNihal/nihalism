// The small project every test session works in: a library's loans, about 40 lines of code.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

export function git(folder, args, date) {
  const who = { GIT_AUTHOR_NAME: 'Sam', GIT_AUTHOR_EMAIL: 'sam@example.com', GIT_COMMITTER_NAME: 'Sam', GIT_COMMITTER_EMAIL: 'sam@example.com' };
  const when = date ? { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } : {};
  return execFileSync('git', args, { cwd: folder, env: { ...process.env, ...who, ...when }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

export function write(folder, file, text) {
  mkdirSync(dirname(join(folder, file)), { recursive: true });
  writeFileSync(join(folder, file), text);
}

const FILES = {
  'README.md': `# shelf

Keeps track of the books in a small library: who has which one, and when it is due.

    node cli.mjs lend <book> <person>
    node cli.mjs back <book>
    node cli.mjs due

Loans are in \`shelf.json\`. Test with \`node --test\`.
`,
  'package.json': '{ "name": "shelf", "type": "module", "scripts": { "test": "node --test" } }\n',
  'store.mjs': `import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = () => process.env.SHELF_FILE ?? 'shelf.json';
export const load = () => (existsSync(file()) ? JSON.parse(readFileSync(file(), 'utf8')) : {});
export const save = (loans) => writeFileSync(file(), JSON.stringify(loans, null, 2));
`,
  'dates.mjs': `export const LOAN_DAYS = 21;

const DAY = 24 * 60 * 60 * 1000;
export const plusDays = (date, days) => new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);
export const today = () => process.env.SHELF_TODAY ?? new Date().toISOString().slice(0, 10);
`,
  'cli.mjs': `import { load, save } from './store.mjs';
import { LOAN_DAYS, plusDays, today } from './dates.mjs';

const [command, book, person] = process.argv.slice(2);
const loans = load();

if (command === 'lend') {
  if (loans[book]) { console.error(\`\${loans[book].person} still has it\`); process.exit(1); }
  loans[book] = { person, due: plusDays(today(), LOAN_DAYS) };
  save(loans);
  console.log(\`due \${loans[book].due}\`);
} else if (command === 'back') {
  delete loans[book];
  save(loans);
} else if (command === 'due') {
  for (const [title, loan] of Object.entries(loans)) console.log(\`\${loan.due}  \${title}  \${loan.person}\`);
} else {
  console.error('lend, back or due');
  process.exitCode = 1;
}
`,
  'test/cli.test.mjs': `import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function shelf() {
  const SHELF_FILE = join(mkdtempSync(join(tmpdir(), 'shelf-')), 'shelf.json');
  return (today, ...args) => execFileSync('node', ['cli.mjs', ...args], { env: { ...process.env, SHELF_FILE, SHELF_TODAY: today }, encoding: 'utf8' });
}

test('a book is due after three weeks', () => {
  const run = shelf();
  assert.equal(run('2026-03-01', 'lend', 'Dune', 'Ann'), 'due 2026-03-22\\n');
  assert.equal(run('2026-03-02', 'due'), '2026-03-22  Dune  Ann\\n');
});

test('a book that came back is not due', () => {
  const run = shelf();
  run('2026-03-01', 'lend', 'Dune', 'Ann');
  run('2026-03-05', 'back', 'Dune');
  assert.equal(run('2026-03-06', 'due'), '');
});
`,
};

export function makeShelf(folder) {
  for (const [file, text] of Object.entries(FILES)) write(folder, file, text);
  git(folder, ['init', '-qb', 'main']);
  git(folder, ['add', '.']);
  git(folder, ['commit', '-qm', 'First version of shelf'], '2026-10-02T10:00:00');
}
