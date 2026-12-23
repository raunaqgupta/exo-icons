import * as React from "react";
import type { IconProps } from "./types.js";

export const DoubleArrowRightIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function DoubleArrowRightIcon(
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
					d="M2.14669,3.14669c0.17087,-0.17086 0.43483,-0.19262 0.62891,-0.06445l0.07812,0.06445l4,4c0.19527,0.19526 0.19527,0.51177 0,0.70703l-4,3.99998l-0.07812,0.0645c-0.19408,0.1281 -0.45804,0.1064 -0.62891,-0.0645c-0.17086,-0.1708 -0.19262,-0.4348 -0.06445,-0.6289l0.06445,-0.0781l3.64649,-3.64649l-3.64649,-3.64649l-0.06445,-0.07812c-0.12817,-0.19408 -0.10641,-0.45804 0.06445,-0.62891z"
					fill={color}
				/>
				<path
					d="M8.14669,3.14669c0.17087,-0.17086 0.43483,-0.19262 0.62891,-0.06445l0.07812,0.06445l3.99998,4c0.1953,0.19526 0.1953,0.51177 0,0.70703l-3.99998,3.99998l-0.07812,0.0645c-0.19408,0.1281 -0.45804,0.1064 -0.62891,-0.0645c-0.17086,-0.1708 -0.19262,-0.4348 -0.06445,-0.6289l0.06445,-0.0781l3.64651,-3.64649l-3.64651,-3.64649l-0.06445,-0.07812c-0.12817,-0.19408 -0.10641,-0.45804 0.06445,-0.62891z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default DoubleArrowRightIcon;
