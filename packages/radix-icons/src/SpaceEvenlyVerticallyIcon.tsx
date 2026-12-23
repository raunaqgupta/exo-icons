import * as React from "react";
import type { IconProps } from "./types.js";

export const SpaceEvenlyVerticallyIcon = React.forwardRef<
	SVGSVGElement,
	IconProps
>(function SpaceEvenlyVerticallyIcon(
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
				d="M13.4999,14c0.2761,0 0.5,0.2239 0.5,0.5c0,0.2761 -0.2239,0.5 -0.5,0.5h-12.00002c-0.27615,0 -0.5,-0.2239 -0.5,-0.5c0,-0.2761 0.22385,-0.5 0.5,-0.5zM13.4999,0.00002c0.2761,0 0.5,0.22386 0.5,0.5c0,0.27614 -0.2239,0.5 -0.5,0.5h-12.00002c-0.27615,0 -0.5,-0.22385 -0.5,-0.5c0,-0.27614 0.22385,-0.5 0.5,-0.5z"
				fill={color}
			/>
			<path
				d="M7.99987,8.00001c0.55228,0 1,0.44771 1,1v2.99999c0,0.5523 -0.44772,1 -1,1h-1c-0.55223,-0.0001 -1,-0.4478 -1,-1v-2.99999c0,-0.55225 0.44777,-0.99994 1,-1zM7.99987,2.00001c0.55228,0 1,0.44772 1,1v3c0,0.55228 -0.44772,1 -1,1h-1c-0.55223,-0.00007 -1,-0.44776 -1,-1v-3c0,-0.55224 0.44777,-0.99993 1,-1z"
				fill={color}
			/>
		</svg>
	);
});

export default SpaceEvenlyVerticallyIcon;
