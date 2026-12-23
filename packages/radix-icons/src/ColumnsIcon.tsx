import * as React from "react";
import type { IconProps } from "./types.js";

export const ColumnsIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function ColumnsIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M6.15079,14h-1.30078v-13h1.30078zM14.1508,14h-1.3008v-13h1.3008z"
					fill={color}
				/>
				<path
					d="M2.15079,14h-1.30078v-13h1.30078zM10.1508,14h-1.30079v-13h1.30079z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default ColumnsIcon;
