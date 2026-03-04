import React from 'react';

export const LikeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10 17.5C10 17.5 2.5 13.75 2.5 7.91667C2.5 6.8225 2.93898 5.77331 3.71852 5.00127C4.49806 4.22922 5.55719 3.79167 6.66146 3.79167C8.15625 3.79167 9.38021 4.58333 10 5.72917C10.6198 4.58333 11.8438 3.79167 13.3385 3.79167C14.4428 3.79167 15.5019 4.22922 16.2815 5.00127C17.061 5.77331 17.5 6.8225 17.5 7.91667C17.5 13.75 10 17.5 10 17.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
