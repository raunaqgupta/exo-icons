import * as React from "react";
import type { IconProps } from "./types.js";

export const AlignLeftIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function AlignLeftIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M0,1.49999c0,-0.27614 0.22386,-0.5 0.5,-0.5c0.27614,0 0.5,0.22386 0.5,0.5l0,4.49996h0.00001v2.99998h-0.00001v4.49997c0,0.2761 -0.22386,0.5 -0.5,0.5c-0.27614,0 -0.5,-0.2239 -0.5,-0.5z"
					fill={color}
				/>
				<path
					d="M1,5.99995h10.9999c0.5523,0 1,0.44771 1,0.99999v0.99999c0,0.55228 -0.4477,1 -1,1h-10.9999z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default AlignLeftIcon;
