'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import ArrowIconSvg from '@/assets/icons/ArrowIcon.svg';

import { Button } from '../Button';

import type { BannerProps } from '@/interfaces';

export type { BannerProps };

const arrowIcon = (
  <Image src={ArrowIconSvg} alt="Arrow" width={24} height={14} className="brightness-0" />
);

export const Banner: React.FC<BannerProps> = memo(
  ({ title, description, buttonText, onButtonClick, hideButton, className = '' }) => (
    <div
      className={`
        relative overflow-hidden
        rounded-[40px] px-[30px] py-[27px]
        text-center
        ${className}
      `}
      style={{
        background:
          'linear-gradient(45deg, rgba(29,29,82,1) 0%, rgba(47,47,100,1) 16%, rgba(18,18,71,1) 40%, rgba(53,53,131,1) 87%, rgba(101,101,194,1) 98%)',
      }}
    >
      <div className="relative z-10 flex flex-col gap-[27px] items-center max-w-7xl mx-auto">
        <div className="flex flex-col gap-2 items-center text-center text-white max-w-4xl">
          <h2 className="font-futura-pt font-medium capitalize md:text-[34px] leading-normal">
            {title}
          </h2>
          <p className="font-joanna-sans leading-relaxed md:leading-[30px]">
            {description}
          </p>
        </div>

        {!hideButton && (
          <Button
            variant="primary"
            size="full"
            onClick={onButtonClick}
            rightIcon={arrowIcon}
            className="!bg-[#DEB058] hover:!bg-[#DEB058]/90 !border-[0.5px] !border-[rgba(255,255,255,0.08)] h-[54px] px-6 py-2.5 shadow-[0px_22px_37.2px_0px_rgba(49,49,102,0.19)] hover:scale-105 transition-transform"
          >
            <span className="font-joanna-sans font-medium text-sm sm:text-base md:text-[20px] text-brand">
              {buttonText}
            </span>
          </Button>
        )}
      </div>
    </div>
  )
);

Banner.displayName = 'Banner';
