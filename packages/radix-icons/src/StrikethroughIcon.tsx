import * as React from "react";
import type { IconProps } from "./types.js";

export const StrikethroughIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function StrikethroughIcon(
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
					d="M11.0003,7.0996v0.00001h1.5l0.0811,0.00879c0.1818,0.03762 0.3193,0.19861 0.3193,0.3916c0,0.193 -0.1375,0.35397 -0.3193,0.3916l-0.0811,0.00879h-1.5v0.00001h-1v-0.00001h-4.99999v0.00001h-1v-0.00001h-1.5c-0.22092,0 -0.4004,-0.17948 -0.4004,-0.40039c0.00002,-0.2209 0.17949,-0.40039 0.4004,-0.40039h1.5v-0.00001l1,0v0.00001h4.99999v-0.00001z"
					fill={color}
				/>
				<path
					d="M10.5003,2.75c0.276,0.00018 0.5,0.22397 0.5,0.5v3.8496l-1,0v-3.8496c0,-0.27614 0.2239,-0.5 0.5,-0.5zM11.0003,7.9004v0.6494c0,1.9329 -1.56715,3.4998 -3.49999,3.5c-1.933,0 -3.5,-1.567 -3.5,-3.5v-0.6494h1v0.6494c0,1.38072 1.11928,2.5 2.5,2.5c1.38055,-0.0002 2.49999,-1.1194 2.49999,-2.5v-0.6494zM4.00031,7.0996v-3.8496c0,-0.27614 0.22385,-0.5 0.5,-0.5c0.27598,0.00018 0.5,0.22397 0.5,0.5v3.8496z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default StrikethroughIcon;
