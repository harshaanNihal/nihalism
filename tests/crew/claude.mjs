// Starts one real Claude Code session in a folder and says what it did.
import { spawn } from 'node:child_process';
import { createWriteStream, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PLUGIN = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const option = (name, fallback) => (process.argv.includes(`--${name}`) ? process.argv[process.argv.indexOf(`--${name}`) + 1] : fallback);
// Where Claude Code keeps its records and its own memory for a folder.
export const recordsOf = (folder) => join(process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude'), 'projects', folder.replace(/[^a-zA-Z0-9]/g, '-'));

// Only the folder's own settings are loaded, so your personal rules and plugins don't take part.
export function session(folder, name, prompt, { model = 'sonnet', plugin = false } = {}) {
  const args = ['-p', prompt, '--model', model, '--setting-sources', 'project', '--permission-mode', 'acceptEdits',
    '--allowedTools', 'Bash', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Agent', '--output-format', 'stream-json', '--verbose'];
  if (plugin) args.push('--plugin-dir', PLUGIN);
  return new Promise((done) => {
    const log = `${folder}.${name}.jsonl`;
    const child = spawn('claude', args, { cwd: folder, stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout.pipe(createWriteStream(log));
    child.stderr.pipe(createWriteStream(`${log}.err`));
    child.on('close', () => setTimeout(() => {
      const lines = readFileSync(log, 'utf8').split('\n').flatMap((line) => { try { return [JSON.parse(line)]; } catch { return []; } });
      const agents = lines.flatMap((line) => (line.type === 'assistant' && !line.parent_tool_use_id ? line.message.content : []))
        .filter((part) => part.type === 'tool_use' && part.name === 'Agent').map((part) => part.input.subagent_type ?? 'general-purpose');
      const ends = lines.filter((line) => line.type === 'result');
      done({ agents, cost: ends.at(-1)?.total_cost_usd ?? 0, seconds: Math.round(ends.reduce((sum, end) => sum + (end.duration_ms ?? 0), 0) / 1000), said: ends.map((end) => end.result ?? '').join('\n') });
    }, 200));
  });
}

export async function inParallel(jobs, limit) {
  const queue = [...jobs];
  await Promise.all(Array.from({ length: limit }, async () => { while (queue.length) await queue.shift()(); }));
}
