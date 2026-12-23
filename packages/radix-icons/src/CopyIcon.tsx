import * as React from "react";
import type { IconProps } from "./types.js";

export const CopyIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function CopyIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M10,4v-1.49997c0,-0.27614 -0.22386,-0.5 -0.5,-0.5h-7c-0.27614,0 -0.5,0.22386 -0.5,0.5v7c0,0.27614 0.22386,0.49997 0.5,0.49997h1.5v1h-1.5c-0.82843,0 -1.5,-0.6715 -1.5,-1.49997v-7c0,-0.82843 0.67157,-1.5 1.5,-1.5h7c0.8284,0 1.5,0.67157 1.5,1.5v1.49997z"
					fill={color}
				/>
				<path
					d="M10,4.00003v-0.00003h1v0.00003h1.5c0.8284,0 1.5,0.67157 1.5,1.5v6.99997c0,0.8284 -0.6716,1.5 -1.5,1.5h-7c-0.82841,0 -1.49998,-0.6716 -1.5,-1.5v-6.99997c0,-0.82843 0.67157,-1.5 1.5,-1.5zM5.5,5.00003c-0.27614,0 -0.5,0.22386 -0.5,0.5v6.99997c0.00002,0.2762 0.22387,0.5 0.5,0.5h7c0.2761,0 0.5,-0.2238 0.5,-0.5v-6.99997c0,-0.27614 -0.2239,-0.5 -0.5,-0.5z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default CopyIcon;
