// How each icon gets its second tone. Icons not listed here use the default rule: every area
// the outline encloses is tinted.
//
//   lines: parts of the drawing to show in the lighter line tone, as indexes of the subpaths
//          in the icon's path, or "dots" for every small round part, or "right" for the parts
//          in the right half.
//   cut:   [x, y, width, height] boxes. Whatever is drawn inside them gets the line tone. For
//          parts that are joined to the rest in one subpath.
//   tint:  extra shapes to tint, as path data, for areas the outline leaves open.
//   fill:  false turns off the default tint, such as for the counters of letters.

const rect = (x, y, w, h, r = 0) =>
	r === 0
		? `M${x} ${y}h${w}v${h}h${-w}Z`
		: `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const disc = (r) =>
	`M${7.5 - r} 7.5a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
const dial = { tint: disc(6.15) };
const panel = { tint: rect(0.5, 2.5, 14, 10, 1) };
const alternate = { lines: [1] };

export const duotone = {
	// Guide lines, next to the shape they align
	"align-baseline": { lines: [0], fill: false },
	"align-bottom": { cut: [[0, 14, 15, 1]] },
	"align-top": { cut: [[0, 0, 15, 1]] },
	"align-left": { cut: [[0, 0, 1, 15]] },
	"align-right": { cut: [[14, 0, 1, 15]] },
	"align-center-horizontally": {
		cut: [
			[0, 0, 15, 6],
			[0, 9, 15, 6],
		],
	},
	"align-center-vertically": {
		cut: [
			[0, 0, 6, 15],
			[9, 0, 6, 15],
		],
	},
	"space-between-horizontally": {
		cut: [
			[0, 0, 1, 15],
			[14, 0, 1, 15],
		],
	},
	"space-between-vertically": {
		cut: [
			[0, 0, 15, 1],
			[0, 14, 15, 1],
		],
	},
	"space-evenly-horizontally": { lines: [0, 3] },
	"space-evenly-vertically": { lines: [0, 3] },
	"stretch-horizontally": {
		cut: [
			[0, 0, 1, 15],
			[14, 0, 1, 15],
		],
	},
	"stretch-vertically": {
		cut: [
			[0, 0, 15, 1],
			[0, 14, 15, 1],
		],
	},
	"pin-bottom": { lines: [1] },
	"pin-left": { lines: [1] },
	"pin-right": { lines: [1] },
	"pin-top": { lines: [1] },
	"column-spacing": { lines: [0] },
	"row-spacing": { lines: [1] },

	// Dotted parts
	angle: { lines: "dots" },
	"border-all": { lines: "dots", fill: false },
	"border-bottom": { lines: "dots" },
	"border-left": { lines: "dots" },
	"border-none": { lines: "inner-dots" },
	"border-right": { lines: "dots" },
	"border-split": { lines: "dots" },
	"border-style": { lines: "dots" },
	"border-top": { lines: "dots" },
	"clipboard-copy": { lines: "dots" },
	container: { lines: "dots" },
	margin: { lines: "dots" },
	section: { lines: "dots" },

	// Repeated lines and marks: every other one
	"activity-log": { lines: [0, 3, 6] },
	"bar-chart": { lines: [1, 3, 5] },
	"border-width": alternate,
	columns: { lines: [1, 3] },
	"drag-handle-dots-1": { lines: "right" },
	"drag-handle-dots-2": { lines: "right" },
	"drag-handle-horizontal": { lines: [0, 2] },
	"drag-handle-vertical": { lines: [0, 2] },
	filter: alternate,
	"hamburger-menu": alternate,
	"list-bullet": { lines: [1, 3, 5] },
	pause: alternate,
	rows: { lines: [0, 2] },
	"text-align-center": alternate,
	"text-align-justify": alternate,
	"text-align-left": alternate,
	"text-align-right": alternate,

	// Pairs and groups: one part leads, the other is lighter
	"all-sides": { lines: [1, 2] },
	code: { lines: [0] },
	"double-arrow-down": { lines: [1] },
	"double-arrow-left": { lines: [1] },
	"double-arrow-right": { lines: [0] },
	"double-arrow-up": { lines: [0] },
	"dropdown-menu": { lines: [0, 1, 3, 4, 5] },
	"font-size": { lines: [0], fill: false },
	"font-style": { lines: "right" },
	input: { lines: [1, 2] },
	"letter-case-capitalize": { lines: "right", fill: false },
	"letter-case-lowercase": { lines: "right", fill: false },
	"letter-case-toggle": { lines: "right", fill: false },
	"letter-case-uppercase": { lines: "right", fill: false },
	"letter-spacing": { lines: [0], fill: false },
	"line-height": { lines: [1, 2, 3] },
	"link-1": { lines: [2] },
	"link-2": { lines: [1] },
	"link-break-1": { lines: [1, 2] },
	"link-break-2": { lines: [0, 1, 3, 5, 6, 7] },
	"link-none-1": { lines: [1] },
	"link-none-2": { lines: [1] },
	loop: { lines: [1] },
	"magic-wand": { lines: [1, 3, 4] },
	minimize: { lines: [0] },
	move: { lines: [1, 2] },
	overline: { lines: [1] },
	shuffle: { lines: [0, 2] },
	strikethrough: { cut: [[0, 7.0996, 15, 0.8008]], fill: false },
	"text-align-bottom": { lines: [1, 2, 3] },
	"text-align-middle": { lines: [1, 2, 4] },
	"text-align-top": { lines: [1, 2, 3] },
	underline: { lines: [0] },
	download: { lines: [0] },
	upload: { lines: [0] },

	// Open outlines: tint the area they frame
	corners: { tint: rect(2.5, 2.5, 10, 10, 1.5) },
	"countdown-timer": dial,
	"counter-clockwise-clock": dial,
	enter: { tint: rect(4.5, 1.5, 8, 12) },
	"enter-full-screen": { tint: rect(2.5, 2.5, 10, 10) },
	exit: { tint: rect(2.5, 1.5, 8, 12) },
	"exit-full-screen": { tint: rect(5.5, 5.5, 4, 4) },
	"external-link": { tint: rect(2.5, 2.5, 10, 10, 0.5) },
	group: { tint: rect(1.45, 1.45, 12, 12) },
	"open-in-new-window": { tint: rect(2.5, 2.5, 10, 10, 0.5) },
	"panel-bottom": panel,
	"panel-bottom-minimized": panel,
	"panel-left": panel,
	"panel-left-minimized": panel,
	"panel-right": panel,
	"panel-right-minimized": panel,
	"pencil-2": { tint: rect(2.5, 2.5, 11, 11, 1.5) },
	people: { tint: "M.5 12.6C.5 10.4 2.2 9.4 5 9.4S9.5 10.4 9.5 12.6Z" },
	person: { tint: "M2.5 13.6C2.5 10.2 4.5 8.4 7.5 8.4S12.5 10.2 12.5 13.6Z" },
	reload: dial,
	rocket: {
		tint: "M2.5 7.5L7.3 2.7C8.9 1.1 12 .9 13.2 1.8C14.1 3 13.9 6.1 12.3 7.7L7.5 12.5Z",
	},
	"share-2": { tint: rect(2.5, 4.5, 10, 8, 1) },
	symbol: dial,
	timer: dial,
	update: dial,
};

const reasons = {
	stroke:
		"A single stroke or arrow: nothing is enclosed and there is no second part.",
	solid:
		"Solid on purpose: the shape is the whole icon, or the filled twin of an outlined icon.",
	marks: "Equal marks that only read together.",
	letter: "A letterform or punctuation mark, which reads as one glyph.",
	brand:
		"A company's logo. Their brand guidelines generally don't allow changed logos, and the MIT license doesn't cover trademarks.",
	toned: "Radix already draws it with lighter tones.",
};
const all = (reason, names) => names.map((name) => [name, reasons[reason]]);

/** Icons kept as Radix drew them, with the reason. */
export const singleTone = Object.fromEntries([
	...all("stroke", [
		"arrow-bottom-left",
		"arrow-bottom-right",
		"arrow-down",
		"arrow-left",
		"arrow-right",
		"arrow-top-left",
		"arrow-top-right",
		"arrow-up",
		"border-solid",
		"caret-down",
		"caret-left",
		"caret-right",
		"caret-sort",
		"caret-up",
		"check",
		"chevron-down",
		"chevron-left",
		"chevron-right",
		"chevron-up",
		"corner-bottom-left",
		"corner-bottom-right",
		"corner-top-left",
		"corner-top-right",
		"cross-1",
		"cross-2",
		"cursor-text",
		"dash",
		"divider-horizontal",
		"divider-vertical",
		"eye-closed",
		"height",
		"minus",
		"plus",
		"reset",
		"size",
		"slash",
		"width",
	]),
	...all("solid", [
		"bookmark-filled",
		"dot-filled",
		"drawing-pin-filled",
		"heart-filled",
		"sewing-pin-filled",
		"star-filled",
		"triangle-down",
		"triangle-left",
		"triangle-right",
		"triangle-up",
	]),
	...all("marks", [
		"border-dashed",
		"border-dotted",
		"component-placeholder",
		"dots-horizontal",
		"dots-vertical",
	]),
	...all("letter", [
		"exclamation-mark",
		"font-bold",
		"font-family",
		"font-italic",
		"font-roman",
		"heading",
		"pilcrow",
		"question-mark",
		"quote",
		"text",
		"text-none",
	]),
	...all("brand", [
		"codesandbox-logo",
		"discord-logo",
		"figma-logo",
		"framer-logo",
		"github-logo",
		"iconjar-logo",
		"instagram-logo",
		"linkedin-logo",
		"modulz-logo",
		"notion-logo",
		"sketch-logo",
		"stitches-logo",
		"twitter-logo",
		"vercel-logo",
	]),
	...all("toned", [
		"shadow",
		"shadow-inner",
		"shadow-none",
		"shadow-outer",
		"transparency-grid",
	]),
]);
