// The sheet of tiles at the top of the page that explains all the patterns: one drawing for each, of what
// the pattern does. styles/tiles.css colours them and plays each one once. A drawing is complete at rest.

// Every drawing is 72 high, so that the lines are as thick on a wide tile as on a single one.
const HIGH = 72;
const SINGLE = 128;
const WIDE = 280;

// `move` names what a part does while its tile plays, and `after` says when, in seconds.
const attrs = (cls, move, after, vars = '') => {
	const style = [after ? `--d:${after}s` : '', vars].filter(Boolean).join(';');
	const names = [cls, move && `a-${move}`].filter(Boolean).join(' ');
	return `${names ? ` class="${names}"` : ''}${style ? ` style="${style}"` : ''}${move === 'draw' || move === 'loop' ? ' pathLength="1"' : ''}`;
};
const rect = (x, y, w, h, cls, move, after) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${attrs(cls, move, after)}/>`;
const circle = (cx, cy, r, cls, move, after) => `<circle cx="${cx}" cy="${cy}" r="${r}"${attrs(cls, move, after)}/>`;
const path = (d, cls, move, after, vars) => `<path d="${d}"${attrs(cls, move, after, vars)}/>`;
const line = (d, cls = '', move, after) => path(d, `ln ${cls}`.trim(), move, after);
const group = (parts, move, after) => `<g${attrs('', move, after)}>${parts.join('')}</g>`;

// A small solid arrow tip with its point at x,y. It points right unless turned.
const tip = (x, y, turn = 0, cls = '') =>
	`<path class="${`tip ${cls}`.trim()}" d="M${x} ${y}l-6-3.5v7z"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ''}/>`;
const tick = (x, y, cls, move, after) => line(`M${x - 4.5} ${y}l3 3.5 6-7`, `bold ${cls}`.trim(), move, after);
const cross = (x, y, cls, move, after) => line(`M${x - 3.5} ${y - 3.5}l7 7m0-7l-7 7`, `bold ${cls}`.trim(), move, after);

// Two shapes used more than once: a person, and a small sheet of paper that travels.
const person = (x, cls) => circle(x, 20, 8, cls) + path(`M${x - 14} 58v-8c0-18 28-18 28 0v8z`, cls);
const paper = (x, y, move) => group([path(`M${x - 5} ${y - 7}h7l3 3v11h-10z`, 'typed'), line(`M${x - 2} ${y - 1}h4m-4 4h4`, 'typed')], move);

// The quarters of a disc: top left, top right, bottom right, bottom left, and where each one's worker sits.
const QUARTERS = [
	['M139 35h-17a17 17 0 0 1 17-17z', -102.5, -9.5],
	['M141 35v-17a17 17 0 0 1 17 17z', 102.5, -9.5],
	['M141 37h17a17 17 0 0 1-17 17z', 102.5, 9.5],
	['M139 37v17a17 17 0 0 1-17-17z', -102.5, 9.5],
];

const DRAWINGS = {
	// A request that could be read two ways, a few questions each with its choice, and the spec that comes of them.
	interview: {
		wide: true,
		art: () => [
			rect(2, 12, 44, 48, 'dash'),
			line('M17.500 29c0-4 2.500-7 6.500-7s6.500 3 6.500 6c0 5-6.500 5.500-6.500 11', 'bold'), circle(24, 48, 2, 'ink'),
			line('M52 36h15'), tip(74, 36),
			...[14, 36, 58].map((y, index) => line(`M84 ${y}${['h38', 'h30', 'h34'][index]}`, 'words')
				+ [134, 152].map((x) => rect(x, y - 6, 12, 12)).join('')
				+ tick([140, 158, 140][index], y, 'typed', 'draw', index * 0.3)),
			line('M174 36h15'), tip(196, 36),
			rect(206, 6, 70, 60, 'agent'),
			...[20, 36, 52].map((y, index) => line(`M216 ${y}h32`, 'typed bold', 'write', 0.7 + index * 0.1)
				+ tick(264, y, 'typed', 'draw', 0.9 + index * 0.1)),
		],
	},
	// Steps in a row, a gate between each two, and each step's saved output one line longer than the last.
	'prompt-chaining': {
		wide: true,
		art: () => [
			...[2, 114, 226].map((x, step) => rect(x, 12, 52, 48)
				+ [24, 36, 48].slice(0, step + 1).map((y) => line(`M${x + 11} ${y}h30`, 'bold', 'write', step * 0.45)).join('')),
			...[84, 196].map((x, gate) => line(`M${x - 30} 36h12`) + tip(x - 13, 36) + line(`M${x + 13} 36h11`) + tip(x + 30, 36)
				+ path(`M${x} 23l13 13-13 13-13-13z`, 'typed bold')
				+ tick(x, 36, 'typed', 'draw', 0.25 + gate * 0.45)),
			paper(28, 36, 'chain'),
		],
	},
	// One thing, a decision, and three boxes that each take one kind.
	routing: {
		art: () => [
			line('M24 36h13'),
			line('M51 36h29M44 43v17h36'), tip(86, 36), tip(86, 60),
			line('M24 36h13m7-7v-17h36', 'typed heavy'), tip(86, 12, 0, 'typed'),
			path('M44 29l7 7-7 7-7-7z'),
			rect(88, 2, 34, 20, 'typed heavy'), rect(88, 26, 34, 20), rect(88, 50, 34, 20),
			path('M105 6l6 11h-12z', 'ln typed'), circle(105, 36, 5.5, 'ln'), rect(100, 55, 10, 10, 'ln'),
			path('M14 28l9 15H5z', 'typed-fill', 'route'),
		],
	},
	// A whole cut in three, three agents working on their part at the same time, one result with a check.
	parallelization: {
		art: () => [
			...[19, 31, 43].map((y) => rect(3, y, 11, 10, 'agent')),
			line('M14 24h9V12h10M14 36h19M14 48h9v12h10'), tip(39, 12), tip(39, 36), tip(39, 60),
			line('M84 36h17M84 12h10v48h-10'), tip(106, 36),
			...[3, 27, 51].map((y) => rect(40, y, 44, 18, 'agent') + rect(46, y + 6.5, 32, 5, 'typed-fill', 'fill')),
			rect(106, 23, 19, 26),
			tick(115.5, 36, 'typed', 'draw', 0.75),
		],
	},
	// An unknown, a tool that is run, and an exact count.
	'tool-use': {
		art: () => [
			rect(2, 21, 26, 30, 'dash'),
			line('M10.500 31.500c0-3 2-5 4.500-5s4.500 2 4.500 4.500c0 3.500-4.500 4-4.500 8', 'bold'), circle(15, 45, 1.8, 'ink'),
			line('M28 36h7'), tip(41, 36),
			rect(42, 17, 44, 38), line('M42 26h44'),
			line('M49 35l6 5-6 5', 'bold'), line('M60 46h11', 'bold', 'write'),
			line('M86 36h5'), tip(97, 36),
			...[102, 107.5, 113, 118.500].map((x, index) => line(`M${x} 25v22`, 'typed heavy', 'draw', 0.2 + index * 0.15)),
			line('M98 43l25-14', 'typed heavy', 'draw', 0.8),
		],
	},
	// Guess, test and result going round, and the switch: the problem on, and off.
	'react-loop': {
		art: () => [
			circle(33, 36, 22, 'ln'),
			tip(52.05, 25, 52), tip(33, 58, 172), tip(13.95, 25, 292),
			circle(33, 14, 9), circle(52, 47, 9), circle(14, 47, 9),
			line('M30.500 11.500c0-1.500 1-2.500 2.500-2.500s2.500 1 2.500 2.500c0 2-2.500 2-2.500 4'), circle(33, 18.6, 1.1, 'ink'),
			path('M49.500 43l7 4-7 4z', 'ink'),
			line('M10.500 45h7m-7 4h7'),
			line('M58 36h15'), tip(79, 36),
			rect(80, 25, 44, 22), rect(104, 28, 17, 16, 'typed-fill', 'switch', 0.64),
			line('M91 15h22'), tip(86, 15, 180), tip(118, 15),
			group([circle(52.05, 25, 4, 'typed-fill')], 'orbit'),
		],
	},
	// A written list with its evidence: two steps done, one struck out, and the new one written under it.
	'plan-and-execute': {
		wide: true,
		art: () => [
			rect(2, 2, 276, 68),
			line('M2 19h276M2 36h276M2 53h276M208 2v68', 'faint'),
			...[10.5, 27.5].map((y, index) => rect(12, y - 4.5, 9, 9)
				+ tick(17, y - 0.5, '', 'draw', index * 0.25)
				+ line(`M32 ${y}${['h34m6 0h22m6 0h50', 'h20m6 0h58m6 0h28m6 0h22'][index]}`, 'words')
				+ line(`M218 ${y}h9m4 0h22m4 0h8`, '', 'write', 0.1 + index * 0.25)),
			rect(12, 40, 9, 9), line('M32 44.500h26m6 0h40m6 0h26', 'words'),
			line('M26 45.500l117-2', 'stamp bold', 'draw', 0.6),
			group([line('M16.500 49v12.500h7'), tip(29, 61.500), rect(32, 57, 9, 9, 'typed')], 'show', 0.8),
			line('M50 61.500h30m6 0h46m6 0h30', 'words typed', 'write', 0.9),
		],
	},
	// One agent in the middle, which hands a part to each worker and puts the parts together again itself.
	'orchestrator-workers': {
		wide: true,
		art: () => [
			line('M52 17h30v7h24M52 55h30v-7h24M228 17h-30v7h-24M228 55h-30v-7h-24'),
			tip(46, 17, 180), tip(46, 55, 180), tip(234, 17), tip(234, 55),
			tip(112, 24), tip(112, 48), tip(168, 24, 180), tip(168, 48, 180),
			...[[10, 4], [234, 4], [234, 42], [10, 42]].map(([x, y]) => rect(x, y, 36, 26, 'agent')),
			rect(112, 8, 56, 56, 'agent bold'),
			...QUARTERS.map(([d, x, y]) => path(d, '', undefined, 0, `translate:${x}px ${y}px`)),
			...QUARTERS.map(([d, x, y]) => path(d, 'typed-fill', 'split', 0, `--x:${x}px;--y:${y}px`)),
			group([circle(168, 9, 8, 'typed-fill'), tick(168, 8.5, 'paper')], 'pop', 0.9),
		],
	},
	// One who steps back, and one who now has the whole file.
	handoff: {
		art: () => [
			person(20, 'dash'),
			group([person(20, '')], 'gone'),
			line('M40 36h24'), tip(70, 36),
			person(104, 'agent'),
			group([
				path('M76 38h10l3 4h19v24h-32z', 'typed bold'),
				line('M81 49h22m-22 6h22m-22 6h13', 'typed'),
			], 'carry'),
		],
	},
	// A writer and a checker. What fails goes back, until it passes.
	'evaluator-optimizer': {
		art: () => [
			rect(2, 8, 42, 42, 'agent'), rect(84, 8, 42, 42, 'agent'),
			path('M14 38l3-9 15-15 6 6-15 15z'), line('M17 29l6 6'),
			line('M44 22h32'), tip(83, 22),
			line('M105 50v13H23v-7', 'stamp bold'), tip(23, 50, 270, 'stamp'),
			circle(64, 63, 7.5, 'stamp'), cross(64, 63, 'stamp', 'stampdown', 0.3),
			line('M95 29l7 7 13-14', 'typed heavy', 'draw', 0.9),
			paper(23, 28, 'again'),
		],
	},
	// The whole job three times over, each its own way. Two are dropped and one is kept.
	'best-of-n': {
		wide: true,
		art: () => [
			...[20, 204].map((x) => rect(x, 10, 56, 50, 'dash') + group([rect(x, 10, 56, 50, '')], 'gone')),
			line('M29 19h38', 'heavy', 'write'), line('M29 30h38m-38 8h38m-38 8h24', '', 'write'),
			line('M213 19h38', 'heavy', 'write'), group([circle(232, 39, 11, 'ln')], 'show', 0.15),
			group([
				rect(112, 3, 56, 50, ''),
				rect(112, 3, 56, 50, 'ln typed heavy', 'show', 0.65),
				line('M121 12h38', 'heavy', 'write'),
				...[[126, 21], [142, 21], [126, 35], [142, 35]].map(([x, y]) => rect(x, y, 12, 11, 'ln', 'show', 0.15)),
			], 'rise', 0.65),
			cross(48, 66, 'stamp', 'stampdown', 0.45), cross(232, 66, 'stamp', 'stampdown', 0.45),
			group([circle(140, 62, 8.5, 'typed-fill'), tick(140, 61.500, 'paper')], 'pop', 0.85),
		],
	},
	// Older versions behind, the one in use in front, and its own passage copied into the answer.
	rag: {
		art: () => [
			rect(2, 2, 36, 50, 'dash'), rect(8, 9, 36, 50, 'dash'),
			rect(14, 16, 38, 54),
			line('M19 22l3.500 7 3.500-7', 'bold'), circle(29.5, 28.2, 1.3, 'ink'),
			line('M20 36h26M20 58h26M20 64h16'),
			rect(19, 42, 28, 9, 'typed-fill', 'write'),
			line('M52 46.500h24'), tip(83, 46.500),
			rect(84, 16, 42, 54),
			path('M91 30v-4l4-4v3l-1.500 1h1.500v4zm8 0v-4l4-4v3l-1.500 1h1.500v4z', 'ink'),
			rect(91, 42, 28, 9, 'typed-fill', 'quote', 0.35),
		],
	},
	// A session that has ended, the note it left, and a fresh one that reads it.
	memory: {
		art: () => [
			path('M2 16h34v40H2zM2 25h34', 'dash'),
			group([path('M2 16h34v40H2zM2 25h34')], 'gone'),
			line('M36 36h4'), tip(46, 36),
			rect(48, 12, 34, 50),
			...['h22', 'h22', 'h14'].map((length, index) => line(`M54 ${27 + index * 8}${length}`, 'typed bold', 'write', index * 0.12)),
			circle(65, 12, 4.5, 'typed-fill'),
			line('M82 36h4'), tip(92, 36),
			group([
				rect(92, 16, 34, 40), line('M92 25h34'),
				...['h22', 'h22', 'h14'].map((length, index) => line(`M98 ${34 + index * 7}${length}`, 'typed', 'write', 0.76 + index * 0.07)),
			], 'arrive', 0.5),
		],
	},
	// A builder and a checker, each with its own notes, and between them the page that both read.
	crew: {
		wide: true,
		art: () => [
			person(18, 'agent'), person(262, 'agent'),
			...[40, 218].map((x) => rect(x, 32, 22, 26)
				+ [40, 47].map((y) => line(`M${x + 5} ${y}h12`, 'typed', 'write', 0.5)).join('')),
			line('M62 45h37'), tip(106, 45), line('M218 45h-37'), tip(174, 45, 180),
			rect(108, 6, 64, 60), line('M108 20h64'), line('M118 13h20', 'bold'),
			...['h44', 'h44', 'h30'].map((length, index) => line(`M118 ${31 + index * 11}${length}`, 'typed bold', 'write', index * 0.2)),
			group([circle(272, 14, 8, 'typed-fill'), tick(272, 13.500, 'paper')], 'pop', 0.9),
		],
	},
	// A wall in the way: the forbidden thing stops at it, and everyday work goes through.
	guardrails: {
		art: () => [
			line('M8 20h27', 'stamp bold'), tip(42, 20, 0, 'stamp'),
			group([rect(45, 12, 16, 16, 'stamp bold'), cross(53, 20, 'stamp')], 'hit'),
			rect(4, 41, 12, 12), line('M19 47h72'), tip(98, 47),
			path('M100 39c0-4 24-4 24 0v17c0 4-24 4-24 0z'), line('M100 39c0 4 24 4 24 0'),
			rect(62, 2, 10, 36, 'stamp-fill'), rect(62, 57, 10, 13, 'stamp-fill'),
			rect(4, 41, 12, 12, '', 'pass', 0.2),
		],
	},
	// Everything that can be undone is done. A person is asked, and what can't be undone waits.
	'human-in-the-loop': {
		art: () => [
			rect(2, 29, 15, 15), tick(9.5, 36, '', 'draw'),
			rect(20, 29, 15, 15), tick(27.500, 36, '', 'draw', 0.2),
			line('M36 36.500h2'), tip(44, 36.500),
			circle(58, 36, 7.5, 'agent'), path('M46 66v-4c0-18 24-18 24 0v4z', 'agent'),
			group([
				path('M47 2h22v19h-8l-3 5-3-5h-8z', 'typed bold'),
				line('M54.500 9c0-2 1.500-3.500 3.500-3.500s3.500 1.500 3.500 3.500c0 3-3.500 3-3.500 5.500', 'typed bold'), circle(58, 17.6, 1.4, 'typed-fill'),
			], 'ask', 0.45),
			line('M82 6v62', 'stamp bold dash'),
			group([rect(94, 25, 30, 22, 'stamp bold'), line('M94 25l15 12 15-12', 'stamp bold')], 'wait', 0.7),
		],
	},
	// Two steps stay done. The third failed, goes again from where it stood, and the rest still wait.
	'retry-and-recovery': {
		wide: true,
		art: () => [
			line('M38 51h21M96 51h21'), tip(66, 51), tip(124, 51),
			line('M154 51h21M212 51h21', 'dash'), tip(182, 51), tip(240, 51),
			...[8, 66].map((x) => rect(x, 36, 30, 30) + tick(x + 15, 51, '')),
			rect(182, 36, 30, 30, 'dash'), rect(240, 36, 30, 30, 'dash'),
			rect(124, 36, 30, 30, 'stamp heavy'),
			cross(139, 51, 'stamp', 'away'),
			tick(139, 51, 'typed rest', 'flash', 0.4),
			line('M149 36c17-37-37-37-21-7', 'typed heavy', 'loop'), tip(132, 36, 62, 'typed'),
			tick(197, 51, 'rest', 'flash', 0.55), tick(255, 51, 'rest', 'flash', 0.7),
		],
	},
};

// The same id that Starlight gives the heading of that title.
const anchor = (title) => title.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replace(/ /g, '-');

// Where there is no pointer to hover with, a tile plays once as it comes into view.
const PLAY_IN_VIEW = `<script>
if (matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) { target.classList.add('is-seen'); seen.unobserve(target); }
  }), { threshold: 0.8 });
  document.querySelectorAll('.pattern-sheet a').forEach((tile) => seen.observe(tile));
}
</script>`;

/**
 * The sheet, as HTML that can stand in a Markdown page, so without a blank line.
 * @param {{ name: string, title: string }[]} patterns in the order they are shown
 */
export function sheet(patterns) {
	const tiles = patterns.map(({ name, title }) => {
		if (!DRAWINGS[name]) throw new Error('has no drawing in site/src/office/drawings.mjs');
		const { wide, art } = DRAWINGS[name];
		return `<li${wide ? ' class="wide"' : ''}><a href="#${anchor(title)}">`
			+ `<svg viewBox="0 0 ${wide ? WIDE : SINGLE} ${HIGH}" aria-hidden="true" focusable="false">${art().join('')}</svg>`
			+ `<span>${title}</span></a></li>`;
	});
	return [
		'<div class="pattern-sheet not-content" data-pagefind-ignore>',
		`<ul role="list" aria-label="The seventeen patterns">${tiles.join('')}</ul>`,
		PLAY_IN_VIEW,
		'</div>',
	].join('\n');
}
