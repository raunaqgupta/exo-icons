import * as React from "react";
import type { IconProps } from "./types.js";

export const CardStackPlusIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function CardStackPlusIcon(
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
					d="M13,11v0.5c0,0.8284 -0.6716,1.5 -1.5,1.5h-8c-0.82843,0 -1.5,-0.6716 -1.5,-1.5v-0.5h1v0.5c0,0.2761 0.22386,0.5 0.5,0.5h8c0.2761,0 0.5,-0.2239 0.5,-0.5v-0.5z"
					fill={color}
				/>
				<path
					d="M12.5,2c0.8284,0 1.5,0.67157 1.5,1.5v6c0,0.6528 -0.4178,1.206 -1,1.4121v0.0879h-11v-0.0879c-0.58218,-0.2061 -1,-0.7593 -1,-1.4121v-6c0,-0.82843 0.67157,-1.5 1.5,-1.5zM2.5,3c-0.27614,0 -0.5,0.22386 -0.5,0.5v6c0,0.27614 0.22386,0.5 0.5,0.5h10c0.2761,0 0.5,-0.22386 0.5,-0.5v-6c0,-0.27614 -0.2239,-0.5 -0.5,-0.5zM7.5,4c0.27614,0 0.5,0.22386 0.5,0.5v1.5h1.5c0.27614,0 0.5,0.22386 0.5,0.5c0,0.27614 -0.22386,0.5 -0.5,0.5h-1.5v1.5c0,0.27614 -0.22386,0.5 -0.5,0.5c-0.27614,0 -0.5,-0.22386 -0.5,-0.5v-1.5h-1.5c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5h1.5v-1.5c0,-0.27614 0.22386,-0.5 0.5,-0.5z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default CardStackPlusIcon;
