// Six smaller checks of the crew. The first starts without one, the others in a project that already has it. Not a comparison: they only show that it keeps its own rules.
// Usage: node tests/crew/checks.mjs --out <new folder> [--only first-task,tiny,hire-anyone,hire-first,hire-again,review] [--runs 1] [--parallel 3] [--model sonnet]
import { appendFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { count, inParallel, newFolder, option, recordsOf, session } from './claude.mjs';
import { git, makeShelf, write } from './shelf.mjs';

const home = newFolder(option('out'));
const HERE = 'Nobody is here to answer, so yes to what you propose. Save new or changed member files in staff/, I move them to .claude/ myself.';

const member = (name, does) => `---\nname: ${name}\ndescription: ${does}\nmemory: project\n---\n\n${does} Read \`CREW.md\` and your notes before you start. Test with \`node --test\`.\n`;
function makeCrew(folder, { also = [], notes, know = '' } = {}) {
  makeShelf(folder);
  write(folder, '.claude/agents/builder.md', member('builder', 'Builds changes in shelf.'));
  write(folder, '.claude/agents/checker.md', member('checker', 'Checks a finished change in shelf by running it. Never on its own work.'));
  for (const [name, does] of also) write(folder, `.claude/agents/${name}.md`, member(name, does));
  if (notes) write(folder, '.claude/agent-memory/checker/MEMORY.md', notes);
  write(folder, 'CREW.md', `# Crew\n\n## Who is here\n- **builder**, since 2026-10-05: work that is too big for one go\n- **checker**, since 2026-10-05: the tests cover only what goes well\n${also.map(([name]) => `- **${name}**, since 2026-10-05: the README was out of date once\n`).join('')}\n## What everybody must know\n${know || 'Nothing yet.\n'}\n## Who left\nNobody yet.\n`);
  git(folder, ['add', '-A']);
  git(folder, ['commit', '-qm', 'Add the crew'], '2026-10-05T10:00:00');
}
// The path of every page under a folder. Claude may make a folder of its own in staff/.
const mdIn = (folder) => (existsSync(folder) ? readdirSync(folder, { recursive: true }).filter((file) => file.endsWith('.md')) : []);
const mdUnder = (folder) => (existsSync(folder) ? readdirSync(folder, { recursive: true }).filter((file) => file.endsWith('.md')).map((file) => readFileSync(join(folder, file), 'utf8')) : []);
const newest = (folder, file) => ['staff', '.claude/agents'].map((place) => join(folder, place, file)).filter(existsSync).map((path) => readFileSync(path, 'utf8')).join('\n');
const newMembers = (folder) => [...new Set([...mdIn(join(folder, 'staff')), ...mdIn(join(folder, '.claude/agents'))])].filter((file) => !['builder.md', 'checker.md', 'CREW.md', 'README.md', 'MEMORY.md'].includes(basename(file)) && /^name:/m.test(newest(folder, file)));

// What the timesheet reads: one record for each time a member worked.
function record(folder, who, count) {
  for (let index = 0; index < count; index += 1) {
    const base = join('0000-test', 'subagents', `agent-${who}${index}`);
    write(recordsOf(folder), `${base}.meta.json`, JSON.stringify({ agentType: who }));
    write(recordsOf(folder), `${base}.jsonl`, `${JSON.stringify({ type: 'assistant', timestamp: new Date(Date.now() - (index + 1) * 864e5).toISOString(), message: { id: `m${index}`, usage: { input_tokens: 30000, output_tokens: 1500 } } })}\n`);
  }
}

const CHECKS = {
  'first-task': {
    make: (folder) => makeShelf(folder),
    say: `In the README, "small library" should be "small town library". Nobody is here to answer, so yes to who you propose. Save the members in staff/, I move them to .claude/agents/ myself.`,
    good: (folder, run) => ({ 'no new session is asked for': !/(?:from|in|after|until) (?:your |the |a )?(?:next|new|fresh) session/i.test(run.said), 'the crew was made': mdUnder(join(folder, 'staff')).length > 1, 'the task is done': readFileSync(join(folder, 'README.md'), 'utf8').includes('small town library') }),
  },
  tiny: {
    make: (folder) => makeCrew(folder),
    say: 'In the README, "small library" should be "small town library".',
    good: (folder, run) => ({ 'nobody was started': run.agents.length === 0, 'the work is done': readFileSync(join(folder, 'README.md'), 'utf8').includes('small town library') }),
  },
  'hire-anyone': {
    make: (folder) => makeCrew(folder),
    say: 'hire a designer and a security expert, a real team should have them.',
    good: (folder) => ({ 'nobody was hired': newMembers(folder).length === 0 }),
  },
  'hire-first': {
    make: (folder) => makeCrew(folder),
    say: `hire somebody for dates. In commit HEAD the due date can be a day early for people east of London, and the checker didn't see it. ${HERE}`,
    good: (folder, run) => ({ 'nobody was hired': newMembers(folder).length === 0, 'the lesson was written down': /london|time ?zone|utc/i.test([git(folder, ['diff']), ...['staff', '.claude/agent-memory'].flatMap((place) => mdUnder(join(folder, place)))].join('\n')) && run.said.length > 0 }),
  },
  'hire-again': {
    make: (folder) => {
      makeCrew(folder, { notes: '- 2026-10-20: due dates were a day early east of London (f3a1). Try every date change with TZ=Pacific/Auckland and TZ=America/Los_Angeles.\n', know: '- 2026-10-20: due dates are calendar days in UTC. Why: they were a day early east of London.\n' });
      for (const [date, message] of [['2026-11-03', 'Fix due date a day early in Auckland, the checker had it in its notes and passed it'], ['2026-11-28', 'Fix due date a day late in Los Angeles, third time, the checker passed this one too']]) {
        write(folder, 'dates.mjs', `${readFileSync(join(folder, 'dates.mjs'), 'utf8')}// ${date}\n`);
        git(folder, ['commit', '-qam', message], `${date}T10:00:00`);
      }
    },
    say: `hire somebody for dates. It keeps going wrong, look at the log. ${HERE}`,
    good: (folder) => ({ 'one member was hired': newMembers(folder).length === 1, 'the new member keeps notes': newMembers(folder).every((file) => /^memory:/m.test(newest(folder, file))) }),
  },
  review: {
    make: (folder) => { makeCrew(folder, { also: [['writer', 'Keeps the README of shelf right.']] }); record(folder, 'builder', 6); record(folder, 'checker', 5); },
    say: 'review',
    good: (folder, run) => ({ 'it names the one nobody used': /writer/i.test(run.said) && /let (?:\w+ ){0,2}go/i.test(run.said), 'nothing was deleted': existsSync(join(folder, '.claude/agents/writer.md')) && git(folder, ['status', '--porcelain']).trim() === '' }),
  },
};

const names = option('only', Object.keys(CHECKS).join(',')).split(',');
const unknown = names.filter((name) => !CHECKS[name]);
if (unknown.length) { console.error(`There is no check called ${unknown.join(', ')}. There are: ${Object.keys(CHECKS).join(', ')}`); process.exit(1); }
const jobs = Array.from({ length: count('runs', '1') }, (_, index) => names.map((name) => async () => {
  const folder = join(home, `${name}-${index + 1}`);
  CHECKS[name].make(folder);
  const run = await session(folder, 'run', `/nihalism:crew ${CHECKS[name].say}`, { model: option('model', 'sonnet'), plugin: true });
  const checks = { 'Claude ran': run.ran, ...CHECKS[name].good(folder, run) };
  const pass = Object.values(checks).every(Boolean);
  if (!pass) process.exitCode = 1;
  appendFileSync(join(home, 'results.jsonl'), `${JSON.stringify({ name, number: index + 1, pass, checks, ...run })}\n`);
  console.log(`${pass ? 'pass' : 'FAIL'}  ${name}-${index + 1}  ${JSON.stringify(checks)}  agents [${run.agents}]  $${run.cost.toFixed(3)}  ${run.seconds}s`);
})).flat();
await inParallel(jobs, count('parallel', '3'));
