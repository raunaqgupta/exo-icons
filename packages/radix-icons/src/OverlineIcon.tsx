import * as React from "react";
import type { IconProps } from "./types.js";

export const OverlineIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function OverlineIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M11.5814,1.10878c0.1818,0.03766 0.3193,0.19863 0.3193,0.3916c-0.0002,0.19285 -0.1376,0.35403 -0.3193,0.3916l-0.0811,0.00879h-7.99999c-0.22079,0 -0.40018,-0.17965 -0.4004,-0.40039c0,-0.22091 0.17948,-0.40039 0.4004,-0.40039h7.99999z"
					fill={color}
				/>
				<path
					d="M10.5003,3.75038c0.276,0.00016 0.5,0.22396 0.5,0.5v5.29981c-0.0002,1.93271 -1.56726,3.49981 -3.49999,3.50001c-1.93287,0 -3.4998,-1.5672 -3.5,-3.50001v-5.29981c0,-0.27614 0.22385,-0.5 0.5,-0.5c0.276,0.00016 0.5,0.22396 0.5,0.5v5.29981c0.0002,1.38051 1.11941,2.50001 2.5,2.50001c1.38044,-0.0002 2.49979,-1.1196 2.49999,-2.50001v-5.29981c0,-0.27614 0.2239,-0.5 0.5,-0.5z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default OverlineIcon;
