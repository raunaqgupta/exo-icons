import * as React from "react";
import type { IconProps } from "./types.js";

export const AlignTopIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function AlignTopIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M13.5,0.00001c0.2761,0 0.5,0.22386 0.5,0.5c0,0.27508 -0.22217,0.49827 -0.4968,0.49999l-12.00639,0c-0.27467,-0.00172 -0.4968,-0.22492 -0.4968,-0.49999c0,-0.27614 0.22386,-0.5 0.5,-0.5z"
					fill={color}
				/>
				<path
					d="M13.5032,1c-0.00106,0.00001 -0.00213,0.00001 -0.0032,0.00001h-4.5v10.99999c0,0.5523 -0.44772,1 -1,1h-1c-0.55228,0 -1,-0.4477 -1,-1v-10.99999h-4.5c-0.00107,0 -0.00213,0 -0.0032,-0.00001z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default AlignTopIcon;
