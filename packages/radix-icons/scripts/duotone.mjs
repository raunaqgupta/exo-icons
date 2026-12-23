// Draws the supporting parts of the icons listed in duotone.config.mjs in a lighter tone, in
// icons/ and in the matching component in src/. Icons that already have a lighter tone are left
// alone, so it's safe to run again, such as after pulling new icons from Radix.
//
//   pnpm duotone
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import paper from "paper-jsdom";
import prettier from "prettier";
import { duotone } from "./duotone.config.mjs";

// Of currentColor. Black at 50% on white is about 4:1, above the 3:1 WCAG asks of graphics.
const LIGHT = ".5";

const ICONS = new URL("../icons/", import.meta.url);
const SRC = new URL("../src/", import.meta.url);
paper.setup([15, 15]);

const attribute = (tag, name) =>
	tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1];
const key = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const lighten = (tag) =>
	tag.replace(/^<\w+/, (start) => `${start} opacity="${LIGHT}"`);

function isLight(lines, { x, width, height }, index) {
	if (lines === "dots") return width <= 1.3 && height <= 1.3;
	if (lines === "right") return x + width / 2 > 7.5;
	return lines.includes(index);
}

/** The size and position of a <path>, <rect> or <circle>. Transforms are ignored: they only turn dots. */
function bounds(tag) {
	const n = (name) => Number(attribute(tag, name) ?? 0);
	if (tag.startsWith("<path"))
		return new paper.CompoundPath(attribute(tag, "d")).bounds;
	if (tag.startsWith("<rect"))
		return { x: n("x"), width: n("width"), height: n("height") };
	return { x: n("cx") - n("r"), width: 2 * n("r"), height: 2 * n("r") };
}

function cutShape(cut) {
	if (cut.radius) return new paper.Path.Circle([7.5, 7.5], cut.radius);
	return cut
		.map(
			([x, y, width, height]) =>
				new paper.Path.Rectangle([x, y], [width, height]),
		)
		.reduce((a, b) => a.unite(b));
}

/** The icon's shapes as [light, strong], each a list of tags. */
function split(tags, { lines, cut }) {
	if (tags.length > 1) {
		const light = tags.filter((tag, i) => isLight(lines, bounds(tag), i));
		return [light, tags.filter((tag) => !light.includes(tag))];
	}
	const [tag] = tags;
	const withData = (d) => (d ? [tag.replace(/ d="[^"]*"/, ` d="${d}"`)] : []);
	const whole = new paper.CompoundPath(attribute(tag, "d"));
	if (cut) {
		const shape = cutShape(cut);
		return [
			withData(whole.intersect(shape).pathData),
			withData(whole.subtract(shape).pathData),
		];
	}
	const parts = whole.children.map((path, i) => ({
		d: path.pathData,
		light: isLight(lines, path.bounds, i),
	}));
	const join = (light) =>
		parts
			.filter((part) => part.light === light)
			.map((part) => part.d)
			.join("");
	return [withData(join(true)), withData(join(false))];
}

function toJsx(shapes) {
	return shapes
		.replace(
			/ ([a-z]+)-([a-z])([a-z]+)=/g,
			(_, a, b, c) => ` ${a}${b.toUpperCase()}${c}=`,
		)
		.replace(/"currentColor"/g, "{color}");
}

const components = new Map(
	readdirSync(SRC)
		.filter((file) => file.endsWith("Icon.tsx"))
		.map((file) => [key(file.slice(0, -"Icon.tsx".length)), file]),
);

let changed = 0;
for (const [name, rule] of Object.entries(duotone)) {
	const file = new URL(`${name}.svg`, ICONS);
	const svg = readFileSync(file, "utf8");
	if (svg.includes("opacity=")) continue;

	const [light, strong] = split(
		svg.match(/<(path|rect|circle)[^>]*\/>/g),
		rule,
	);
	if (!light.length || !strong.length)
		throw new Error(`${name}: the rule doesn't split the icon in two`);
	const shapes = [...light.map(lighten), ...strong].join("");

	const component = components.get(key(name));
	if (!component) throw new Error(`${name} has no component in src/`);
	const tsx = new URL(component, SRC);
	const source = readFileSync(tsx, "utf8").replace(
		/(<svg[^]*?ref=\{forwardedRef\}\s*>)[^]*(<\/svg>)/,
		(_, start, end) => `${start}${toJsx(shapes)}${end}`,
	);
	writeFileSync(file, `${svg.match(/^<svg[^>]*>/)[0]}${shapes}</svg>`);
	writeFileSync(
		tsx,
		await prettier.format(source, { parser: "typescript", useTabs: true }),
	);
	changed++;
}
console.log(
	`${Object.keys(duotone).length} duo-tone icons, ${changed} changed`,
);
