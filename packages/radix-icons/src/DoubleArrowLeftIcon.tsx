import * as React from "react";
import type { IconProps } from "./types.js";

export const DoubleArrowLeftIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function DoubleArrowLeftIcon(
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
					d="M12.2246,3.08224c0.1941,-0.12817 0.458,-0.10641 0.6289,0.06445c0.1708,0.17087 0.1926,0.43483 0.0644,0.62891l-0.0644,0.07812l-3.64651,3.64649l3.64651,3.64649l0.0644,0.0781c0.1282,0.1941 0.1064,0.4581 -0.0644,0.6289c-0.1709,0.1709 -0.4348,0.1926 -0.6289,0.0645l-0.0782,-0.0645l-3.99995,-3.99998c-0.19527,-0.19526 -0.19527,-0.51177 0,-0.70703l3.99995,-4z"
					fill={color}
				/>
				<path
					d="M6.22457,3.08224c0.19408,-0.12817 0.45804,-0.10641 0.62891,0.06445c0.17086,0.17087 0.19261,0.43483 0.06445,0.62891l-0.06445,0.07812l-3.64649,3.64649l3.64649,3.64649l0.06445,0.0781c0.12816,0.1941 0.10641,0.4581 -0.06445,0.6289c-0.17087,0.1709 -0.43483,0.1926 -0.62891,0.0645l-0.07812,-0.0645l-4,-3.99998c-0.19527,-0.19526 -0.19527,-0.51177 0,-0.70703l4,-4z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default DoubleArrowLeftIcon;
