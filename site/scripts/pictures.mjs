// Draws the README's banner and the picture that shows when somebody shares a link, from the same faces and fonts as the site.
// Needs Google Chrome. Usage: node scripts/pictures.mjs. CHROME=<path> if it isn't in the usual place.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { face } from '../src/office/face.mjs';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const font = (file) => pathToFileURL(at(`../src/fonts/${file}`)).href;
const DAY = { desk: '#c9d6c8', form: '#eaf1e6', rule: '#8fa893', ink: '#1c2b24', mute: '#43564b', typed: '#1d2a5b', stamp: '#ab2219' };
const NIGHT = { desk: '#0d0e0d', form: '#191a18', rule: '#45463f', ink: '#f2eddf', mute: '#aba796', typed: '#e9cb86', stamp: '#ff5b45' };
const vars = (colours) => Object.entries(colours).map(([name, value]) => `--office-${name}:${value}`).join(';');

const page = (colours, { width, height, share }) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(${font('archivo.woff2')});font-weight:400 800;font-stretch:62% 125%}
@font-face{font-family:Courier Prime;src:url(${font('courier-prime-400.woff2')})}
:root{${vars(colours)}}
/* The photos and the stamp are on paper, so they keep the day's colours at night. */
.row{${vars(DAY)};color:var(--office-ink)}
*{box-sizing:border-box;margin:0}body{width:${width}px;height:${height}px;overflow:hidden;background:var(--office-desk);color:var(--office-ink);font:600 17px/1.35 Archivo;padding:${share ? 40 : 24}px}
.sheet{height:100%;border:3px solid;background:var(--office-form);display:grid;grid-template-rows:auto 1fr auto}
.head{display:flex;justify-content:space-between;padding:9px 22px;border-bottom:3px solid}.head b{font-stretch:125%;font-weight:800;font-size:21px;line-height:1}
.words{display:grid;grid-template-columns:${share ? '1fr' : '1fr 400px'}${share ? ';align-content:start' : ''}}.words>*{padding:${share ? '26px' : '20px'} 22px}
h1{font-weight:800;font-stretch:62%;font-size:${share ? 140 : 92}px;line-height:.86;letter-spacing:-.01em}
p{${share ? 'padding-top:4px !important' : 'height:100%;border-left:1px solid var(--office-rule)'};font:400 ${share ? 29 : 23}px/1.35 Courier Prime;color:var(--office-typed)}p span{display:block;margin-bottom:6px;font:600 15px Archivo;color:var(--office-mute)}
.row{position:relative;display:grid;grid-template-columns:repeat(15,1fr);border-top:3px solid ${colours.ink};background:var(--office-desk)}.row svg{width:100%;height:${share ? 92 : 94}px;padding-top:9px;border-left:1px solid var(--office-ink)}.row svg:first-child{border:0}
i{position:absolute;right:${share ? 34 : 60}px;top:${share ? -48 : -34}px;padding:11px 14px 7px;border:6px solid var(--office-stamp);background:var(--office-form);color:var(--office-stamp);font:800 ${share ? 62 : 50}px/1 Archivo;font-stretch:62%;transform:rotate(-7deg)}
</style><div class="sheet"><div class="head"><b>nihalism</b><span>For Claude Code</span></div>
<div class="words"><h1>Fifteen applied.<br>None were needed.</h1><p>${share ? '' : '<span>What this is</span>'}Fifteen agent patterns as commands, a guide that usually says none, and a crew of two who remember.</p></div>
<div class="row">${Array.from({ length: 15 }, (_, number) => `<svg viewBox="-60 -62 120 124">${face(number, 'var(--office-ink)', 'var(--office-form)')}</svg>`).join('')}<i>Not needed</i></div></div>`;

const work = mkdtempSync(join(tmpdir(), 'nihalism-pictures-'));
for (const [file, colours, size] of [
  ['../../docs/images/banner-day.png', DAY, { width: 1280, height: 400 }],
  ['../../docs/images/banner-night.png', NIGHT, { width: 1280, height: 400 }],
  ['../public/share.png', DAY, { width: 1280, height: 640, share: true }],
]) {
  const html = join(work, 'page.html');
  writeFileSync(html, page(colours, size));
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--force-device-scale-factor=${size.share ? 1 : 2}`, `--user-data-dir=${join(work, 'chrome')}`, `--window-size=${size.width},${size.height}`, '--virtual-time-budget=2000', `--screenshot=${at(file)}`, pathToFileURL(html).href], { stdio: 'ignore' });
  console.log(at(file));
}
rmSync(work, { recursive: true, force: true });
