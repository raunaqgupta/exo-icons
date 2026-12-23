import * as React from "react";
import type { IconProps } from "./types.js";

export const Half1Icon = React.forwardRef<SVGSVGElement, IconProps>(
	function Half1Icon({ color = "currentColor", ...props }, forwardedRef) {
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
					d="M7.00012,1.84857c-2.89871,0.25308 -5.17344,2.68614 -5.17383,5.65039c0,2.96454 2.27494,5.39624 5.17383,5.64944zM8.00012,13.1484c2.89848,-0.2535 5.17188,-2.6852 5.17188,-5.64944c-0.0004,-2.96397 -2.2736,-5.39693 -5.17188,-5.65039z"
					fill={color}
					fillRule="evenodd"
				/>
				<path
					d="M7.49915 0.876892C11.1566 0.876892 14.1218 3.84163 14.1222 7.49896C14.1222 11.1566 11.1568 14.122 7.49915 14.122C3.84181 14.1216 0.877075 11.1564 0.877075 7.49896C0.877487 3.84188 3.84206 0.877303 7.49915 0.876892ZM7.00012 1.84857C4.10141 2.10165 1.82668 4.53471 1.82629 7.49896C1.82629 10.4635 4.10123 12.8952 7.00012 13.1484V1.84857ZM8.00012 13.1484C10.8986 12.8949 13.172 10.4632 13.172 7.49896C13.1716 4.53499 10.8984 2.10203 8.00012 1.84857V13.1484Z"
					fill={color}
				/>
			</svg>
		);
	},
);

export default Half1Icon;
