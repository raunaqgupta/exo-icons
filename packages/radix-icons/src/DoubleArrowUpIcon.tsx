import * as React from "react";
import type { IconProps } from "./types.js";

export const DoubleArrowUpIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function DoubleArrowUpIcon(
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
					d="M7.14669,8.14645c0.19526,-0.19527 0.51177,-0.19527 0.70703,0l3.99998,3.99995l0.0645,0.0782c0.1281,0.194 0.1064,0.458 -0.0645,0.6289c-0.1708,0.1708 -0.4348,0.1926 -0.6289,0.0644l-0.0781,-0.0644l-3.64649,-3.64651l-3.64649,3.64651l-0.07812,0.0644c-0.19408,0.1282 -0.45804,0.1064 -0.62891,-0.0644c-0.17086,-0.1709 -0.19262,-0.4348 -0.06445,-0.6289l0.06445,-0.0782z"
					fill={color}
				/>
				<path
					d="M7.14669,2.14645c0.19526,-0.19527 0.51177,-0.19527 0.70703,0l3.99998,4l0.0645,0.07812c0.1281,0.19408 0.1064,0.45804 -0.0645,0.62891c-0.1708,0.17086 -0.4348,0.19261 -0.6289,0.06445l-0.0781,-0.06445l-3.64649,-3.64649l-3.64649,3.64649l-0.07812,0.06445c-0.19408,0.12816 -0.45804,0.10641 -0.62891,-0.06445c-0.17086,-0.17087 -0.19262,-0.43483 -0.06445,-0.62891l0.06445,-0.07812z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default DoubleArrowUpIcon;
