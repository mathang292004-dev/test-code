'use client';

import React, { memo } from 'react';

import Image, { type StaticImageData } from 'next/image';

import ToolCardBg from '@/assets/icons/ToolCardBg.svg';

interface ToolCardProps {
  number: string;
  title: string;
  description: string;
  imageSrc: StaticImageData;
  className?: string;
}

export const ToolCard: React.FC<ToolCardProps> = memo(
  ({ number, title, description, imageSrc, className = '' }) => (
    <div className={`relative ${className}`}>
      <div className="relative flex min-h-[200px] sm:min-h-[260px] md:min-h-[330px] mx-5">
        <div className="absolute inset-0 z-0">
          <Image src={ToolCardBg} alt="" fill className="object-fill rotate-180" />
        </div>

        <div className="flex flex-col justify-center p-4 sm:p-5 md:p-6 w-[50%] sm:w-[48%] z-10">
          <p className="font-futura-pt font-semibold text-[40px] sm:text-[56px] md:text-[80px] leading-[1.1] tracking-[0.04em] text-brand-secondary/20 [-webkit-text-stroke:2px_#DEB058] sm:[-webkit-text-stroke:3px_#DEB058] md:[-webkit-text-stroke:4px_#DEB058] [text-shadow:-6px_-6px_4px_rgba(222,176,88,0.4)] sm:[text-shadow:-9px_-9px_6px_rgba(222,176,88,0.4)] md:[text-shadow:-13px_-13px_8px_rgba(222,176,88,0.4)]">
            {number}
          </p>
          <h3 className="font-futura-pt font-semibold text-brand md:leading-[32px] leading-tight mt-1 sm:mt-2">
            {title}
          </h3>
          <p className="font-joanna-sans text-brand text-xs sm:text-sm md:text-lg lg:text-xl leading-[1.5] mt-1 sm:mt-2.5">
            {description}
          </p>
        </div>

        <div className="relative w-[50%] sm:w-[52%] z-10 py-2 sm:py-3">
          <div className="relative w-full h-full">
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-contain rounded-[12px] sm:rounded-[16px]"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
        </div>
      </div>
    </div>
  )
);

ToolCard.displayName = 'ToolCard';
