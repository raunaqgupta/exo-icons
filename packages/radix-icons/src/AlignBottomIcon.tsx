import * as React from "react";
import type { IconProps } from "./types.js";

export const AlignBottomIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function AlignBottomIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M13.5,14c0.2761,0 0.5,0.2239 0.5,0.5c0,0.2761 -0.2239,0.5 -0.5,0.5h-12c-0.27614,0 -0.5,-0.2239 -0.5,-0.5c0,-0.2761 0.22386,-0.5 0.5,-0.5z"
					fill={color}
				/>
				<path
					d="M8,2c0.55228,0 1,0.44772 1,1v11h-3v-11c0,-0.55228 0.44772,-1 1,-1z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default AlignBottomIcon;
