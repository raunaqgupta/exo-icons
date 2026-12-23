import * as React from "react";
import type { IconProps } from "./types.js";

export const PinTopIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function PinTopIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M13.5002,1.05005c0.2485,0.0001 0.4502,0.20173 0.4502,0.45019c-0.0001,0.24838 -0.2018,0.45009 -0.4502,0.4502h-11.99996c-0.24846,0 -0.45009,-0.20176 -0.45019,-0.4502c0,-0.24852 0.20167,-0.45019 0.45019,-0.45019z"
					fill={color}
				/>
				<path
					d="M7.2522,4.12427c0.14985,-0.09912 0.34624,-0.09912 0.49609,0l0.07031,0.05761l3.25,3.25c0.1755,0.17576 0.1757,0.46107 0,0.63672c-0.1757,0.17556 -0.461,0.17545 -0.6367,0l-2.48146,-2.48144v7.91304c-0.00012,0.2484 -0.20182,0.4501 -0.4502,0.4502c-0.24845,0 -0.45007,-0.2017 -0.45019,-0.4502v-7.91304l-2.48145,2.48144l-0.07031,0.05762c-0.17459,0.11541 -0.41257,0.09597 -0.56641,-0.05762c-0.15379,-0.15379 -0.173,-0.39173 -0.05761,-0.5664l0.05761,-0.07032l3.25,-3.25z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default PinTopIcon;
