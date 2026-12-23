import * as React from "react";
import type { IconProps } from "./types.js";

export const OpenInNewWindowIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function OpenInNewWindowIcon(
		{ color = "currentColor", ...props },
		forwardedRef,
	) {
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
					d="M12,2c0.5523,0 1,0.44772 1,1v9c0,0.5523 -0.4477,1 -1,1h-3.5c-0.27614,0 -0.5,-0.2239 -0.5,-0.5c0,-0.2761 0.22386,-0.5 0.5,-0.5h3.5v-9h-9v3.5c0,0.27614 -0.22386,0.5 -0.5,0.5c-0.27614,0 -0.5,-0.22386 -0.5,-0.5v-3.5c0,-0.55228 0.44772,-1 1,-1z"
					fill={color}
				/>
				<path
					d="M8.5,6c0.03267,0 0.06549,0.00242 0.09766,0.00879c0.05109,0.0101 0.09836,0.0303 0.14257,0.05469c0.04032,0.02221 0.0791,0.04882 0.11329,0.083c0.03385,0.03386 0.05991,0.07243 0.08203,0.11231c0.02453,0.0442 0.04445,0.09145 0.05468,0.14258c0.00652,0.03252 0.00977,0.06558 0.00977,0.09863v3c0,0.27614 -0.22386,0.5 -0.5,0.5c-0.27614,0 -0.5,-0.22386 -0.5,-0.5v-1.79297l-5.14648,5.14647c-0.19527,0.1953 -0.51177,0.1953 -0.70704,0c-0.19526,-0.1952 -0.19526,-0.5118 0,-0.707l5.14649,-5.1465h-1.79297c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default OpenInNewWindowIcon;
