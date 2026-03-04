'use client';

import React, { memo, useMemo } from 'react';

import { ImageCard } from '@/components/common/ImageCard';
import { SectionHeader } from '@/components/common/SectionHeader';

import type { HabitsSectionProps } from '@/interfaces';

export type { HabitsSectionProps };

export const HabitsSection: React.FC<HabitsSectionProps> = memo(
  ({ title, description, cards, className = '', headerTitle, headerDescription }) => {
    const renderedCards = useMemo(
      () =>
        cards.map((card) => (
          <ImageCard
            key={card.id}
            imageSrc={card.imageSrc}
            imageAlt={card.imageAlt}
            title={card.title}
            description={card.description}
          />
        )),
      [cards]
    );

    return (
      <section className={`py-16 px-4 sm:px-6 ${className}`}>
        {headerDescription && headerTitle && (
          <header className="mx-auto mb-8 flex flex-col items-center gap-2.5 text-center sm:mb-10">
            <h2
              style={{ fontFamily: 'Futura PT', fontWeight: 500 }}
              className="font-medium"
            >
              <span className="text-brand-secondary">{headerTitle.highlightText} </span>
              <span className="text-brand">{headerTitle.title}</span>
            </h2>
            <p className="max-w-7xl font-joanna-sans font-medium leading-7 text-brand sm:leading-8 lg:leading-8">
              {headerDescription}
            </p>
          </header>
        )}
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title={title}
            description={description}
            className="mb-16 lg:leading-[32px]"
          />
          <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 md:gap-10">
            {renderedCards}
          </div>
        </div>
      </section>
    );
  }
);

HabitsSection.displayName = 'HabitsSection';
