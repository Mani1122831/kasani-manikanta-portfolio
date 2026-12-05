import React from "react";

interface MonogramMarkProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

export function MonogramMark({
  className = "",
  size = 36,
  animated = false,
}: MonogramMarkProps) {
  const strokeClass = animated ? "monogram-stroke" : "";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="10"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      {/* Corner aperture registration ticks */}
      <path
        d="M10 15V10H15M49 10H54V15M10 49V54H15M49 54H54V49"
        stroke="#C8A97E"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Architectural M + K geometric ligature */}
      <path
        className={strokeClass}
        d="M15 44V20L24 34L33 20V44"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className={strokeClass}
        d="M39 20V44M49 20L39 32L50 44"
        stroke="#C8A97E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
