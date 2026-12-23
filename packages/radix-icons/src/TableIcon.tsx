import * as React from "react";
import type { IconProps } from "./types.js";

export const TableIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function TableIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M2,12.5c0,0.2761 0.22386,0.5 0.5,0.5h-0.5zM7,13v-3h-5v-1h5v-3h-5v-1h5v-3h1v3h5v1h-5v3h5v1h-5v3zM12.5,13c0.2761,0 0.5,-0.2239 0.5,-0.5v0.5zM2.5,2c-0.27614,0 -0.5,0.22386 -0.5,0.5v-0.5zM13,2.5c0,-0.27614 -0.2239,-0.5 -0.5,-0.5h0.5z"
					fill={color}
				/>
				<path
					d="M12.6533,1.00781c0.7564,0.0768 1.3467,0.71553 1.3467,1.49219v10l-0.0078,0.1533c-0.0717,0.706 -0.6329,1.2672 -1.3389,1.3389l-0.1533,0.0078h-10l-0.15332,-0.0078c-0.70599,-0.0717 -1.26719,-0.6329 -1.33887,-1.3389l-0.00781,-0.1533v-10c0,-0.77666 0.59028,-1.41539 1.34668,-1.49219l0.15332,-0.00781h10zM13,13v-11h-11v11z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default TableIcon;
