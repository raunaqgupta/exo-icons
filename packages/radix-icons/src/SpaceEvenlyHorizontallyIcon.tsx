import * as React from "react";
import type { IconProps } from "./types.js";

export const SpaceEvenlyHorizontallyIcon = React.forwardRef<
	SVGSVGElement,
	IconProps
>(function SpaceEvenlyHorizontallyIcon(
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
				d="M0.99999,13.4999c0,0.2761 -0.22386,0.5 -0.5,0.5c-0.27614,0 -0.5,-0.2239 -0.5,-0.5l0,-11.99991c0,-0.27614 0.22386,-0.5 0.5,-0.5c0.27614,0 0.49999,0.22386 0.5,0.5zM14.9999,13.4999c0,0.2761 -0.2239,0.5 -0.5,0.5c-0.2762,0 -0.5,-0.2239 -0.5,-0.5v-11.99991c0,-0.27614 0.2238,-0.5 0.5,-0.5c0.2761,0 0.5,0.22386 0.5,0.5z"
				fill={color}
			/>
			<path
				d="M6.99994,7.99993c0,0.55228 -0.44771,1 -0.99999,1h-2.99997c-0.55228,0 -1,-0.44772 -1,-1v-0.99999c0,-0.55228 0.44772,-0.99999 1,-0.99999h2.99997c0.55228,0 0.99999,0.44771 0.99999,0.99999zM12.9999,7.99993c0,0.55229 -0.4477,1 -1,1h-2.99997c-0.55228,0 -1,-0.44772 -1,-1v-0.99999c0,-0.55228 0.44772,-0.99999 1,-0.99999h2.99997c0.5523,0 1,0.44771 1,0.99999z"
				fill={color}
			/>
		</svg>
	);
});

export default SpaceEvenlyHorizontallyIcon;
