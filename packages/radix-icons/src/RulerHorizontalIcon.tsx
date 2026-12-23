import * as React from "react";
import type { IconProps } from "./types.js";

export const RulerHorizontalIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function RulerHorizontalIcon(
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
					d="M12.9248,5v1.5c0,0.23472 -0.1901,0.4248 -0.4248,0.4248c-0.2347,0 -0.4248,-0.19008 -0.4248,-0.4248v-1.5zM10.9248,5v1.5c0,0.23472 -0.1901,0.4248 -0.4248,0.4248c-0.2347,0 -0.4248,-0.19008 -0.4248,-0.4248v-1.5zM8.9248,5v2.5c0,0.23472 -0.19008,0.4248 -0.4248,0.4248c-0.23472,0 -0.4248,-0.19008 -0.4248,-0.4248v-2.5zM6.9248,5v1.5c0,0.23472 -0.19008,0.4248 -0.4248,0.4248c-0.23472,0 -0.4248,-0.19008 -0.4248,-0.4248v-1.5zM4.9248,5v1.5c0,0.23472 -0.19008,0.4248 -0.4248,0.4248c-0.23472,0 -0.4248,-0.19008 -0.4248,-0.4248v-1.5zM2.9248,5v2.5c0,0.23472 -0.19008,0.4248 -0.4248,0.4248c-0.23472,0 -0.4248,-0.19008 -0.4248,-0.4248v-2.5z"
					fill={color}
				/>
				<path
					d="M14.6006,4.00977c0.228,0.04652 0.3994,0.24852 0.3994,0.49023v6c0,0.2761 -0.2239,0.5 -0.5,0.5h-14c-0.27614,0 -0.5,-0.2239 -0.5,-0.5v-6l0.00977,-0.10059c0.04653,-0.22796 0.24852,-0.39941 0.49023,-0.39941h14zM1,10h13v-5h-13z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default RulerHorizontalIcon;
