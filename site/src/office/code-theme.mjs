// Code looks typed on the form: one ink, and the comments in the colour of the small print.
const theme = (name, type, background, foreground, comment) => ({
	name,
	type,
	colors: { 'editor.background': background, 'editor.foreground': foreground },
	settings: [
		{ settings: { background, foreground } },
		{ scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: comment } },
	],
});

export const DAY = theme('office-day', 'light', '#dbe6d8', '#1d2a5b', '#43564b');
export const NIGHT = theme('office-night', 'dark', '#26382f', '#b9c8ff', '#a6bcac');
