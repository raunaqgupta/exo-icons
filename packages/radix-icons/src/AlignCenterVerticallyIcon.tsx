import * as React from "react";
import type { IconProps } from "./types.js";

export const AlignCenterVerticallyIcon = React.forwardRef<
	SVGSVGElement,
	IconProps
>(function AlignCenterVerticallyIcon(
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
				d="M9,7.00001h4.4999c0.2761,0 0.5,0.22386 0.5,0.5c0,0.27614 -0.2239,0.5 -0.5,0.5h-4.4999zM6,13.01565c-0.00008,-0.00521 -0.00012,-0.01043 -0.00012,-0.01565v-4.99999h-4.5c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5h4.5v-5c0,-0.00523 0.00004,-0.01044 0.00012,-0.01565z"
				fill={color}
			/>
			<path
				d="M7.99988,1.00001c0.55228,0 1,0.44771 1,1v5h0.00012l0,1h-0.00012v4.99999c0,0.5523 -0.44772,1 -1,1h-1c-0.54706,0 -0.99152,-0.43927 -0.99988,-0.98435l0,-11.03129c0.00836,-0.54507 0.45282,-0.98435 0.99988,-0.98435z"
				fill={color}
			/>
		</svg>
	);
});

export default AlignCenterVerticallyIcon;
