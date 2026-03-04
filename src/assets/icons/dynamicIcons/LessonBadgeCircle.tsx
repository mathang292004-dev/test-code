import React from 'react';

interface LessonBadgeCircleProps extends React.SVGProps<SVGSVGElement> {
  isActive?: boolean;
}

export const LessonBadgeCircle: React.FC<LessonBadgeCircleProps> = ({
  isActive = false,
  ...props
}) => (
  <svg
    width="60"
    height="60"
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle
      cx="30"
      cy="30"
      r="28"
      stroke={isActive ? '#deb058' : '#313166'}
      strokeWidth="2"
      strokeDasharray="4 4"
      opacity="0.5"
    />
    <circle
      cx="30"
      cy="30"
      r="24"
      fill={isActive ? '#deb058' : '#313166'}
      opacity={isActive ? 1 : 0.8}
    />
  </svg>
);
