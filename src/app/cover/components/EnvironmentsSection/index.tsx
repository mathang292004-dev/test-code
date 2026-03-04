'use client';

import React, { memo, useMemo } from 'react';

import Image from 'next/image';

import { environmentsSectionData } from '@/app/cover/utils';

import { SectionHeader } from '@/components/common/SectionHeader';

import { EnvironmentCard } from '../EnvironmentCard';

export const EnvironmentsSection: React.FC = memo(() => {
  const cardsWithIcons = useMemo(
    () =>
      environmentsSectionData.cards.map((card) => ({
        ...card,
        shadowIcon: card.shadowIconSrc ? (
          <Image
            src={card.shadowIconSrc}
            alt=""
            width={150}
            height={150}
            className="w-full h-full"
          />
        ) : undefined,
      })),
    []
  );

  return (
    <section className="py-6 sm:py-8 md:py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title={environmentsSectionData.title}
          description={environmentsSectionData.description}
          className="mb-8 sm:mb-12 md:mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-10 max-w-6xl mx-auto">
          {cardsWithIcons.map((card) => (
            <EnvironmentCard
              key={card.id}
              shadowIcon={card.shadowIcon}
              title={card.title}
              description={card.description}
              linkHref={card.linkHref}
              statusText={card.statusText}
              status={card.status}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

EnvironmentsSection.displayName = 'EnvironmentsSection';
