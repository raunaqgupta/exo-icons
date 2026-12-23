import * as React from "react";
import type { IconProps } from "./types.js";

export const ValueIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function ValueIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M7.49915,1.82626c-3.13241,0.00041 -5.67244,2.54044 -5.67286,5.67285c0,3.13279 2.54019,5.67249 5.67286,5.67289c3.13295,0 5.67285,-2.5399 5.67285,-5.67289c-0.0004,-3.13266 -2.5401,-5.67285 -5.67285,-5.67285z"
					fill={color}
					fillRule="evenodd"
				/>
				<path
					d="M7.49915 0.877045C11.1566 0.877045 14.1218 3.84178 14.1222 7.49911C14.1222 11.1568 11.1568 14.1222 7.49915 14.1222C3.84181 14.1218 0.877075 11.1565 0.877075 7.49911C0.877487 3.84203 3.84206 0.877456 7.49915 0.877045ZM7.49915 1.82626C4.36674 1.82667 1.82671 4.3667 1.82629 7.49911C1.82629 10.6319 4.36648 13.1716 7.49915 13.172C10.6321 13.172 13.172 10.6321 13.172 7.49911C13.1716 4.36645 10.6319 1.82626 7.49915 1.82626Z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default ValueIcon;
