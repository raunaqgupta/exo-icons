import * as React from "react";
import type { IconProps } from "./types.js";

export const PinBottomIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function PinBottomIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M1.49976,13.95c-0.24844,-0.0002 -0.4502,-0.2018 -0.4502,-0.4502c0.00011,-0.2484 0.20182,-0.4501 0.4502,-0.4502h12.00004c0.2484,0 0.45,0.2017 0.4502,0.4502c0,0.2485 -0.2017,0.4502 -0.4502,0.4502z"
					fill={color}
				/>
				<path
					d="M7.7478,10.8757c-0.14985,0.0991 -0.34624,0.0992 -0.49609,0l-0.07031,-0.0576l-3.25,-3.24999c-0.17548,-0.17575 -0.17565,-0.46107 0,-0.63671c0.17565,-0.17556 0.46099,-0.17545 0.63672,0l2.48144,2.48144v-7.91308c0.00013,-0.24837 0.20182,-0.45011 0.4502,-0.4502c0.24845,0 0.45007,0.20177 0.45019,0.4502v7.91308l2.48145,-2.48144l0.0703,-0.05762c0.1746,-0.11541 0.4126,-0.09597 0.5664,0.05762c0.1538,0.15379 0.173,0.39173 0.0576,0.5664l-0.0576,0.07031l-3.24998,3.24999z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default PinBottomIcon;
