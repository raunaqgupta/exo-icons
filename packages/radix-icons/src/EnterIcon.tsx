import * as React from "react";
import type { IconProps } from "./types.js";

export const EnterIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function EnterIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M12,1c0.5523,0 1,0.44772 1,1v11c0,0.5523 -0.4477,1 -1,1h-7.5c-0.27614,0 -0.5,-0.2239 -0.5,-0.5c0,-0.2761 0.22386,-0.5 0.5,-0.5h7.5v-11h-7.5c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5z"
					fill={color}
				/>
				<path
					d="M5.89648,4.89648c0.17087,-0.17086 0.43483,-0.19261 0.62891,-0.06445l0.07813,0.06445l2.25,2.25l0.06445,0.07813c0.12816,0.19408 0.10641,0.45804 -0.06445,0.62891l-2.25,2.24998c-0.19527,0.1953 -0.51177,0.1953 -0.70704,0c-0.19526,-0.19525 -0.19526,-0.51175 0,-0.70702l1.39649,-1.39648h-6.79297c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5h6.79297l-1.39649,-1.39648l-0.06445,-0.07813c-0.12816,-0.19408 -0.10641,-0.45804 0.06445,-0.62891z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default EnterIcon;
