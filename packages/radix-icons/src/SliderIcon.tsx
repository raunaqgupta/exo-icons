import * as React from "react";
import type { IconProps } from "./types.js";

export const SliderIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function SliderIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M11.25,7.0004h3.25l0.1006,0.00976c0.2279,0.04656 0.3994,0.24855 0.3994,0.49024c-0.0002,0.24153 -0.1716,0.44373 -0.3994,0.49023l-0.1006,0.00977h-3.25zM5.75,8.0004h-5.25c-0.27601,0 -0.49979,-0.22404 -0.5,-0.5c0,-0.27615 0.22386,-0.5 0.5,-0.5h5.25z"
					fill={color}
				/>
				<path
					d="M8.78027,4.76407c1.22083,0.12379 2.20513,1.04609 2.42383,2.23633h0.0459v1h-0.0469c-0.2353,1.2798 -1.35527,2.2498 -2.7031,2.25l-0.28125,-0.0147c-1.22046,-0.1239 -2.20408,-1.04546 -2.42285,-2.2353h-0.0459l0,-1h0.04688c0.23534,-1.28013 1.3551,-2.25081 2.70312,-2.25098zM8.5,5.69962c-0.99422,0.00019 -1.80078,0.80651 -1.80078,1.80078c0.00026,0.99404 0.80672,1.79961 1.80078,1.7998c0.994,-0.00026 1.7995,-0.8058 1.7998,-1.7998c0,-0.99423 -0.80564,-1.80052 -1.7998,-1.80078z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default SliderIcon;
