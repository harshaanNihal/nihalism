// Makes the pages whose source is elsewhere in the repo, before `dev` and `build`: one for each skill, one that
// explains all the patterns under a sheet of drawings of them, and the changelog and contributing pages when
// those files exist. The pages are git-ignored.
// Usage: node scripts/pages-from-skills.mjs. Exits 1 on anything it can't read.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sheet } from '../src/office/drawings.mjs';
import { EXAMPLES } from '../src/office/examples.mjs';
import { face } from '../src/office/face.mjs';
import { PATTERNS } from '../src/office/patterns.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const docs = fileURLToPath(new URL('../src/content/docs', import.meta.url));
const REPO = 'https://github.com/harshaanNihal/nihalism';
// Search engines show about this much. A longer description is cut to its first sentence.
const DESCRIPTION_LENGTH = 160;

const isPattern = new Set(PATTERNS.map(({ name }) => name));

const read = (file) => readFileSync(join(root, file), 'utf8').replace(/\r\n/g, '\n');

function onGitHub(path) {
  if (!existsSync(join(root, path))) throw new Error(`points at ${path}, which does not exist`);
  const view = statSync(join(root, path)).isDirectory() ? 'tree' : 'blob';
  return `${REPO}/${view}/main/${path}`;
}

// Runs `change` on every line that is not part of a fenced code block.
function outsideFences(text, change) {
  let fence;
  return text.split('\n').map((line) => {
    const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (mark && !fence) fence = mark;
    else if (mark?.startsWith(fence)) fence = undefined;
    else if (!fence) return change(line);
    return line;
  }).join('\n');
}

// Where a code span leads, when it names a file of the skill. A person can't open that path as written.
function fileNamedBy(code, folder) {
  const placeholder = code.match(/\$\{CLAUDE_SKILL_DIR\}\/([^\s"'`]+)/);
  // `<command>` stands for any of the skills.
  if (placeholder) return placeholder[1].includes('<') ? 'skills' : posix.join(folder, placeholder[1]);
  if (/\$\{CLAUDE_|\$ARGUMENTS/.test(code)) throw new Error(`has a placeholder this script can't explain: ${code}`);
  return /^(references|scripts)\/[\w./-]+$/.test(code) ? posix.join(folder, code) : undefined;
}

// Turns what only works inside the repo into links to GitHub. `folder` is where the text comes from. On the page of the
// command `own`, another pattern's name leads to that pattern's page.
function linked(text, folder, { codeNamesFiles = false, own } = {}) {
  return outsideFences(text, (line) => {
    // Odd parts are code spans.
    const parts = line.split(/(`[^`]*`)/);
    return parts.map((part, index) => {
      if (index % 2) {
        const insideLink = parts[index - 1].endsWith('[') && parts[index + 1].startsWith('](');
        const code = part.slice(1, -1);
        if (own && code !== own && isPattern.has(code) && !insideLink && !line.startsWith('#')) return `[${part}](/nihalism/commands/${code}/)`;
        const file = codeNamesFiles && !insideLink && fileNamedBy(code, folder);
        return file ? `[${part}](${onGitHub(file)})` : part;
      }
      if (codeNamesFiles && /\$\{CLAUDE_|\$ARGUMENTS/.test(part)) throw new Error('has a placeholder outside code');
      // Relative link targets, in `[text](target)` and `[id]: target`.
      return part.replace(/(\]\(|^\[[^\]]+\]:\s+)(?![a-z][a-z0-9+.-]*:|#|\/)([^)\s#]+)/gi, (match, before, target) =>
        `${before}${onGitHub(posix.join(folder, target))}`);
    }).join('');
  });
}

function page(slug, { source, title, description, body }) {
  writeFileSync(join(docs, `${slug}.md`), [
    '---',
    `# Made from ${source} by scripts/pages-from-skills.mjs. Change that file, not this one.`,
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `editUrl: ${JSON.stringify(`${REPO}/edit/main/${source}`)}`,
    '---',
    '',
    `${body.trim()}\n`,
  ].join('\n'));
}

// One-line `key: value` pairs only, which is all the skill files use.
function skill(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n\s*# (.+)\n([\s\S]*)$/);
  if (!match) throw new Error('expected front matter, then a "# " title');
  const front = Object.fromEntries(match[1].split('\n').map((line) => {
    const pair = line.match(/^([\w-]+): (.+)$/);
    if (!pair) throw new Error(`can't read the front matter line "${line}"`);
    return [pair[1], pair[2].replace(/^"(.*)"$/, '$1')];
  }));
  if (!front.name || !front.description) throw new Error('front matter needs a name and a description');
  return { front, title: match[2].trim(), body: match[3] };
}

function commandPage(name) {
  const folder = `skills/${name}`;
  const { front, title, body } = skill(read(`${folder}/SKILL.md`));
  if (front.name !== name) throw new Error(`is called "${front.name}"`);

  const description = front.description.length <= DESCRIPTION_LENGTH
    ? front.description
    : front.description.match(/^.*?[.?!](?=\s|$)/)?.[0] ?? front.description;
  const typed = (words) => `\`\`\`text wrap\n${words.filter(Boolean).join(' ')}\n\`\`\``;
  const parts = [
    'Type this in Claude Code:',
    typed([`/nihalism:${name}`, front['argument-hint']]),
    ...(isPattern.has(name) ? ['For example:', typed([`/nihalism:${name}`, EXAMPLES[name]])] : []),
    ...(name === 'pick' ? ['It is written to answer with the pick, the symptom that earns it, what it costs, and what would make you drop it.'] : []),
    'This is the text Claude follows, word for word, so “you” in it means Claude.',
    linked(body, folder, { codeNamesFiles: true, own: name }).trim(),
  ];

  const appNotes = `${folder}/references/your-app.md`;
  if (existsSync(join(root, appNotes))) {
    const notes = read(appNotes).replace(/^\s*# .*\n/, '');
    const lower = outsideFences(notes, (line) => line.replace(/^(#{1,5} )/, '#$1'));
    parts.push('## In your own app', linked(lower, `${folder}/references`, { codeNamesFiles: true, own: name }).trim());
  }

  page(`commands/${name}`, { source: `${folder}/SKILL.md`, title, description, body: parts.join('\n\n') });
}

// What each pattern does, in the words of its own file: the description, the first paragraph, and when to use and skip it.
function patternsPage() {
  const parts = [
    'An agent pattern is a way to set up work for an AI agent: in what order, with how many agents, and what gets checked. nihalism has seventeen, and each one is a command.',
    'Most jobs need none of them. [See whether yours does](/nihalism/start/do-i-need-a-pattern/), or let [`/nihalism:pick`](/nihalism/commands/pick/) choose.',
    "The lines below come from the commands themselves, so they speak to Claude. The examples show what you could type.",
  ];
  const sheetGoesAt = parts.length;
  const tiles = [];
  PATTERNS.forEach(({ name }, index) => {
    current = `skills/${name}/SKILL.md`;
    const { front, title, body } = skill(read(current));
    const line = (start) => {
      const found = body.split('\n').find((text) => text.startsWith(start));
      if (!found) throw new Error(`has no line that starts with "${start}"`);
      // Another pattern's name leads to its page.
      return found.replace(/`([\w-]+)`/g, (code, other) => (isPattern.has(other) ? `[${code}](/nihalism/commands/${other}/)` : code));
    };
    if (!EXAMPLES[name]) throw new Error('has no example in site/src/office/examples.mjs');
    tiles.push({ name, title });
    parts.push(
      `## ${title}`,
      `<div class="pattern-photo not-content" aria-hidden="true"><svg viewBox="-60 -62 120 124">${face(index)}</svg></div>`,
      `**${front.description}**`,
      body.trim().split('\n\n')[0],
      // crew has neither line: it is shown by its description and first paragraph alone.
      ...(name === 'crew' ? [] : [line('**Use it when**'), line('**Skip it when**')]),
      `\`\`\`text wrap\n/nihalism:${name} ${EXAMPLES[name]}\n\`\`\``,
      `[Every step of ${name}](/nihalism/commands/${name}/)`,
    );
  });
  parts.splice(sheetGoesAt, 0, sheet(tiles));
  page('commands/patterns', {
    source: 'site/scripts/pages-from-skills.mjs',
    title: 'The seventeen patterns',
    description: 'What each of the seventeen agent patterns does, when to use it, when to skip it, and something you could type.',
    body: parts.join('\n\n'),
  });
}

const ROOT_PAGES = [
  ['CHANGELOG.md', 'reference/changelog', 'Changelog', 'What changed in each version of nihalism.'],
  ['CONTRIBUTING.md', 'reference/contributing', 'Contributing', 'How to change nihalism and send the change back.'],
];

let current;
try {
  // Start clean, so a removed skill leaves no page behind.
  rmSync(join(docs, 'commands'), { recursive: true, force: true });
  mkdirSync(join(docs, 'commands'), { recursive: true });
  mkdirSync(join(docs, 'reference'), { recursive: true });

  current = 'skills';
  const names = readdirSync(join(root, 'skills'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  if (!names.length) throw new Error('holds no skill');
  for (const name of names) {
    current = `skills/${name}/SKILL.md`;
    commandPage(name);
  }
  patternsPage();

  for (const [source, slug, title, description] of ROOT_PAGES) {
    current = source;
    rmSync(join(docs, `${slug}.md`), { force: true });
    if (!existsSync(join(root, source))) continue;
    const body = linked(read(source).replace(/^\s*# .*\n/, ''), '.');
    page(slug, { source, title, description, body });
  }

  console.log(`pages-from-skills: ${names.length} command pages, and one for the ${PATTERNS.length} patterns`);
} catch (error) {
  console.error(`pages-from-skills: ${current}: ${error.message}`);
  process.exitCode = 1;
}
