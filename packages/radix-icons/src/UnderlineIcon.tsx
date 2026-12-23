import * as React from "react";
import type { IconProps } from "./types.js";

export const UnderlineIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function UnderlineIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M11.5814,13.1084c0.1819,0.0376 0.3193,0.1986 0.3194,0.3916c0,0.193 -0.1375,0.354 -0.3194,0.3916l-0.081,0.0088h-8.00003c-0.22092,0 -0.40039,-0.1795 -0.40039,-0.4004c0.00003,-0.2209 0.17949,-0.4004 0.40039,-0.4004h8.00003z"
					fill={color}
				/>
				<path
					d="M10.5004,2.25c0.2759,0.00019 0.5,0.22398 0.5,0.5v5.2998c0,1.93288 -1.5672,3.4998 -3.50003,3.5c-1.933,0 -3.5,-1.567 -3.5,-3.5v-5.2998c0,-0.27614 0.22385,-0.5 0.5,-0.5c0.27598,0.00019 0.5,0.22398 0.5,0.5v5.2998c0,1.38072 1.11928,2.5 2.5,2.5c1.38055,-0.0002 2.50003,-1.1194 2.50003,-2.5v-5.2998c0,-0.27614 0.2238,-0.5 0.5,-0.5z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default UnderlineIcon;
