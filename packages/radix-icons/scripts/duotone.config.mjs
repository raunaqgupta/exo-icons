// The icons that get a second tone, and which part of them is lighter. There are no fills: the
// second tone is always a part Radix already drew. An icon belongs here only if it has a clear
// main part and a supporting one, such as the borders in `border-left` or the arrow in
// `font-size`. Every other icon stays as Radix drew it.
//
//   lines: the lighter parts, as indexes of the subpaths in the icon's path, or "dots" for every
//          small round part, or "right" for the parts in the right half.
//   cut:   for parts joined to the rest in one subpath: whatever is drawn inside these
//          [x, y, width, height] boxes, or inside a disc around the centre ({ radius }), is lighter.

const pane = { cut: [[1, 2, 13, 11]] };
const cardStack = { cut: [[0, 11, 15, 4]] };

export const duotone = {
	// Guide lines, next to the shape they align
	"align-baseline": { lines: [0] },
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

	// Dotted guides
	angle: { lines: "dots" },
	"aspect-ratio": { lines: "dots" },
	"border-all": { lines: "dots" },
	"border-bottom": { lines: "dots" },
	"border-left": { lines: "dots" },
	"border-right": { lines: "dots" },
	"border-split": { lines: "dots" },
	"border-top": { lines: "dots" },
	calendar: { lines: "dots" },
	"clipboard-copy": { lines: "dots" },
	container: { lines: "dots" },
	margin: { lines: "dots" },
	padding: { lines: "dots" },
	section: { lines: "dots" },

	// Dividers and markings inside a frame
	globe: { cut: { radius: 5.7 } },
	"globe-2": { cut: { radius: 5.7 } },
	grid: { cut: [[2, 2, 11, 11]] },
	layout: { cut: [[2, 2, 11, 11]] },
	"ruler-horizontal": { cut: [[1, 5, 13, 5]] },
	table: { cut: [[2, 2, 11, 11]] },
	"view-grid": pane,
	"view-horizontal": pane,
	"view-vertical": pane,

	// Tracks, with the handle as the main part
	commit: {
		cut: [
			[0, 0, 4.1, 15],
			[10.9, 0, 4.1, 15],
		],
	},
	"mixer-horizontal": {
		cut: [
			[0, 0, 3, 7.5],
			[8, 0, 7, 7.5],
			[0, 7.5, 7, 7.5],
			[12, 7.5, 3, 7.5],
		],
	},
	"mixer-vertical": {
		cut: [
			[0, 0, 7.5, 7],
			[0, 12, 7.5, 3],
			[7.5, 0, 7.5, 3],
			[7.5, 8, 7.5, 7],
		],
	},
	slider: {
		cut: [
			[0, 0, 5.75, 15],
			[11.25, 0, 3.75, 15],
		],
	},

	// Text, with its arrow, lines or second letter
	"activity-log": { lines: [0, 3, 6] },
	"dropdown-menu": { lines: [0, 1, 3, 4, 5] },
	"file-text": { lines: [2, 3, 4] },
	"font-size": { lines: [0] },
	"font-style": { lines: "right" },
	"id-card": { lines: [3, 4, 5] },
	"letter-case-capitalize": { lines: "right" },
	"letter-case-lowercase": { lines: "right" },
	"letter-case-toggle": { lines: "right" },
	"letter-case-uppercase": { lines: "right" },
	"letter-spacing": { lines: [0] },
	"line-height": { lines: [1, 2, 3] },
	"list-bullet": { lines: [1, 3, 5] },
	overline: { lines: [1] },
	reader: { lines: [2, 3, 4] },
	strikethrough: { cut: [[0, 7.0996, 15, 0.8008]] },
	"text-align-bottom": { lines: [1, 2, 3] },
	"text-align-middle": { lines: [1, 2, 4] },
	"text-align-top": { lines: [1, 2, 3] },
	underline: { lines: [0] },

	// The box or tray an arrow or pencil goes in or out of
	download: { lines: [0] },
	enter: { lines: [0] },
	exit: { lines: [0] },
	"external-link": { lines: [0] },
	"open-in-new-window": { lines: [1] },
	"pencil-2": { lines: [0] },
	"share-2": { lines: [0] },
	upload: { lines: [0] },

	// Something behind, around or trailing the main part
	"card-stack": cardStack,
	"card-stack-minus": cardStack,
	"card-stack-plus": cardStack,
	code: { lines: [0] },
	copy: {
		cut: [
			[0, 0, 15, 4],
			[0, 4, 4, 11],
		],
	},
	dimensions: { lines: [0, 3] },
	"double-arrow-down": { lines: [1] },
	"double-arrow-left": { lines: [1] },
	"double-arrow-right": { lines: [0] },
	"double-arrow-up": { lines: [0] },
	input: { lines: [1, 2] },
	layers: { lines: [0, 1] },
	"link-break-1": { lines: [1, 2] },
	"link-break-2": { lines: [0, 1, 3, 5, 6, 7] },
	"magic-wand": { lines: [1, 3, 4] },
	moon: { lines: [2, 3, 4] },
	people: { lines: [1, 3] },
	resume: { lines: [0] },
	rocket: { lines: [0, 2, 4] },
	"rotate-counter-clockwise": { lines: [2] },
	"speaker-loud": { lines: [1, 3] },
	"speaker-moderate": { lines: [2] },
	"speaker-quiet": { lines: [2] },
	stack: { lines: [0] },
	sun: { lines: [0, 1, 2, 5, 6, 7, 8, 9] },
};
