import * as React from "react";
import type { IconProps } from "./types.js";

export const OpacityIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function OpacityIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M7.5,2.87598c-2.47227,2.39781 -3.5,4.23636 -3.5,6.12402c0,1.933 1.567,3.5 3.5,3.5c1.933,0 3.5,-1.567 3.5,-3.5c0,-1.88766 -1.02773,-3.72621 -3.5,-6.12402z"
					fill={color}
					fillRule="evenodd"
				/>
				<path
					d="M7.5 1.5C10.5 4.25 12 6.5 12 9C12 11.4853 9.98528 13.5 7.5 13.5C5.01472 13.5 3 11.4853 3 9C3 6.5 4.5 4.25 7.5 1.5ZM7.5 2.87598C5.02773 5.27379 4 7.11234 4 9C4 10.933 5.567 12.5 7.5 12.5C9.433 12.5 11 10.933 11 9C11 7.11234 9.97227 5.27379 7.5 2.87598Z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default OpacityIcon;
