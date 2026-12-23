import * as React from "react";
import type { IconProps } from "./types.js";

export const DownloadIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function DownloadIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M12.5,10.0002c0.2761,0 0.5,0.2238 0.5,0.5v1.5c-0.0001,1.104 -0.894,2 -1.999,2h-7.00491c-1.10597,-0.0002 -1.99599,-0.8972 -1.99609,-2v-1.5c0,-0.2762 0.22386,-0.5 0.5,-0.5c0.27614,0 0.5,0.2238 0.5,0.5v1.5c0.0001,0.5537 0.44557,0.9998 0.99609,1h7.00491c0.5517,0 0.9989,-0.4473 0.999,-1v-1.5c0,-0.2762 0.2239,-0.5 0.5,-0.5z"
					fill={color}
				/>
				<path
					d="M7.5,1.04999c0.24853,0 0.4502,0.20166 0.4502,0.45019v6.91309l2.2314,-2.23145c0.1758,-0.17573 0.461,-0.17573 0.6368,0c0.1756,0.17575 0.1757,0.46101 0,0.63672l-3.00004,3c-0.17572,0.17559 -0.46102,0.17562 -0.63672,0l-3,-3c-0.17569,-0.17569 -0.17561,-0.46097 0,-0.63672c0.17574,-0.17573 0.46098,-0.17573 0.63672,0l2.23144,2.23145v-6.91309c0,-0.24851 0.20169,-0.45017 0.4502,-0.45019z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default DownloadIcon;
