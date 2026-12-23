import * as React from "react";
import type { IconProps } from "./types.js";

export const LaptopIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function LaptopIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					opacity=".2"
					d="M2.25,4c-0.13807,0 -0.25,0.11193 -0.25,0.25v7.25h11v-7.25c0,-0.13807 -0.1119,-0.25 -0.25,-0.25z"
					fill={color}
					fillRule="evenodd"
				/>
				<path
					d="M12.75 3C13.4404 3 14 3.55964 14 4.25V12H15V12.5C15 12.7761 14.7761 13 14.5 13H0.5C0.223858 13 0 12.7761 0 12.5V12H1V4.25C1 3.55964 1.55964 3 2.25 3H12.75ZM2.25 4C2.11193 4 2 4.11193 2 4.25V11.5H13V4.25C13 4.11193 12.8881 4 12.75 4H2.25Z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default LaptopIcon;
