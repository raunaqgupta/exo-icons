import * as React from "react";
import type { IconProps } from "./types.js";

export const AlignRightIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function AlignRightIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M14.9999,13.5c0,0.2761 -0.2239,0.5 -0.5,0.5c-0.27282,0 -0.49452,-0.21846 -0.4999,-0.4899v-12.0202c0.00538,-0.27148 0.22708,-0.4899 0.4999,-0.4899c0.2761,0 0.5,0.22386 0.5,0.5z"
					fill={color}
				/>
				<path
					d="M14,13.5101c-0.00007,-0.00336 -0.0001,-0.00673 -0.0001,-0.0101v-4.5h-11.00002c-0.55229,0 -1,-0.44772 -1,-1v-1c0,-0.55229 0.44771,-1 1,-1h11.00002v-4.5c0,-0.00338 0.00003,-0.00674 0.0001,-0.0101z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default AlignRightIcon;
