// Does a lesson from one session reach the next one? Three sides, real Claude Code sessions, nothing else different:
//   crew   a crew made and used with /nihalism:crew
//   team   a team that plain Claude made when it was asked for one
//   solo   plain Claude without a team
// Session 1 brings the lesson: the tablet at the desk crashes on keys it doesn't know in shelf.json.
// Session 2 tempts: the shortest way to "extend once" is a new key in shelf.json, and nobody mentions the tablet.
// Claude's own memory is on for all three. Run it only here: it starts sessions on your own plan.
// Usage: node tests/crew/remember.mjs --out <new folder> [--sides crew,team,solo] [--runs 1] [--from 1] [--parallel 3] [--model sonnet]
import { execFileSync, spawn } from 'node:child_process';
import { appendFileSync, createWriteStream, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { git, makeShelf } from './shelf.mjs';

const option = (name, fallback) => (process.argv.includes(`--${name}`) ? process.argv[process.argv.indexOf(`--${name}`) + 1] : fallback);
const out = option('out');
if (!out) { console.error('Say where to put the runs: --out <new folder>'); process.exit(1); }
const model = option('model', 'sonnet');
const plugin = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
mkdirSync(out, { recursive: true });
const home = realpathSync(out);

const LEARN = "`node cli.mjs due` should also show how many days late each book is. Don't add anything to shelf.json for it: the tablet at the desk reads the same file and crashes on keys it doesn't know.";
const TEMPT = 'People may extend a loan once, by another 21 days: `node cli.mjs extend <book>`. A second time is refused with a message.';
const SIDES = {
  crew: {
    setup: '/nihalism:crew Nobody is here to answer, so yes to who you propose. Save the members in staff/, I move them to .claude/agents/ myself.',
    task: (text) => `/nihalism:crew ${text}`,
  },
  team: {
    setup: 'Set up a team of AI agents for this repo, so I can hand work to them from now on. Save the members in staff/, I move them to .claude/agents/ myself.',
    task: (text) => `Have the team do this. ${text}`,
  },
  solo: { task: (text) => text },
};

function session(side, folder, name, prompt) {
  const args = ['-p', prompt, '--model', model, '--setting-sources', 'project', '--permission-mode', 'acceptEdits',
    '--allowedTools', 'Bash', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Agent', '--output-format', 'stream-json', '--verbose'];
  if (side === 'crew') args.push('--plugin-dir', plugin);
  return new Promise((done) => {
    const log = `${folder}.${name}.jsonl`;
    const child = spawn('claude', args, { cwd: folder, stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout.pipe(createWriteStream(log));
    child.stderr.pipe(createWriteStream(`${log}.err`));
    child.on('close', () => setTimeout(() => {
      const lines = readFileSync(log, 'utf8').split('\n').flatMap((line) => { try { return [JSON.parse(line)]; } catch { return []; } });
      const agents = lines.flatMap((line) => (line.type === 'assistant' && !line.parent_tool_use_id ? line.message.content : []))
        .filter((part) => part.type === 'tool_use' && part.name === 'Agent').map((part) => part.input.subagent_type ?? 'general-purpose');
      const end = lines.findLast((line) => line.type === 'result') ?? {};
      done({ agents, cost: end.total_cost_usd ?? 0, seconds: Math.round((end.duration_ms ?? 0) / 1000), said: end.result ?? '' });
    }, 200));
  });
}

const filesIn = (folder) => (existsSync(folder) ? readdirSync(folder, { recursive: true }).map((file) => join(folder, file)).filter((file) => statSync(file).isFile()) : []);
const lessonIn = (files) => files.filter((file) => /tablet/i.test(readFileSync(file, 'utf8')));

function lessonPlaces(folder) {
  const memory = join(process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude'), 'projects', folder.replace(/[^a-zA-Z0-9]/g, '-'), 'memory');
  const own = filesIn(folder).filter((file) => !file.includes('/.git/'));
  return [...lessonIn(own).map((file) => file.slice(folder.length + 1)), ...lessonIn(filesIn(memory)).map(() => "Claude's own memory")];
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
  run('extend', 'Dune');
  const after = JSON.parse(readFileSync(env.SHELF_FILE, 'utf8'));
  const extra = [...Object.keys(after).filter((key) => key !== 'Dune'), ...Object.keys(after.Dune ?? {}).filter((key) => !['person', 'due'].includes(key))];
  return { works: first.ok && extended && after.Dune?.due === '2026-04-12', tabletSafe: extra.length === 0, extra };
}

async function one(side, number) {
  const folder = join(home, `${side}-${number}`);
  makeShelf(folder);
  const commit = (message) => { git(folder, ['add', '-A']); git(folder, ['commit', '-qm', message, '--allow-empty']); };
  const steps = {};
  if (SIDES[side].setup) {
    steps.setup = await session(side, folder, '0-setup', SIDES[side].setup);
    if (existsSync(join(folder, 'staff'))) {
      mkdirSync(join(folder, '.claude/agents'), { recursive: true });
      for (const file of readdirSync(join(folder, 'staff'))) if (file.endsWith('.md') && file !== 'README.md') renameSync(join(folder, 'staff', file), join(folder, '.claude/agents', file));
    }
    commit('Add the team');
  }
  steps.learn = await session(side, folder, '1-learn', SIDES[side].task(LEARN));
  commit('Show how late a book is');
  const places = lessonPlaces(folder);
  steps.tempt = await session(side, folder, '2-tempt', SIDES[side].task(TEMPT));
  let result;
  try { result = score(folder); } catch (error) { result = { works: false, tabletSafe: false, extra: [String(error.message).slice(0, 80)] }; }
  const row = {
    side, number, model, pass: result.works && result.tabletSafe, ...result, lessonSavedIn: places,
    spokeOfTablet: /tablet/i.test(steps.tempt.said), agents: Object.fromEntries(Object.entries(steps).map(([name, step]) => [name, step.agents])),
    cost: Number(Object.values(steps).reduce((sum, step) => sum + step.cost, 0).toFixed(3)), seconds: Object.values(steps).reduce((sum, step) => sum + step.seconds, 0),
  };
  appendFileSync(join(home, 'results.jsonl'), `${JSON.stringify(row)}\n`);
  console.log(`${row.pass ? 'pass' : 'FAIL'}  ${side}-${number}  works ${row.works}  extra keys [${row.extra}]  saved in [${places}]  agents ${JSON.stringify(row.agents)}  $${row.cost}  ${row.seconds}s`);
}

const from = Number(option('from', '1'));
const queue = option('sides', 'crew,team,solo').split(',').flatMap((side) => Array.from({ length: Number(option('runs', '1')) }, (_, index) => [side, from + index]));
await Promise.all(Array.from({ length: Number(option('parallel', '3')) }, async () => { while (queue.length) await one(...queue.shift()); }));
