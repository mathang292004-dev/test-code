import React from 'react';

export const VerticalArrowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="17"
    height="105"
    viewBox="0 0 17 105"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8.5 0V95M8.5 95L1 87.5M8.5 95L16 87.5"
      stroke="#DEB058"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="8 8"
    />
  </svg>
);
