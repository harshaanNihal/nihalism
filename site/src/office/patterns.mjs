// The patterns and the symptom of each, read from the guide's own table so that they can't disagree with it.
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const guide = resolve(process.cwd(), '../skills/pick/SKILL.md');
export const PATTERNS = [...readFileSync(guide, 'utf8').matchAll(/^\| (.+?) \| `([\w-]+)` \|$/gm)].map(([, symptom, name]) => ({ name, symptom }));
// Every skill but the guide has one row, so a table that can't be read stops the build.
const skills = readdirSync(resolve(process.cwd(), '../skills'), { withFileTypes: true })
	.filter((entry) => entry.isDirectory() && entry.name !== 'pick').map(({ name }) => name);
const rows = PATTERNS.map(({ name }) => name);
if (rows.sort().join() !== skills.sort().join()) {
	throw new Error(`${guide}: expected a row in the table of symptoms for each of ${skills.join(', ')}; found ${rows.join(', ') || 'none'}`);
}
