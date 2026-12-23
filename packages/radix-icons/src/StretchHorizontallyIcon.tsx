import * as React from "react";
import type { IconProps } from "./types.js";

export const StretchHorizontallyIcon = React.forwardRef<
	SVGSVGElement,
	IconProps
>(function StretchHorizontallyIcon(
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
				d="M0.99999,8.99993l0,4.49997c0,0.2761 -0.22386,0.5 -0.5,0.5c-0.27614,0 -0.5,-0.2239 -0.5,-0.5l0,-11.99991c0,-0.27614 0.22386,-0.5 0.5,-0.5c0.27614,0 0.49999,0.22386 0.5,0.5zM14,1.48989c0.00538,-0.27148 0.22708,-0.4899 0.4999,-0.4899c0.2761,0 0.5,0.22386 0.5,0.5v11.99991c0,0.2761 -0.2239,0.5 -0.5,0.5c-0.27282,0 -0.49452,-0.21846 -0.4999,-0.4899z"
				fill={color}
			/>
			<path
				d="M0.99999,5.99995h12.99991v-4.49996c0,-0.00338 0.00003,-0.00674 0.0001,-0.0101v12.02011c-0.00007,-0.00336 -0.0001,-0.00673 -0.0001,-0.0101v-4.49997h-12.99991z"
				fill={color}
			/>
		</svg>
	);
});

export default StretchHorizontallyIcon;
