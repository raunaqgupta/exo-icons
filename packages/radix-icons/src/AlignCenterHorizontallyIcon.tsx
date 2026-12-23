import * as React from "react";
import type { IconProps } from "./types.js";

export const AlignCenterHorizontallyIcon = React.forwardRef<
	SVGSVGElement,
	IconProps
>(function AlignCenterHorizontallyIcon(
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
				d="M13.00442,9c-0.00151,0.00001 -0.00301,0.00001 -0.00452,0.00001h-5.00002v4.49999c0,0.2761 -0.22386,0.5 -0.5,0.5c-0.27614,0 -0.5,-0.2239 -0.5,-0.5v-4.49999h-5c-0.00151,0 -0.00301,0 -0.00452,-0.00001zM6.99988,6v-4.49999c0,-0.27614 0.22386,-0.5 0.5,-0.5c0.27614,0 0.5,0.22386 0.5,0.5v4.49999z"
				fill={color}
			/>
			<path
				d="M13.9999,8.00001c0,0.55077 -0.44526,0.99756 -0.99548,0.99999h-11.00906c-0.55021,-0.00243 -0.99548,-0.44922 -0.99548,-0.99999v-1c0,-0.55229 0.44771,-1 1,-1h5v-0.00001h1v0.00001h5.00002c0.5523,0 1,0.44771 1,1z"
				fill={color}
			/>
		</svg>
	);
});

export default AlignCenterHorizontallyIcon;
