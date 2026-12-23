import * as React from "react";
import type { IconProps } from "./types.js";

export const TextAlignCenterIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function TextAlignCenterIcon(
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
					d="M10.5,7c0.2761,0 0.5,0.22386 0.5,0.5c0,0.27614 -0.2239,0.5 -0.5,0.5h-6c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5z"
					fill={color}
				/>
				<path
					d="M11.5,10c0.2761,0 0.5,0.2239 0.5,0.5c0,0.2761 -0.2239,0.5 -0.5,0.5h-8c-0.27614,0 -0.5,-0.2239 -0.5,-0.5c0,-0.2761 0.22386,-0.5 0.5,-0.5zM12.5,4c0.2761,0 0.5,0.22386 0.5,0.5c0,0.27614 -0.2239,0.5 -0.5,0.5h-10c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default TextAlignCenterIcon;
