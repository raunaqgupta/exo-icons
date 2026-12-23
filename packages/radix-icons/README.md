# Exo Icons

A set of 332 crisp 15×15 icons for [Exo](https://github.com/raunaqgupta/exo-ds), 99 of them duo-tone. Based on [Radix Icons](https://github.com/radix-ui/icons).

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

An icon has a second tone only if it has a clear main part and a supporting one, such as the guides around `border-left` or the arrow beside the letter in `font-size`. That's 99 of the 332 icons. The rest look the same as in Radix Icons.

- There are no fills. The lighter part is always something Radix already drew, and no shape has changed.
- Both tones come from one color, `currentColor` or the `color` prop, so an icon follows the text around it in any theme. The lighter part is drawn at 50%; for black on white that's a contrast of about 4:1.
- Company logos stay single-tone. Brand guidelines generally don't allow changing them.

[`scripts/duotone.config.mjs`](./scripts/duotone.config.mjs) lists every duo-tone icon and which part is lighter. `pnpm duotone` applies it to the SVGs in `icons/` and to their components, and skips icons that are already duo-tone.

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
