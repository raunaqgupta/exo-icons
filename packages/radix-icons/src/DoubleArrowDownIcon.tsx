import * as React from "react";
import type { IconProps } from "./types.js";

export const DoubleArrowDownIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function DoubleArrowDownIcon(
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
					d="M11.2248,2.08224c0.1941,-0.12817 0.4581,-0.10641 0.6289,0.06445c0.1709,0.17087 0.1926,0.43483 0.0645,0.62891l-0.0645,0.07812l-3.99998,4c-0.19526,0.19527 -0.51177,0.19527 -0.70703,0l-4,-4l-0.06445,-0.07812c-0.12817,-0.19408 -0.10641,-0.45804 0.06445,-0.62891c0.17087,-0.17086 0.43483,-0.19262 0.62891,-0.06445l0.07812,0.06445l3.64649,3.64649l3.64649,-3.64649z"
					fill={color}
				/>
				<path
					d="M11.2248,8.08224c0.1941,-0.12817 0.4581,-0.10641 0.6289,0.06445c0.1709,0.17087 0.1926,0.43483 0.0645,0.62891l-0.0645,0.07812l-3.99998,3.99998c-0.19526,0.1953 -0.51177,0.1953 -0.70703,0l-4,-3.99998l-0.06445,-0.07812c-0.12817,-0.19408 -0.10641,-0.45804 0.06445,-0.62891c0.17087,-0.17086 0.43483,-0.19262 0.62891,-0.06445l0.07812,0.06445l3.64649,3.64651l3.64649,-3.64651z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default DoubleArrowDownIcon;
