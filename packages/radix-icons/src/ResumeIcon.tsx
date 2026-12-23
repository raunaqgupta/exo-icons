import * as React from "react";
import type { IconProps } from "./types.js";

export const ResumeIcon = React.forwardRef<SVGSVGElement, IconProps>(
	function ResumeIcon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M2.49976,2.19995c0.30369,0 0.5497,0.24614 0.5498,0.54981v9.50004c0,0.3037 -0.24605,0.5498 -0.5498,0.5498c-0.30367,-0.0001 -0.54981,-0.2462 -0.54981,-0.5498v-9.50004c0.00011,-0.30361 0.2462,-0.5497 0.54981,-0.54981z"
					fill={color}
				/>
				<path
					d="M5.24194,2.32202c0.14997,-0.09039 0.33631,-0.09627 0.49121,-0.01465l9.00005,4.75c0.1639,0.08653 0.2665,0.25703 0.2666,0.44239c0,0.18543 -0.1027,0.35583 -0.2666,0.44238l-9.00005,4.74996c-0.15493,0.0817 -0.34119,0.0758 -0.49121,-0.0146c-0.14994,-0.0905 -0.24218,-0.2526 -0.24218,-0.4277v-9.50004c0.00006,-0.17515 0.0922,-0.33728 0.24218,-0.42774zM5.99976,11.4197l7.42774,-3.91994l-7.42774,-3.9209z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default ResumeIcon;
