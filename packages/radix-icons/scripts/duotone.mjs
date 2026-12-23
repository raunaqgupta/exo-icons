// Gives every single-tone SVG in icons/ a second tone and updates the matching component in src/.
// The rules are in duotone.config.mjs. Icons that already have a second tone are left alone, so
// it's safe to run again, such as after pulling new icons from Radix.
//
//   pnpm duotone          write the icons
//   pnpm duotone --check  only check that every icon is duo-tone or listed as single-tone
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import paper from "paper-jsdom";
import prettier from "prettier";
import { duotone, singleTone } from "./duotone.config.mjs";

// Both tones are currentColor. TINT fills areas. LINE is for parts that must stay readable on
// their own: black text at 50% on white is about 4:1, above the 3:1 WCAG asks of graphics.
const TINT = ".2";
const LINE = ".5";

const ICONS = new URL("../icons/", import.meta.url);
const SRC = new URL("../src/", import.meta.url);
const check = process.argv.includes("--check");
paper.setup([15, 15]);

const attribute = (tag, name) =>
	tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1];
const key = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

/** The closed subpaths of some path data, with how many others each is nested in. */
function subpaths(d) {
	const paths = [...new paper.CompoundPath(d).children].map((child) => {
		const path = child.clone({ insert: false });
		path.closed = true;
		return path;
	});
	const isInside = (a, b) => {
		if (Math.abs(b.area) <= Math.abs(a.area)) return false;
		const samples = 9;
		let hits = 0;
		for (let i = 0; i < samples; i++) {
			if (b.contains(a.getPointAt((a.length * (i + 0.5)) / samples))) hits++;
		}
		return hits >= samples - 1;
	};
	return paths.map((path) => ({
		path,
		d: path.pathData,
		depth: paths.filter((other) => other !== path && isInside(path, other))
			.length,
	}));
}

function isLine(rule, { x, y, width, height }, index) {
	const isDot = width <= 1.3 && height <= 1.3;
	const cx = x + width / 2;
	const cy = y + height / 2;
	if (rule === "dots") return isDot;
	if (rule === "inner-dots")
		return isDot && [cx, cy].some((c) => Math.abs(c - 7.5) < 0.1);
	if (rule === "right") return cx > 7.5;
	return rule.includes(index);
}

function bounds(tag) {
	const n = (name) => Number(attribute(tag, name) ?? 0);
	if (tag.startsWith("<circle")) {
		return {
			x: n("cx") - n("r"),
			y: n("cy") - n("r"),
			width: 2 * n("r"),
			height: 2 * n("r"),
		};
	}
	if (tag.startsWith("<rect")) {
		const [width, height] = [n("width"), n("height")];
		const move = attribute(tag, "transform")
			?.match(/-?[\d.]+/g)
			?.map(Number);
		if (!move) return { x: n("x"), y: n("y"), width, height };
		// Radix's rotated dots, as "rotate(angle x y)" or "matrix(...)": only the size and centre matter.
		const item = new paper.Path.Rectangle({
			point: [n("x"), n("y")],
			size: [width, height],
			insert: false,
		});
		if (attribute(tag, "transform").startsWith("rotate"))
			item.rotate(move[0], [move[1] ?? 0, move[2] ?? 0]);
		else item.transform(new paper.Matrix(...move));
		return item.bounds;
	}
	return new paper.CompoundPath(attribute(tag, "d")).bounds;
}

/** The SVG with its second tone. */
export function addTone(svg, name) {
	const [open] = svg.match(/^<svg[^>]*>/);
	const body = svg.slice(open.length, svg.lastIndexOf("</svg>"));
	const tags = body.match(/<(path|rect|circle)[^>]*\/>/g);
	const { lines, cut, tint, fill = true } = duotone[name] ?? {};
	const withTone = (tag, tone) =>
		tag.replace(/^<\w+/, (start) => `${start} opacity="${tone}"`);
	let shapes = body;
	const tints = tint ? [tint] : [];

	if (tags.length === 1) {
		const [tag] = tags;
		const withData = (d) => tag.replace(/ d="[^"]*"/, ` d="${d}"`);
		const parts = subpaths(attribute(tag, "d"));
		if (fill)
			tints.unshift(
				...parts.filter((part) => part.depth % 2).map((part) => part.d),
			);
		if (lines) {
			const light = parts.filter((part, i) =>
				isLine(lines, part.path.bounds, i),
			);
			const strong = parts.filter((part) => !light.includes(part));
			if (!light.length || !strong.length)
				throw new Error(`${name}: "lines" doesn't split the icon`);
			shapes =
				withTone(withData(light.map((part) => part.d).join("")), LINE) +
				withData(strong.map((part) => part.d).join(""));
		} else if (cut) {
			const whole = new paper.CompoundPath(attribute(tag, "d"));
			const box = cut
				.map(([x, y, w, h]) => new paper.Path.Rectangle([x, y], [w, h]))
				.reduce((a, b) => a.unite(b));
			shapes =
				withTone(withData(whole.intersect(box).pathData), LINE) +
				withData(whole.subtract(box).pathData);
		}
	} else if (lines) {
		const light = tags.filter((tag, i) => isLine(lines, bounds(tag), i));
		if (!light.length || light.length === tags.length)
			throw new Error(`${name}: "lines" doesn't split the icon`);
		shapes = tags
			.map((tag) => (light.includes(tag) ? withTone(tag, LINE) : tag))
			.join("");
	}

	// Even-odd, so a ring inside a tinted area stays clear in the middle.
	const area = tints.length
		? `<path opacity="${TINT}" d="${tints.join("")}" fill="currentColor" fill-rule="evenodd"/>`
		: "";
	if (!area && shapes === body)
		throw new Error(`${name}: nothing to tone. Add it to duotone.config.mjs`);
	return `${open}${area}${shapes}</svg>`;
}

function toJsx(svg) {
	return svg
		.replace(/^<svg[^>]*>|<\/svg>\s*$/g, "")
		.replace(
			/ ([a-z]+)-([a-z])([a-z]+)=/g,
			(_, a, b, c) => ` ${a}${b.toUpperCase()}${c}=`,
		)
		.replace(/"currentColor"/g, "{color}");
}

const names = readdirSync(ICONS)
	.filter((file) => file.endsWith(".svg"))
	.map((file) => file.slice(0, -4));
const components = new Map(
	readdirSync(SRC)
		.filter((file) => file.endsWith("Icon.tsx"))
		.map((file) => [key(file.slice(0, -"Icon.tsx".length)), file]),
);
const unknown = [...Object.keys(duotone), ...Object.keys(singleTone)].filter(
	(name) => !names.includes(name),
);
if (unknown.length)
	throw new Error(
		`duotone.config.mjs lists icons that don't exist: ${unknown.join(", ")}`,
	);

let toned = 0;
const missing = [];
for (const name of names) {
	const file = new URL(`${name}.svg`, ICONS);
	const svg = readFileSync(file, "utf8");
	if (singleTone[name]) continue;
	if (svg.includes("opacity=")) {
		toned++;
		continue;
	}
	if (check) {
		missing.push(name);
		continue;
	}
	const result = addTone(svg, name);
	const component = components.get(key(name));
	if (!component) throw new Error(`${name} has no component in src/`);
	const tsx = new URL(component, SRC);
	const source = readFileSync(tsx, "utf8").replace(
		/(<svg[^]*?ref=\{forwardedRef\}\s*>)[^]*(<\/svg>)/,
		(_, start, end) => `${start}${toJsx(result)}${end}`,
	);
	writeFileSync(file, result);
	writeFileSync(
		tsx,
		await prettier.format(source, { parser: "typescript", useTabs: true }),
	);
	toned++;
}
if (missing.length) {
	console.error(
		`Single-tone, but not listed in duotone.config.mjs: ${missing.join(", ")}`,
	);
	process.exit(1);
}
console.log(
	`${toned} duo-tone, ${Object.keys(singleTone).length} single-tone, ${names.length} icons`,
);
