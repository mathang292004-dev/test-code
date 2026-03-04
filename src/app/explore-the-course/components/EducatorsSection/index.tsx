'use client';

import React, { memo } from 'react';

import { educatorsSectionData } from '@/app/explore-the-course/utils';

import { SectionHeader } from '@/components/common/SectionHeader';

import { VideoPlayer } from '../../../../components/common/VideoPlayer';

export const EducatorsSection: React.FC = memo(() => {
  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title={educatorsSectionData.title}
          description={educatorsSectionData.description}
          className="mb-8 sm:mb-10"
        />

        <VideoPlayer subtitle={educatorsSectionData.videoSubtitle} />
      </div>
    </section>
  );
});

EducatorsSection.displayName = 'EducatorsSection';
