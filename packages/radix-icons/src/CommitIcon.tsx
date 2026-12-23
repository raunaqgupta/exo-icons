import * as React from "react";
import type { IconProps } from "./types.js";

export const CommitIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function CommitIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M10.9,7.00049h3.6l0.1006,0.00976c0.2279,0.04657 0.3994,0.24856 0.3994,0.49024c-0.0002,0.2415 -0.1716,0.44374 -0.3994,0.49023l-0.1006,0.00977h-3.6zM4.1,8.00049h-3.6c-0.27598,0 -0.49974,-0.22408 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5h3.6z"
					fill={color}
				/>
				<path
					d="M7.67578,4.10498c1.62835,0.083 2.95422,1.31138 3.18752,2.89551h0.0367l0,1h-0.0367c-0.2421,1.6402 -1.65592,2.89921 -3.3633,2.89941l-0.1748,-0.0049c-1.62825,-0.0826 -2.95378,-1.31072 -3.1875,-2.89451h-0.0377v-1h0.0377c0.2416,-1.64069 1.65453,-2.90021 3.3623,-2.90039zM7.5,5.05029c-1.35268,0.00021 -2.44901,1.09654 -2.44922,2.44922c0,1.35286 1.09641,2.44999 2.44922,2.4502c1.35276,-0.00027 2.4502,-1.09738 2.4502,-2.4502c-0.00021,-1.35264 -1.09757,-2.44895 -2.4502,-2.44922z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default CommitIcon;
