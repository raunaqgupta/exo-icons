import * as React from "react";
import type { IconProps } from "./types.js";

export const BorderWidthIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function BorderWidthIcon({ color = "currentColor", ...props }, forwardedRef) {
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
				<path opacity=".5" d="M14,8h-13v-2h13z" fill={color} />
				<path d="M14,12.75h-13v-2.5h13zM14,4h-13v-1h13z" fill={color} />
			</svg>
		);
	},
);

export default BorderWidthIcon;
