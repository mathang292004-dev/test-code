'use client';

import React, { memo } from 'react';

import {
  pedagogyTabData,
  type PedagogyContentProps,
} from '@/app/explore-the-course/utils';
import FairInterpretationImg from '@/assets/images/FairInterpretation.webp';
import GoodArgumentsImg from '@/assets/images/GoodArguments.webp';
import MasteryLearningImg from '@/assets/images/MasteryLearning.webp';
import ValidArgumentsImg from '@/assets/images/ValidArguments.webp';

import { ImageCard } from '@/components/common/ImageCard';

const imageMap: Record<string, typeof GoodArgumentsImg> = {
  'argument-mapping': GoodArgumentsImg,
  'systematic-empathy': FairInterpretationImg,
  'mastery-learning': MasteryLearningImg,
  'valid-arguments': ValidArgumentsImg,
};

export const PedagogyContent: React.FC<PedagogyContentProps> = memo(
  ({ className = '' }) => {
    const { title, items } = pedagogyTabData;

    return (
      <div className={`px-4 sm:px-6 ${className}`}>
        <h2 className="font-futura-pt font-semibold text-brand text-center mb-8 sm:mb-12 md:mb-16">
          {title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {items.map((item) => (
            <ImageCard
              key={item.id}
              imageSrc={imageMap[item.image]}
              imageAlt={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    );
  }
);

PedagogyContent.displayName = 'PedagogyContent';
