'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import { type StepCardProps } from '@/app/explore-the-course/utils';
import HowItsWorkStep1Img from '@/assets/images/HowItsWorkStep1.webp';
import HowItsWorkStep2Img from '@/assets/images/HowItsWorkStep2.webp';
import HowItsWorkStep3Img from '@/assets/images/HowItsWorkStep3.webp';
import HowItsWorkStuckImg from '@/assets/images/HowItsWorkStuck.webp';

const imageMap: Record<string, typeof HowItsWorkStep1Img> = {
  'step-1': HowItsWorkStep1Img,
  'step-2': HowItsWorkStep2Img,
  'step-3': HowItsWorkStep3Img,
  'step-4': HowItsWorkStuckImg,
};

export const StepCard: React.FC<StepCardProps> = memo(
  ({ step, description, image, isReversed }) => {
    const imageSrc = imageMap[image];

    return (
      <div
        className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-[30px] items-center`}
      >
        <div className="flex-1 order-2 md:order-none">
          <h3 className="font-futura-pt font-[500] text-brand mb-2.5">{step}</h3>
          <div className="font-joanna-sans text-brand">
            {description.split('\n').map((paragraph, i) => (
              <p key={i} className={`leading-[32px]`}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="flex-1 order-1 md:order-none shrink-0 w-full md:w-[416px] md:max-w-[416px]">
          {imageSrc && (
            <div className="relative">
              <div className="absolute inset-x-0 top-0 bg-brand-secondary rounded-[18px] h-[150px] sm:h-[260px] md:h-[200px] lg:h-[250px]" />
              <div className="relative pt-[16px] px-[8px]">
                <Image
                  src={imageSrc}
                  alt={step}
                  className="w-full h-[260px] object-cover object-top rounded-[18px]"
                  sizes="(max-width: 768px) 100vw, 416px"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
);

StepCard.displayName = 'StepCard';
