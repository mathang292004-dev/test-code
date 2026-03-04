'use client';

import React, { memo } from 'react';

import { ResourceCard, ResourceCardProps } from '../ResourceCard';

export interface InstructorResourcesSectionProps {
  title: {
    title: string;
    highlightText: string;
  };
  description: string;
  cards: ResourceCardProps[];
  className?: string;
}

export const InstructorResourcesSection: React.FC<InstructorResourcesSectionProps> = memo(
  ({ title, description, cards, className = '' }) => {
    return (
      <section className={`py-12 sm:py-16 lg:py-20 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-10">
            <h2 className="font-futura-pt font-medium leading-normal mb-2.5 tracking-[-0.144px]">
              <span className="text-brand">
                {title.title.split(title.highlightText)[0]}
              </span>
              <span className="text-[#DEB058]">{title.highlightText}</span>
            </h2>
            <p className="font-joanna-sans font-medium text-brand leading-[32px] max-w-7xl mx-auto tracking-[0.044px]">
              {description}
            </p>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-[40px] px-0 lg:px-[40px]">
            {cards.map((card) => (
              <ResourceCard key={card.id} {...card} />
            ))}
          </div>
        </div>
      </section>
    );
  }
);

InstructorResourcesSection.displayName = 'InstructorResourcesSection';
