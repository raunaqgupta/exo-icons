import * as React from "react";
import type { IconProps } from "./types.js";

export const AllSidesIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function AllSidesIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M3,9.75l-2.25,-2.25l2.25,-2.25zM14.25,7.5l-2.25,2.25v-4.5z"
					fill={color}
				/>
				<path
					d="M7.5,14.25l-2.25,-2.25h4.5zM9.75,3h-4.5l2.25,-2.25z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default AllSidesIcon;
