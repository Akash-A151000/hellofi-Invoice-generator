import React, { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  secondaryfill?: string;
  strokewidth?: number;
  title?: string;
};

function FolderFeather({
  fill = "currentColor",
  secondaryfill,
  ...props
}: IconProps) {
  secondaryfill = secondaryfill || fill;

  return (
    <svg
      height="18"
      width="18"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g>
        {/* Shadow Layer 3 - Deepest shadow */}
        <path
          d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7Z"
          fill="rgba(0, 0, 0, 0.2)"
          fillRule="evenodd"
          clipRule="evenodd"
          transform="translate(3, 3)"
        />

        {/* Shadow Layer 2 - Medium shadow */}
        <path
          d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7Z"
          fill="rgba(0, 0, 0, 0.1)"
          fillRule="evenodd"
          clipRule="evenodd"
          transform="translate(1.5, 1.5)"
        />

        {/* Main Icon - Top layer */}
        <path
          d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7Z"
          fill={fill}
          fillRule="evenodd"
          clipRule="evenodd"
        />
      </g>
    </svg>
  );
}

export default FolderFeather;
