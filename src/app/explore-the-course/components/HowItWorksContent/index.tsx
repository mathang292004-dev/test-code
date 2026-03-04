'use client';

import React, { memo } from 'react';

import {
  howItWorksTabData,
  type HowItWorksContentProps,
} from '@/app/explore-the-course/utils';

import { StepCard } from './StepCard';

export const HowItWorksContent: React.FC<HowItWorksContentProps> = memo(
  ({ className = '' }) => {
    const { steps } = howItWorksTabData;

    return (
      <div className={`px-4 sm:px-6 ${className}`}>
        <h2 className="font-futura-pt font-semibold text-brand text-center mb-10 sm:mb-14 md:mb-16">
          How it&apos;s Work?
        </h2>

        <div className="flex flex-col gap-12 md:gap-16 lg:gap-20 max-w-7xl mx-auto">
          {steps.map((stepItem, index) => (
            <StepCard
              key={stepItem.id}
              step={stepItem.step}
              description={stepItem.description}
              image={stepItem.image}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    );
  }
);

HowItWorksContent.displayName = 'HowItWorksContent';
