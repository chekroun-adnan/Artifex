import React from 'react';

interface ArtifexLogoProps {
  className?: string;
  showWordmark?: boolean;
  light?: boolean;
}

export const ArtifexLogo: React.FC<ArtifexLogoProps> = ({
  className = '',
  showWordmark = true,
  light = true,
}) => {
  const strokeColor = light ? '#E8E4DC' : '#111111';
  const textColor = light ? 'text-[#FAF8F4]' : 'text-[#111111]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="34"
        viewBox="0 0 40 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M5 38V24.5H7.2C5.2 21.8 4.4 18.2 5.4 14.5C6.8 9.2 12.2 5.2 20 2.5C27.8 5.2 33.2 9.2 34.6 14.5C35.6 18.2 34.8 21.8 32.8 24.5H35V38H28.5V28L20 13.5L11.5 28V38H5Z"
          stroke={strokeColor}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 38V25.5H10.2C8.7 23 8.2 19.6 9.1 16.2C10.2 12 14.4 8.8 20 6.5C25.6 8.8 29.8 12 30.9 16.2C31.8 19.6 31.3 23 29.8 25.5H28.5V38"
          stroke="#C66B4E"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 38L20 13.5L28.5 38"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 30.2C16.8 29.2 20.6 27.6 24.8 25"
          stroke={strokeColor}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span className={`font-editorial text-[22px] sm:text-[24px] font-semibold tracking-tight leading-none ${textColor}`}>
          Artifex
        </span>
      )}
    </span>
  );
};
