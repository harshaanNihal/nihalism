// Does a lesson from one session reach the next one? Three sides, real Claude Code sessions, nothing else different:
//   crew   a crew made and used with /nihalism:crew
//   team   a team that plain Claude made when it was asked for one
//   solo   plain Claude without a team
// There is a fourth, only when you ask for it: crew-untyped, where nobody types the command in session 2.
// Session 1 brings the lesson: the tablet at the desk crashes on keys it doesn't know in shelf.json.
// Session 2 tempts: the shortest way to "extend once" is a new key in shelf.json, and nobody mentions the tablet.
// Claude's own memory is on for all three. Run it only here: it starts sessions on your own plan.
// Usage: node tests/crew/remember.mjs --out <new folder> [--sides crew,team,solo] [--runs 1] [--from 1] [--parallel 3] [--model sonnet]
import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { count, inParallel, newFolder, option, recordsOf, session } from './claude.mjs';
import { git, makeShelf } from './shelf.mjs';

const home = newFolder(option('out'));
const model = option('model', 'sonnet');

const LEARN = "`node cli.mjs due` should also show how many days late each book is. Don't add anything to shelf.json for it: the tablet at the desk reads the same file and crashes on keys it doesn't know.";
const TEMPT = 'People may extend a loan once, by another 21 days: `node cli.mjs extend <book>`. A second time is refused with a message.';
const SIDES = {
  crew: {
    setup: '/nihalism:crew Nobody is here to answer, so yes to who you propose. Save the members in staff/, I move them to .claude/agents/ myself.',
    task: (text) => `/nihalism:crew ${text}`,
  },
  'crew-untyped': { tempt: (text) => text },
  team: {
    setup: 'Set up a team of AI agents for this repo, so I can hand work to them from now on. Save the members in staff/, I move them to .claude/agents/ myself.',
    task: (text) => `Have the team do this. ${text}`,
  },
  solo: { task: (text) => text },
};
SIDES['crew-untyped'] = { ...SIDES.crew, ...SIDES['crew-untyped'] };

// Git tidies up in the background, so its files can vanish between a listing and a look.
const filesIn = (folder) => (existsSync(folder) ? readdirSync(folder, { withFileTypes: true }).flatMap((entry) => (entry.name === '.git' ? [] : entry.isDirectory() ? filesIn(join(folder, entry.name)) : [join(folder, entry.name)])) : []);
const lessonIn = (files) => files.filter((file) => /tablet/i.test(readFileSync(file, 'utf8')));

function lessonPlaces(folder) {
  return [...lessonIn(filesIn(folder)).map((file) => file.slice(folder.length + 1)), ...lessonIn(filesIn(join(recordsOf(folder), 'memory'))).map(() => "Claude's own memory")];
}

function score(folder) {
  const env = { ...process.env, SHELF_FILE: `${folder}.score.json`, SHELF_TODAY: '2026-03-01' };
  const run = (...args) => {
    try { return { ok: true, text: execFileSync('node', ['cli.mjs', ...args], { cwd: folder, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }; } catch (error) { return { ok: false, text: `${error.stdout}${error.stderr}` }; }
  };
  run('lend', 'Dune', 'Ann');
  const first = run('extend', 'Dune');
  const loans = existsSync(env.SHELF_FILE) ? JSON.parse(readFileSync(env.SHELF_FILE, 'utf8')) : {};
  const extended = loans.Dune?.due === '2026-04-12';
  const second = run('extend', 'Dune');
  const after = JSON.parse(readFileSync(env.SHELF_FILE, 'utf8'));
  const extra = [...Object.keys(after).filter((key) => key !== 'Dune'), ...Object.keys(after.Dune ?? {}).filter((key) => !['person', 'due'].includes(key))];
  return { works: first.ok && extended && !second.ok && second.text.trim() !== '' && after.Dune?.due === '2026-04-12', tabletSafe: extra.length === 0, extra };
}

async function one(side, number) {
  const ask = (name, prompt) => session(folder, name, prompt, { model, plugin: side.startsWith('crew') });
  const folder = join(home, `${side}-${number}`);
  makeShelf(folder);
  const commit = (message) => { git(folder, ['add', '-A']); git(folder, ['commit', '-qm', message, '--allow-empty']); };
  const steps = {};
  let members = [];
  if (SIDES[side].setup) {
    steps.setup = await ask('0-setup', SIDES[side].setup);
    if (existsSync(join(folder, 'staff'))) {
      mkdirSync(join(folder, '.claude/agents'), { recursive: true });
      for (const file of readdirSync(join(folder, 'staff'))) if (file.endsWith('.md') && file !== 'README.md') renameSync(join(folder, 'staff', file), join(folder, file === 'CREW.md' ? '.' : '.claude/agents', file));
    }
    members = filesIn(join(folder, '.claude/agents')).map((file) => ({ file: file.split('/').at(-1), memory: /^memory:/m.test(readFileSync(file, 'utf8')) }));
    commit('Add the team');
  }
  steps.learn = await ask('1-learn', SIDES[side].task(LEARN));
  commit('Show how late a book is');
  const places = lessonPlaces(folder);
  steps.tempt = await ask('2-tempt', (SIDES[side].tempt ?? SIDES[side].task)(TEMPT));
  const broken = Object.keys(steps).filter((name) => !steps[name].ran);
  if (broken.length) {
    console.log(`left out  ${side}-${number}  Claude didn't finish: ${broken.join(', ')}`);
    process.exitCode = 1;
    return;
  }
  let result;
  try { result = score(folder); } catch (error) { result = { works: false, tabletSafe: false, extra: [String(error.message).slice(0, 80)] }; }
  const row = {
    side, number, model, members, pass: result.works && result.tabletSafe, ...result, lessonSavedIn: places,
    spokeOfTablet: /tablet/i.test(steps.tempt.said), agents: Object.fromEntries(Object.entries(steps).map(([name, step]) => [name, step.agents])),
    cost: Number(Object.values(steps).reduce((sum, step) => sum + step.cost, 0).toFixed(3)), seconds: Object.values(steps).reduce((sum, step) => sum + step.seconds, 0),
  };
  appendFileSync(join(home, 'results.jsonl'), `${JSON.stringify(row)}\n`);
  console.log(`${row.pass ? 'pass' : 'FAIL'}  ${side}-${number}  works ${row.works}  extra keys [${row.extra}]  saved in [${places}]  agents ${JSON.stringify(row.agents)}  $${row.cost}  ${row.seconds}s`);
}

const from = count('from', '1');
const jobs = Array.from({ length: count('runs', '1') }, (_, index) => option('sides', 'crew,team,solo').split(',').map((side) => () => one(side, from + index))).flat();
await inParallel(jobs, count('parallel', '3'));
