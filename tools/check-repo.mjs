// Fails when a fact this set depends on stops being true: the manifests, the guide, the patterns and
// their shape, the guide's table, and the links between them.
// Usage: node tools/check-repo.mjs [repo-root], from any folder. Prints one problem per line, exits 1 if there is any.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = process.argv[2] ?? join(import.meta.dirname, '..');
const GUIDE = 'pick';
const CREW = 'crew';
// The fifteen from the video, which references/video.md lists.
const FROM_VIDEO = [
  'prompt-chaining', 'routing', 'parallelization', 'tool-use', 'react-loop',
  'plan-and-execute', 'orchestrator-workers', 'handoff', 'evaluator-optimizer', 'best-of-n',
  'rag', 'memory', 'guardrails', 'human-in-the-loop', 'retry-and-recovery',
];
const PATTERNS = ['interview', ...FROM_VIDEO, CREW];
const KEYS = ['name', 'description', 'argument-hint', 'disable-model-invocation'];
// The crew lasts longer than one job, so it has its own parts.
const CREW_PARTS = ['## Start', '## A task', '## Hire', '## Review', '**Stop rule:**', '**Proof:**', '`references/members.md`'];
const PARTS = ['**Use it when**', '**Skip it when**', '## Run it', '**Stop rule:**', '**Proof:**', '`references/your-app.md`'];
const MAX_WORDS = 400;

const problems = [];
const bad = (message) => problems.push(message);
const at = (...parts) => join(root, ...parts);
const read = (file) => (existsSync(at(file)) ? readFileSync(at(file), 'utf8').replace(/\r\n/g, '\n') : bad(`${file}: missing`) && undefined);
const words = (text) => text.split(/\s+/).filter(Boolean).length;

function json(file) {
  try {
    return JSON.parse(read(file) ?? '{}');
  } catch (error) {
    bad(`${file}: not valid JSON (${error.message})`);
    return {};
  }
}

// One-line `key: value` pairs only, which is all these files use.
function frontMatter(source) {
  const block = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!block) return undefined;
  return Object.fromEntries(block[1].split('\n').map((line) => {
    const pair = line.match(/^([\w-]+): (.+)$/);
    // Strict readers, such as GitHub's, stop at a colon or a comment sign inside text without quotes.
    if (pair && !/^["'[{]/.test(pair[2]) && /: | #/.test(pair[2])) return [`${pair[1]} (needs quotes)`, pair[2]];
    return pair ? [pair[1], pair[2].replace(/^"(.*)"$/, '$1')] : [line, undefined];
  }));
}

const plugin = json('.claude-plugin/plugin.json');
const market = json('.claude-plugin/marketplace.json');
for (const key of ['name', 'version', 'description', 'license']) if (!plugin[key]) bad(`plugin.json: "${key}" is missing`);
if (market.plugins?.length !== 1) bad('marketplace.json: expected exactly one plugin');
else {
  const [entry] = market.plugins;
  if (entry.name !== plugin.name) bad(`marketplace.json: plugin is called "${entry.name}", plugin.json says "${plugin.name}"`);
  if (entry.source !== './') bad('marketplace.json: source must be "./"');
  if (entry.version) bad('marketplace.json: the version belongs in plugin.json only');
}

if (plugin.version && !(read('CHANGELOG.md') ?? '').includes(`## [${plugin.version}]`)) bad(`CHANGELOG.md: has nothing about version ${plugin.version}`);

const expected = [GUIDE, ...PATTERNS].sort();
const found = existsSync(at('skills'))
  ? readdirSync(at('skills'), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
  : [];
for (const name of expected) if (!found.includes(name)) bad(`skills/${name}: missing`);
for (const name of found) if (!expected.includes(name)) bad(`skills/${name}: not the guide or one of the patterns`);

for (const name of found) {
  const file = `skills/${name}/SKILL.md`;
  const source = read(file);
  if (source === undefined) continue;
  const front = frontMatter(source);
  if (!front) { bad(`${file}: no front matter`); continue; }
  for (const key of Object.keys(front)) if (!KEYS.includes(key)) bad(`${file}: unexpected front matter "${key}"`);
  if (front.name !== name) bad(`${file}: name is "${front.name}"`);
  if (!front.description) bad(`${file}: no description`);

  const body = source.slice(source.indexOf('\n---\n') + 5);

  // Only the guide may take room in every session, so only the guide can be started by the model.
  const typedOnly = front['disable-model-invocation'] === 'true';
  if (name === GUIDE && typedOnly) bad(`${file}: the guide must be open to the model`);
  if (name !== GUIDE && !typedOnly) bad(`${file}: needs "disable-model-invocation: true"`);

  for (const [, target] of source.matchAll(/(?:`|\$\{CLAUDE_SKILL_DIR\}\/)((?:references|scripts)\/[\w./-]+)/g)) {
    if (!existsSync(at(dirname(file), target))) bad(`${file}: points at ${target}, which does not exist`);
    else if (!readFileSync(at(dirname(file), target), 'utf8').trim()) bad(`${file}: points at ${target}, which is empty`);
  }

  if (name === GUIDE) {
    if (!body.includes('`${CLAUDE_SKILL_DIR}/../<command>/SKILL.md`')) bad(`${file}: doesn't say where the patterns' files are`);
    continue;
  }
  for (const part of name === CREW ? CREW_PARTS : PARTS) if (!body.includes(part)) bad(`${file}: has no "${part}"`);
  const stop = body.match(/\*\*Stop rule:\*\*(.*)/)?.[1] ?? '';
  if (!/\d/.test(stop)) bad(`${file}: the stop rule has no number`);
  if (words(body) > MAX_WORDS) bad(`${file}: ${words(body)} words, the ceiling is ${MAX_WORDS}`);
  // The guide opens these as plain files, where nothing is filled in.
  if (name !== CREW && /\$ARGUMENTS|\$\{CLAUDE_|\$\d/.test(body)) bad(`${file}: uses a placeholder, which stays empty when the guide reads the file`);
}

// The guide and the README name every pattern, the source list names the video's, and none names one that doesn't exist.
const tables = {
  [`skills/${GUIDE}/SKILL.md`]: /\| `([\w-]+)` \|$/gm,
  [`skills/${GUIDE}/references/video.md`]: /`([\w-]+)` \|$/gm,
  'README.md': /`\/nihalism:([\w-]+)`/g,
};
for (const [file, pattern] of Object.entries(tables)) {
  const named = new Set([...(read(file) ?? '').matchAll(pattern)].map((match) => match[1]));
  for (const name of file.endsWith('video.md') ? FROM_VIDEO : PATTERNS) if (!named.has(name)) bad(`${file}: does not list ${name}`);
  for (const name of named) if (!expected.includes(name)) bad(`${file}: lists ${name}, which does not exist`);
}

for (const problem of problems) console.log(problem);
console.log(problems.length ? `${problems.length} problems` : `ok: ${found.length} skills`);
process.exitCode = problems.length ? 1 : 0;
