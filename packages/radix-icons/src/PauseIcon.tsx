import * as React from "react";
import type { IconProps } from "./types.js";

export const PauseIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function PauseIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M9.49982,2.19999c0.30369,0 0.54968,0.24614 0.54978,0.5498v9.50001c0,0.3038 -0.24603,0.5498 -0.54978,0.5498c-0.30367,-0.0001 -0.54981,-0.2461 -0.54981,-0.5498v-9.50001c0.00011,-0.3036 0.24621,-0.5497 0.54981,-0.5498z"
					fill={color}
				/>
				<path
					d="M5.49982,2.19999c0.30369,0 0.5497,0.24614 0.5498,0.5498v9.50001c0,0.3038 -0.24605,0.5498 -0.5498,0.5498c-0.30367,-0.0001 -0.54981,-0.2461 -0.54981,-0.5498v-9.50001c0.00011,-0.3036 0.24621,-0.5497 0.54981,-0.5498z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default PauseIcon;
