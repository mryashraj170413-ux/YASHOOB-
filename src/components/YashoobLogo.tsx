import React from 'react';

interface YashoobLogoProps {
  size?: number;
  className?: string;
}

export const YashoobLogo: React.FC<YashoobLogoProps> = ({ size = 34, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="yashoobMarkGrad" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <radialGradient id="yashoobMarkGlow" cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#060913" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="16" className="fill-slate-900 dark:fill-[#0B1224]" />
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="15.25"
        stroke="url(#yashoobMarkGrad)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <circle cx="32" cy="28" r="24" fill="url(#yashoobMarkGlow)" />
      {/* Lightbulb outer glass arc */}
      <path
        d="M19 37C15.5 33.4 13.5 28.8 13.5 24C13.5 13.8 21.8 6.5 32 6.5C42.2 6.5 50.5 13.8 50.5 24C50.5 28.8 48.5 33.4 45 37"
        stroke="url(#yashoobMarkGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Letter Y arms acting as glowing bulb filament */}
      <path
        d="M22.5 18.5L32 31L41.5 18.5"
        stroke="url(#yashoobMarkGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Letter Y stem descending to bulb base */}
      <path
        d="M32 31V45.5"
        stroke="url(#yashoobMarkGrad)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Knowledge spark focal point */}
      <circle cx="32" cy="18" r="2.8" fill="#E0F2FE" />
      {/* Lightbulb screw collar */}
      <path d="M25.5 50.5H38.5" stroke="#60A5FA" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M27.5 55.5H36.5" stroke="#8B5CF6" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
};
