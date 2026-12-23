import * as React from "react";
import type { IconProps } from "./types.js";

export const PinLeftIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function PinLeftIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M2.05005,1.49976c0.00011,-0.24844 0.20173,-0.4502 0.4502,-0.4502c0.24837,0.00011 0.45009,0.20182 0.45019,0.4502v12.00004c0,0.2484 -0.20176,0.45 -0.4502,0.4502c-0.24852,0 -0.45019,-0.2017 -0.45019,-0.4502z"
					fill={color}
				/>
				<path
					d="M5.12427,7.7478c-0.09912,-0.14985 -0.09912,-0.34624 0,-0.49609l0.05762,-0.07031l3.25,-3.25c0.17575,-0.17548 0.46107,-0.17565 0.63671,0c0.17556,0.17565 0.17545,0.46099 0,0.63672l-2.48144,2.48144h7.91304c0.2484,0.00013 0.4501,0.20182 0.4502,0.4502c0,0.24845 -0.2017,0.45007 -0.4502,0.45019h-7.91304l2.48144,2.48145l0.05762,0.0703c0.11541,0.1746 0.09597,0.4126 -0.05762,0.5664c-0.15379,0.1538 -0.39173,0.173 -0.5664,0.0576l-0.07031,-0.0576l-3.25,-3.24998z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default PinLeftIcon;
