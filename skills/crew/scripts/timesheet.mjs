// Who of the crew worked, how often, and roughly what it used.
// Reads the records Claude Code keeps on this computer for this folder. It sends nothing anywhere.
// Usage: node timesheet.mjs [--days 30] [--project <folder>]
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const option = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at > 0 ? process.argv[at + 1] : fallback;
};
const days = Number(option('days', '30'));
const folder = option('project', '.');
if (!(days > 0) || !folder || !existsSync(folder)) {
  console.error('Usage: node timesheet.mjs [--days 30] [--project <folder>]');
  process.exit(1);
}
const project = realpathSync(resolve(folder));
const since = Date.now() - days * 24 * 60 * 60 * 1000;

// The project can have agents that don't belong to the crew. CREW.md lists who does, one to a line, under "Who is here".
const page = join(project, 'CREW.md');
const crew = existsSync(page) ? readFileSync(page, 'utf8') : '';
const here = crew.split(/^## /m).find((part) => /^who is here/i.test(part)) ?? crew;
const onCrew = (name) => [...here.matchAll(/^[-*]\s+[*`]*([\p{L}\p{N}_-]+)/gmu)].some(([, listed]) => listed === name);

const agentsDir = join(project, '.claude', 'agents');
const members = existsSync(agentsDir)
  ? readdirSync(agentsDir).filter((file) => file.endsWith('.md'))
    .map((file) => readFileSync(join(agentsDir, file), 'utf8').match(/^name:\s*["']?([^"'\n]+?)["']?\s*$/m)?.[1])
    .filter((name) => name && onCrew(name)).sort()
  : [];
if (!members.length) {
  console.log('Nobody is on this crew: no agent in .claude/agents/ is listed in CREW.md.');
  process.exit(0);
}

// Claude Code names a project's records after its path, with every other character turned into a dash.
const records = join(process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude'), 'projects', project.replace(/[^a-zA-Z0-9]/g, '-'));
if (!existsSync(records)) {
  console.log(`Can't tell: Claude Code has no records for ${project} on this computer.`);
  process.exit(0);
}

const sheet = new Map(members.map((name) => [name, { runs: 0, last: 0, read: 0, wrote: 0 }]));
let oldest = Infinity;
for (const session of readdirSync(records, { withFileTypes: true })) {
  const dir = join(records, session.name, 'subagents');
  if (!session.isDirectory() || !existsSync(dir)) continue;
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.meta.json')) continue;
    let who;
    try { who = JSON.parse(readFileSync(join(dir, file), 'utf8')).agentType; } catch { continue; }
    const row = sheet.get(who);
    const log = join(dir, file.replace('.meta.json', '.jsonl'));
    if (!row || !existsSync(log)) continue;

    // One answer can take several lines, all with the same id and the same usage. The last one is complete.
    const answers = new Map();
    let last = 0;
    for (const line of readFileSync(log, 'utf8').split('\n')) {
      let entry;
      try { entry = JSON.parse(line); } catch { continue; }
      const when = Date.parse(entry.timestamp ?? '');
      if (when) { last = Math.max(last, when); oldest = Math.min(oldest, when); }
      if (when >= since && entry.type === 'assistant' && entry.message?.usage) answers.set(entry.message.id, entry.message.usage);
    }
    if (last < since) continue;
    row.runs += 1;
    row.last = Math.max(row.last, last);
    for (const use of answers.values()) {
      row.read += (use.input_tokens ?? 0) + (use.cache_creation_input_tokens ?? 0) + (use.cache_read_input_tokens ?? 0);
      row.wrote += use.output_tokens ?? 0;
    }
  }
}

const day = (time) => (time ? new Date(time).toLocaleDateString('sv-SE') : 'never'); // Sweden writes 2027-01-02
const thousands = (count) => `${Math.round(count / 1000)}k`;
console.log(`Last ${days} days in ${project}\n`);
console.log('| Member | Times it worked | Last time | Tokens read | Tokens written |\n|---|---|---|---|---|');
for (const [name, row] of sheet) console.log(`| ${name} | ${row.runs} | ${day(row.last)} | ${thousands(row.read)} | ${thousands(row.wrote)} |`);
console.log(oldest === Infinity
  ? "\nCan't tell more: no member has a record here yet."
  : `\nThe oldest record is from ${day(oldest)}. Claude Code deletes old records, after 30 days unless you changed that, and other computers are not counted.`);
