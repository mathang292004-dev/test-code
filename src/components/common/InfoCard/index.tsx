'use client';

import React, { memo } from 'react';

import type { InfoCardProps } from '@/interfaces';

export type { InfoCardProps };

export const InfoCard: React.FC<InfoCardProps> = memo(
  ({ icon, text, className = '' }) => {
    return (
      <div
        className={`flex items-center gap-3 px-4 py-3 bg-white rounded-2xl shadow-[0_0_10px_rgba(0,0,0,0.3)] ${className}`}
      >
        <span className="flex items-center justify-center w-10 h-10 bg-[#6C9CE41A] rounded-full shadow-md text-brand flex-shrink-0">
          {icon}
        </span>
        <div className="flex-1 font-joanna-sans font-medium text-brand text-left text-xs sm:text-sm md:text-base">
          {text}
        </div>
      </div>
    );
  }
);

InfoCard.displayName = 'InfoCard';
