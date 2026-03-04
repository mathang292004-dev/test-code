'use client';

import React, { memo } from 'react';

import { grantSectionData } from '@/app/cover/utils';

import { SectionHeader } from '@/components/common/SectionHeader';

export const GrantSection: React.FC = memo(() => (
  <section className="py-6 sm:py-8 md:py-12 px-4 sm:px-6">
    <div className="max-w-7xl mx-auto text-center">
      <SectionHeader
        title={grantSectionData.title}
        description=""
        className="mb-4 sm:mb-6"
      />
      <div className="flex flex-col gap-2.5 mx-auto max-w-6xl">
        {grantSectionData.paragraphs.map((paragraph) => (
          <p
            key={paragraph.id}
            className="font-joanna-sans font-[450] md:leading-[32px] lg:leading-[32px] leading-[1.45] text-brand"
          >
            {paragraph.text}
          </p>
        ))}
      </div>
    </div>
  </section>
));

GrantSection.displayName = 'GrantSection';
