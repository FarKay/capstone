import React from "react";

type IconProps = {
  className?: string;
};

export default function ArrowIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 5 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M3.8279 0.353546L0.76123 3.42021L3.8279 5.72021"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
