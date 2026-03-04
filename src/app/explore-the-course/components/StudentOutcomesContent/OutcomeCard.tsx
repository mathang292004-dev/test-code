'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import { type OutcomeCardProps } from '@/app/explore-the-course/utils';
import CheckmarkIcon from '@/assets/icons/CheckmarkIcon.svg';

export const OutcomeCard: React.FC<OutcomeCardProps> = memo(({ track, points }) => {
  return (
    <div className="relative bg-[#e9eef9] rounded-[20px] sm:rounded-[30px] p-4 sm:p-[24px] flex flex-col gap-4 sm:gap-[20px]">
      <h3 className="font-futura-pt font-semibold leading-snug sm:leading-[30px] text-brand">
        Through the {track.charAt(0) + track.slice(1).toLowerCase()} track, students will
        be able to
      </h3>

      <div className="bg-white rounded-[16px] sm:rounded-[24px] overflow-hidden px-4 sm:px-[20px] pt-4 sm:pt-[20px] pb-5 sm:pb-[30px] flex flex-col gap-4 sm:gap-[24px] h-full">
        {points.map((point) => (
          <div key={point} className="flex gap-[14px] items-center">
            <div className="shrink-0">
              <Image src={CheckmarkIcon} alt="" width={24} height={24} />
            </div>
            <p className="font-joanna-sans sm:leading-[38px] md:leading-[32px] lg:leading-[36px] text-brand">
              {point}
            </p>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 rounded-[inherit] pointer-events-none shadow-[inset_0px_-20px_50px_0px_rgba(0,0,0,0.04)]" />
    </div>
  );
});

OutcomeCard.displayName = 'OutcomeCard';
