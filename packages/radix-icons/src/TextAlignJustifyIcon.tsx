import * as React from "react";
import type { IconProps } from "./types.js";

export const TextAlignJustifyIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function TextAlignJustifyIcon(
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
					d="M12.6006,7.00977c0.228,0.04652 0.3994,0.24852 0.3994,0.49023c0,0.24171 -0.1714,0.44371 -0.3994,0.49023l-0.1006,0.00977h-10c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5h10z"
					fill={color}
				/>
				<path
					d="M12.6006,10.0098c0.228,0.0465 0.3994,0.2485 0.3994,0.4902c0,0.2417 -0.1714,0.4437 -0.3994,0.4902l-0.1006,0.0098h-10c-0.27614,0 -0.5,-0.2239 -0.5,-0.5c0,-0.2761 0.22386,-0.5 0.5,-0.5h10zM12.6006,4.00977c0.228,0.04652 0.3994,0.24852 0.3994,0.49023c0,0.24171 -0.1714,0.44371 -0.3994,0.49023l-0.1006,0.00977h-10c-0.27614,0 -0.5,-0.22386 -0.5,-0.5c0,-0.27614 0.22386,-0.5 0.5,-0.5h10z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default TextAlignJustifyIcon;
