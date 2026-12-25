"use client";
import React, { useId } from 'react';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';
type LogoVariant = 'color' | 'white' | 'dark';

interface LogoMarkProps {
  size?: LogoSize;
  variant?: LogoVariant;
  showText?: boolean;
  className?: string;
}

const sizeConfig = {
  sm: { icon: 32, text: 'text-sm', spacing: 'gap-2' },
  md: { icon: 44, text: 'text-lg', spacing: 'gap-2.5' },
  lg: { icon: 58, text: 'text-2xl', spacing: 'gap-3.5' },
  xl: { icon: 96, text: 'text-4xl', spacing: 'gap-5' },
};

const LogoMark: React.FC<LogoMarkProps> = ({
  size = 'md',
  variant = 'color',
  showText = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `carecubs-grad-${uid}`;
  const { icon, text, spacing } = sizeConfig[size];

  const textColor =
    variant === 'white'
      ? 'text-white'
      : variant === 'dark'
      ? 'text-slate-900'
      : 'text-slate-900';

  const subTextColor =
    variant === 'white'
      ? 'text-teal-300'
      : variant === 'dark'
      ? 'text-slate-600'
      : 'text-teal-600';

  const bodyFill =
    variant === 'white'
      ? '#FFFFFF'
      : variant === 'dark'
      ? '#0F172A'
      : `url(#${gradId})`;

  const innerEarFill =
    variant === 'white'
      ? '#99F6E4'
      : variant === 'dark'
      ? '#334155'
      : '#5EEAD4';

  const heartFill =
    variant === 'white'
      ? '#0F172A'
      : '#FFFFFF';

  const crossFill =
    variant === 'white'
      ? '#2DD4BF'
      : '#0D9488';

  return (
    <div className={`inline-flex flex-row items-center justify-center ${spacing} font-sans ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0 transition-transform duration-300 hover:scale-105"
      >
        {variant === 'color' && (
          <defs>
            <linearGradient id={gradId} x1="14" y1="14" x2="86" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
        )}

        {/* Bear cub ears */}
        <circle cx="25" cy="28" r="15" fill={bodyFill} />
        <circle cx="75" cy="28" r="15" fill={bodyFill} />
        <circle cx="25" cy="28" r="7.5" fill={innerEarFill} opacity={variant === 'color' ? '0.6' : '0.9'} />
        <circle cx="75" cy="28" r="7.5" fill={innerEarFill} opacity={variant === 'color' ? '0.6' : '0.9'} />

        {/* Friendly geometric cub head */}
        <path
          d="M50 25C72 25 86 37.5 86 56.5C86 75.5 72 88 50 88C28 88 14 75.5 14 56.5C14 37.5 28 25 50 25Z"
          fill={bodyFill}
        />

        {/* Negative-space heart emblem */}
        <path
          d="M50 75.5C50 75.5 29 62.6 29 49.4C29 42.6 34.2 37.8 40.5 37.8C44.6 37.8 48 40 50 43.1C52 40 55.4 37.8 59.5 37.8C65.8 37.8 71 42.6 71 49.4C71 62.6 50 75.5 50 75.5Z"
          fill={heartFill}
        />

        {/* Rounded medical cross inside heart */}
        <rect x="46.8" y="46.8" width="6.4" height="14" rx="2" fill={crossFill} />
        <rect x="43" y="50.6" width="14" height="6.4" rx="2" fill={crossFill} />
      </svg>

      {showText && (
        <div className={`flex flex-col items-start ${textColor}`}>
          <span className={`${text} font-bold tracking-tight leading-none`}>
            CareCubs
          </span>
          <span className={`text-[0.65em] font-semibold tracking-[0.2em] uppercase mt-1 ${subTextColor}`}>
            Clinic
          </span>
        </div>
      )}
    </div>
  );
};

export default LogoMark;
