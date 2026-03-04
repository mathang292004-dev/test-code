'use client';

import React, { memo } from 'react';

import type { StaticImageData } from 'next/image';

import { toolsWeUseData, type ToolsWeUseSectionProps } from '@/app/outcomes-impact/utils';
import ToolCard1Img from '@/assets/images/ToolCard1.webp';
import ToolCard2Img from '@/assets/images/ToolCard2.webp';

import { SectionHeader } from '@/components/common/SectionHeader';

import { ToolCard } from './ToolCard';

const imageMap: Record<string, StaticImageData> = {
  'tool-card-1': ToolCard1Img,
  'tool-card-2': ToolCard2Img,
};

export const ToolsWeUseSection: React.FC<ToolsWeUseSectionProps> = memo(
  ({ className = '' }) => (
    <section className={`py-12 md:py-16 lg:py-20 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          title={toolsWeUseData.title}
          description={toolsWeUseData.description}
          className="mb-8 sm:mb-10 md:mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-[30px]">
          {toolsWeUseData.tools.map((tool) => (
            <ToolCard
              key={tool.id}
              number={tool.number}
              title={tool.title}
              description={tool.description}
              imageSrc={imageMap[tool.image]}
            />
          ))}
        </div>
      </div>
    </section>
  )
);

ToolsWeUseSection.displayName = 'ToolsWeUseSection';
