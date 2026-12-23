import * as React from "react";
import type { IconProps } from "./types.js";

export const RowsIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function RowsIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M14,12.8492v1.3008h-13v-1.3008zM14,4.84921v1.30078h-13v-1.30078z"
					fill={color}
				/>
				<path
					d="M14,8.84921v1.30079h-13v-1.30079zM14,0.84921v1.30078h-13v-1.30078z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default RowsIcon;
