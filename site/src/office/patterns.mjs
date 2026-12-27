// The fifteen patterns and the symptom of each, read from the guide's own table so that they can't disagree with it.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const guide = resolve(process.cwd(), '../skills/pick/SKILL.md');
export const PATTERNS = [...readFileSync(guide, 'utf8').matchAll(/^\| (.+?) \| `([\w-]+)` \|$/gm)].map(([, symptom, name]) => ({ name, symptom }));
if (PATTERNS.length !== 15) throw new Error(`${guide}: expected 15 rows in the table of symptoms, found ${PATTERNS.length}`);
