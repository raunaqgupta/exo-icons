import * as React from "react";
import type { IconProps } from "./types.js";

export const PinRightIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function PinRightIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M12.95,13.5002c-0.0002,0.2485 -0.2018,0.4502 -0.4502,0.4502c-0.2484,-0.0001 -0.4501,-0.2018 -0.4502,-0.4502v-11.99996c0,-0.24846 0.2017,-0.45009 0.4502,-0.45019c0.2485,0 0.4502,0.20167 0.4502,0.45019z"
					fill={color}
				/>
				<path
					d="M9.87573,7.2522c0.09912,0.14985 0.09912,0.34624 0,0.49609l-0.05762,0.07031l-3.25,3.25c-0.17575,0.1755 -0.46106,0.1757 -0.63671,0c-0.17556,-0.1757 -0.17545,-0.461 0,-0.6367l2.48144,-2.48146h-7.91308c-0.24837,-0.00013 -0.4501,-0.20182 -0.4502,-0.4502c0,-0.24845 0.20177,-0.45007 0.4502,-0.45019h7.91308l-2.48144,-2.48145l-0.05762,-0.07031c-0.11541,-0.17459 -0.09597,-0.41257 0.05762,-0.56641c0.15379,-0.15379 0.39173,-0.173 0.5664,-0.05761l0.07032,0.05761l3.24999,3.25z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default PinRightIcon;
