'use client';

import React, { memo } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import Arrow1 from '@/assets/icons/Arrow1.svg';

import type { EnvironmentCardProps } from '@/interfaces';

export type { EnvironmentCardProps };

export const EnvironmentCard: React.FC<EnvironmentCardProps> = memo(
  ({ shadowIcon, title, description, status, linkHref, statusText, className = '' }) => (
    <div
      className={`bg-white rounded-[20px] sm:rounded-[30px] border border-[rgba(152,152,188,0.5)] shadow-[0px_20px_50px_0px_rgba(55,55,110,0),0px_14px_27px_0px_rgba(55,55,110,0.01),0px_16px_23px_0px_rgba(55,55,110,0.04),0px_10px_17px_0px_rgba(55,55,110,0.07),0px_4px_9px_0px_rgba(55,55,110,0.04)] p-4 sm:p-5 md:p-6 flex flex-col gap-[20px] relative overflow-hidden min-h-[200px] sm:min-h-[240px] ${className}`}
    >
      <div
        className="absolute -left-[10px] -top-[10px] w-[112px] h-[112px] rounded-full blur-[35px] pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, #C3C3FF 0%, #D0D0FF 96%)',
          opacity: 0.5,
        }}
      />

      {shadowIcon && (
        <div className="absolute right-3 sm:right-3 md:right-[13px] top-[7px] w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] md:w-[150px] md:h-[150px] opacity-[0.08] pointer-events-none overflow-hidden">
          {shadowIcon}
        </div>
      )}

      <div className="flex flex-col gap-[14px] relative z-10">
        <h3 className="font-futura-pt font-bold text-brand">{title}</h3>
        <p className="font-joanna-sans text-brand md:leading-normal font-medium">
          {description}
        </p>
      </div>

      {status?.toLowerCase() === 'openable' && linkHref ? (
        <Link
          href={linkHref}
          className="mt-auto inline-flex items-center gap-2 font-futura-pt font-medium text-brand-secondary text-sm sm:text-base md:text-[20px] hover:underline self-end p-3"
        >
          {statusText}
          <Image src={Arrow1} alt="Arrow" width={20} height={20} />
        </Link>
      ) : (
        <p className="mt-auto inline-flex items-center gap-2 font-futura-pt text-[#6ca08f] text-sm sm:text-base md:text-[20px] font-medium self-end p-3">
          {statusText}
        </p>
      )}
    </div>
  )
);

EnvironmentCard.displayName = 'EnvironmentCard';
