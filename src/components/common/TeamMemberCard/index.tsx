'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import type { TeamMemberProps } from '@/interfaces';

const CardContent = memo(
  ({ name, role, imageSrc }: Pick<TeamMemberProps, 'name' | 'role' | 'imageSrc'>) => (
    <>
      <div className="relative w-full aspect-[300/276] bg-brand/10 overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-[51%] bg-brand rounded-t-[30px]" />
        <div className="relative w-[90%] h-full mx-auto">
          <Image
            src={imageSrc}
            alt={name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5 items-center text-center px-3 pt-3.5">
        <h3 className="font-futura-pt font-bold text-brand text-base sm:text-lg md:text-[18px] leading-normal">
          {name}
        </h3>
        <p className="font-joanna-sans font-medium text-[#6ca08f] text-xs sm:text-sm md:text-base leading-tight">
          {role}
        </p>
      </div>
    </>
  )
);

CardContent.displayName = 'CardContent';

const BASE_CLASS =
  'bg-white border-4 border-white rounded-[20px] shadow-[0px_1px_19px_0px_rgba(49,49,102,0.13)] overflow-hidden pb-3.5 flex flex-col items-center transition-colors duration-300';

export const TeamMemberCard: React.FC<TeamMemberProps> = memo(
  ({ name, role, imageSrc, onClick, className = '' }) => {
    if (onClick) {
      return (
        <div
          role="button"
          tabIndex={0}
          onClick={onClick}
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick();
            }
          }}
          className={`${BASE_CLASS} cursor-pointer hover:border-[#6CA08F] ${className}`}
        >
          <CardContent name={name} role={role} imageSrc={imageSrc} />
        </div>
      );
    }

    return (
      <div className={`${BASE_CLASS} ${className}`}>
        <CardContent name={name} role={role} imageSrc={imageSrc} />
      </div>
    );
  }
);

TeamMemberCard.displayName = 'TeamMemberCard';
