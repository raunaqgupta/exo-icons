import * as React from "react";
import type { IconProps } from "./types.js";

export const SpaceBetweenVerticallyIcon = React.forwardRef<
	SVGSVGElement,
	IconProps
>(function SpaceBetweenVerticallyIcon(
	{ color = "currentColor", ...props },
	forwardedRef,
) {
	return (
		<svg
			width="15"
			height="15"
			viewBox="0 0 15 15"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
			ref={forwardedRef}
		>
			<path
				opacity=".5"
				d="M13.4999,14c0.2761,0 0.5,0.2239 0.5,0.5c0,0.2761 -0.2239,0.5 -0.5,0.5h-12.00002c-0.27615,0 -0.5,-0.2239 -0.5,-0.5c0,-0.2761 0.22385,-0.5 0.5,-0.5zM13.4999,0.00002c0.2761,0 0.5,0.22386 0.5,0.5c0,0.27508 -0.22217,0.49827 -0.4968,0.49999l-12.00641,0c-0.27468,-0.00172 -0.49681,-0.22491 -0.49681,-0.49999c0,-0.27614 0.22385,-0.5 0.5,-0.5z"
				fill={color}
			/>
			<path
				d="M5.99987,14v-4c0,-0.55224 0.44777,-0.99993 1,-0.99999h1c0.55228,0 1,0.44771 1,0.99999v4zM13.5031,1c-0.00106,0.00001 -0.00213,0.00001 -0.0032,0.00001h-4.50003v4c0,0.55228 -0.44772,1 -1,1h-1c-0.55223,-0.00007 -1,-0.44776 -1,-1v-4h-4.49999c-0.00107,0 -0.00213,0 -0.0032,-0.00001z"
				fill={color}
			/>
		</svg>
	);
});

export default SpaceBetweenVerticallyIcon;
