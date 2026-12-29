// The panel under the bar (components/NavPanel.astro). Pointing at a link, or tabbing to it, lets down a sheet with
// what that part of the site holds. Going to the next link, the same sheet moves and changes size, and its contents
// come in from the side the pointer went. The links themselves still go to their pages. From the keyboard, Down goes
// into the panel and Escape comes back out. It waits a moment before it opens and before it closes, so crossing the
// bar on the way elsewhere opens nothing.
const OPEN_MS = 110;
const CLOSE_MS = 180;

export function initNavPanel() {
	const panel = document.querySelector<HTMLElement>('[data-nav-panel]');
	const rail = panel?.parentElement;
	const links = [...document.querySelectorAll<HTMLAnchorElement>('a[data-nav]')];
	const list = links[0]?.parentElement;
	if (!panel || !rail || !list) return;
	const panes = new Map([...panel.querySelectorAll<HTMLElement>('[data-pane]')].map((el) => [el.dataset.pane!, el]));
	const paneOf = (link: HTMLAnchorElement) => panes.get(link.dataset.nav!)!;
	// Only with a mouse, and only where the links stand in the bar. The same test as in nav-panel.css.
	const fits = matchMedia('(min-width: 50rem) and (hover: hover) and (pointer: fine)');
	let now: HTMLAnchorElement | null = null;
	let wanted: HTMLAnchorElement | null = null;
	let timer = 0;

	// For a screen reader: which links have a panel, and whether it is open.
	const tell = () => {
		for (const link of links) {
			if (fits.matches) link.setAttribute('aria-expanded', String(link === now));
			else link.removeAttribute('aria-expanded');
		}
	};
	tell();
	fits.addEventListener('change', tell);

	const place = (link: HTMLAnchorElement) => {
		const bar = rail.getBoundingClientRect();
		const at = link.getBoundingClientRect();
		const pane = paneOf(link);
		// The sheet's outline is 2px a side.
		const width = pane.offsetWidth + 4;
		const left = Math.min(Math.max(at.left + at.width / 2 - bar.left - width / 2, 0), bar.width - width);
		panel.style.setProperty('--w', `${width}px`);
		panel.style.setProperty('--h', `${pane.offsetHeight + 4}px`);
		panel.style.setProperty('--x', `${Math.round(left)}px`);
	};

	const close = () => {
		clearTimeout(timer);
		now?.removeAttribute('data-open');
		now = null;
		tell();
		panel.classList.remove('is-open');
	};

	const open = (link: HTMLAnchorElement) => {
		clearTimeout(timer);
		if (now === link || !fits.matches) return;
		const pane = paneOf(link);
		const from = now;
		now = link;
		from?.removeAttribute('data-open');
		link.setAttribute('data-open', '');
		tell();
		panel.hidden = false;
		// Opened fresh, the sheet is simply put in its place; it only travels between two links.
		if (!from) panel.classList.add('is-jumping');
		panel.style.setProperty('--dir', from && links.indexOf(link) < links.indexOf(from) ? '-1' : '1');
		if (from) {
			pane.classList.add('is-waiting');
			void pane.offsetWidth;
			pane.classList.remove('is-waiting');
		}
		for (const el of panes.values()) {
			el.classList.toggle('is-on', el === pane);
			el.inert = el !== pane;
		}
		place(link);
		void panel.offsetWidth;
		panel.classList.remove('is-jumping');
		panel.classList.add('is-open');
	};

	const later = (run: () => void, ms: number) => {
		clearTimeout(timer);
		wanted = null;
		timer = window.setTimeout(run, ms);
	};

	for (const link of links) {
		// On a move, not on arriving: a page that loads under a resting pointer lets nothing down.
		link.addEventListener('pointermove', (event) => {
			if (event.pointerType !== 'mouse') return;
			if (now === link) clearTimeout(timer);
			else if (wanted !== link) {
				later(() => open(link), now ? 0 : OPEN_MS);
				wanted = link;
			}
		});
		link.addEventListener('focus', () => {
			if (link.matches(':focus-visible')) open(link);
		});
		link.addEventListener('click', () => {
			close();
			// Not again until the pointer has left: the hand may still move before the next page is here.
			wanted = link;
		});
		link.addEventListener('keydown', (event) => {
			if (event.key !== 'ArrowDown' || !fits.matches) return;
			event.preventDefault();
			open(link);
			paneOf(link).querySelector('a')?.focus();
		});
	}
	for (const el of [list, panel]) {
		el.addEventListener('pointerleave', () => later(close, CLOSE_MS));
		el.addEventListener('focusout', (event) => {
			const to = event.relatedTarget as Node | null;
			if (!list.contains(to) && !panel.contains(to)) close();
		});
	}
	panel.addEventListener('pointerenter', () => clearTimeout(timer));
	panel.addEventListener('click', (event) => {
		if ((event.target as Element).closest('a')) close();
	});
	panel.addEventListener('keydown', (event) => {
		if (!now) return;
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			const items = [...paneOf(now).querySelectorAll('a')];
			const at = items.indexOf(document.activeElement as HTMLAnchorElement);
			(event.key === 'ArrowDown' ? items[at + 1] : (items[at - 1] ?? now))?.focus();
		} else if (event.key === 'Tab') {
			// The links in here are out of the tab order, so Tab goes on from the link in the bar and Shift+Tab goes back to it.
			if (event.shiftKey) event.preventDefault();
			now.focus();
		}
	});
	document.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape' || !now) return;
		// The link takes the focus before the panel closes: focus opens a closed panel.
		if (panel.contains(document.activeElement)) now.focus();
		close();
	});
	// A font that arrives late changes how tall a pane is.
	document.fonts.addEventListener('loadingdone', () => now && place(now));
	addEventListener('resize', close);
}
