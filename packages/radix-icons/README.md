# Exo Icons

A set of 332 crisp 15×15 icons for [Exo](https://github.com/raunaqgupta/exo-ds), 250 of them duo-tone. Based on [Radix Icons](https://github.com/radix-ui/icons).

---

## Usage

Every icon is a React component in `src/` and an SVG in `icons/`. Names, sizes and props are the same as in Radix Icons.

The package isn't published to npm yet and is still named `@radix-ui/react-icons` in this repo. Installing that name from npm gets you the original, single-tone icons.

```js
import { FaceIcon, ImageIcon, SunIcon } from "@radix-ui/react-icons";

function MyComponent() {
	return (
		<div>
			<FaceIcon />
			<SunIcon />
			<ImageIcon />
		</div>
	);
}
```

## Duo-tone

Both tones come from one color, `currentColor` or the `color` prop, so an icon follows the text around it in any theme:

- **Areas** that the outline encloses are tinted at 20%.
- **Secondary parts**, such as guide lines, dots and every other row, are drawn at 50%. Black at 50% on white has a contrast of about 4:1.

The outlines themselves are unchanged from Radix Icons.

`pnpm duotone` adds the second tone to any single-tone SVG in `icons/` and updates its component. It skips icons that already have one. The choices for each icon are in [`scripts/duotone.config.mjs`](./scripts/duotone.config.mjs).

### Icons kept as they were

- **A single stroke or arrow: nothing is enclosed and there is no second part.** `arrow-bottom-left`, `arrow-bottom-right`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-top-left`, `arrow-top-right`, `arrow-up`, `border-solid`, `caret-down`, `caret-left`, `caret-right`, `caret-sort`, `caret-up`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `corner-bottom-left`, `corner-bottom-right`, `corner-top-left`, `corner-top-right`, `cross-1`, `cross-2`, `cursor-text`, `dash`, `divider-horizontal`, `divider-vertical`, `eye-closed`, `height`, `minus`, `plus`, `reset`, `size`, `slash`, `width`
- **Solid on purpose: the shape is the whole icon, or the filled twin of an outlined icon.** `bookmark-filled`, `dot-filled`, `drawing-pin-filled`, `heart-filled`, `sewing-pin-filled`, `star-filled`, `triangle-down`, `triangle-left`, `triangle-right`, `triangle-up`
- **Equal marks that only read together.** `border-dashed`, `border-dotted`, `component-placeholder`, `dots-horizontal`, `dots-vertical`
- **A letterform or punctuation mark, which reads as one glyph.** `exclamation-mark`, `font-bold`, `font-family`, `font-italic`, `font-roman`, `heading`, `pilcrow`, `question-mark`, `quote`, `text`, `text-none`
- **A company's logo. Their brand guidelines generally don't allow changed logos, and the MIT license doesn't cover trademarks.** `codesandbox-logo`, `discord-logo`, `figma-logo`, `framer-logo`, `github-logo`, `iconjar-logo`, `instagram-logo`, `linkedin-logo`, `modulz-logo`, `notion-logo`, `sketch-logo`, `stitches-logo`, `twitter-logo`, `vercel-logo`
- **Radix already draws it with lighter tones.** `shadow`, `shadow-inner`, `shadow-none`, `shadow-outer`, `transparency-grid`

## Contributing

Please follow our [contributing guidelines](./CONTRIBUTING.md).

## Authors

Exo Icons is maintained by Raunaq Gupta ([@raunaqgupta](https://github.com/raunaqgupta)).

It's a fork of [Radix Icons](https://github.com/radix-ui/icons), which was designed and built by the [WorkOS](https://workos.com) team:

- Vlad Moroz ([@vladyslavmoroz](https://twitter.com/vladyslavmoroz))
- Colm Tuite ([@colmtuite](https://twitter.com/colmtuite))
- Pedro Duarte ([@peduarte](https://twitter.com/peduarte))
- Lochlan Bunn ([@loklaan](https://twitter.com/loklaan))

This project isn't affiliated with or endorsed by WorkOS or Radix.

## License

Licensed under the MIT License. The original icons and code are Copyright © 2022-present WorkOS.

The license allows using, changing, renaming and redistributing the icons, commercially too. Its one condition is that every copy, or substantial part of one, keeps the copyright and license text in [LICENSE](../../LICENSE). It doesn't cover the trademarks in the logo icons.
