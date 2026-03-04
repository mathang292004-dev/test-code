'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import TickIcon from '@/assets/icons/TickIcon.svg';

import type { StudyCardData } from '@/app/outcomes-impact/utils';

export interface StudyCardProps extends StudyCardData {
  className?: string;
}

export const StudyCard: React.FC<StudyCardProps> = memo(
  ({
    university,
    badge,
    statValue,
    statLabel,
    paragraphs,
    statisticalNote,
    effectSizesTitle,
    effectSizes,
    chart,
    chartPosition,
    className = '',
  }) => {
    // On small screens: content first (order-1), chart second (order-2)
    // On large screens: order depends on chartPosition
    const chartOrderClass =
      chartPosition === 'left' ? 'order-2 lg:order-1' : 'order-2 lg:order-2';
    const contentOrderClass =
      chartPosition === 'left' ? 'order-1 lg:order-2' : 'order-1 lg:order-1';

    const chartElement = (
      <div className={`w-full lg:w-1/2 ${chartOrderClass} `}>
        <Image
          src={chart}
          alt={`${university} performance chart`}
          className="w-full rounded-3xl"
        />
      </div>
    );

    const contentElement = (
      <div className={`w-full lg:w-1/2 p-5 flex flex-col gap-3.5 ${contentOrderClass}`}>
        {/* Header Section */}
        <div className="flex flex-col gap-2.5">
          {/* University and Badge Row */}
          <div className="flex items-center justify-between">
            <h3 className="font-futura-pt font-medium text-[26px] text-brand">
              {university}
            </h3>
            <span className="shrink-0 flex items-center justify-center bg-teal-muted rounded-full px-3.5 py-1 h-8">
              <span className="font-joanna-sans font-bold text-sm text-brand leading-4">
                {badge}
              </span>
            </span>
          </div>

          {/* Stat Row */}
          <div className="flex items-center gap-2.5">
            <span className="font-futura-pt font-semibold text-[26px] text-brand">
              {statValue}
            </span>
            <span
              className={`font-joanna-sans font-medium text-sm leading-5 ${
                effectSizes ? 'text-muted' : 'text-brand'
              }`}
            >
              {statLabel}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col gap-2.5">
          {/* Paragraphs */}
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="font-joanna-sans font-normal md:leading-[28px] text-brand leading-7"
            >
              {paragraph}
            </p>
          ))}

          {/* Statistical Note */}
          {statisticalNote && (
            <div className="flex items-center bg-teal-muted rounded-[10px] py-4 px-3">
              <span className="font-joanna-sans font-medium text-base text-brand leading-6">
                {statisticalNote}
              </span>
            </div>
          )}

          {/* Effect Sizes */}
          {effectSizesTitle && effectSizes && (
            <div className="flex flex-col gap-2.5">
              <h4 className="font-futura-pt font-medium text-[22px] text-brand tracking-wide">
                {effectSizesTitle}
              </h4>
              <div className="flex flex-col gap-2.5">
                {effectSizes.map((item) => (
                  <div key={item.id} className="flex items-center gap-2.5">
                    {/* <span className="flex items-center justify-center shrink-0 w-3.5 h-3.5 bg-brand-secondary rounded-full ring-[1.4px] ring-[#F0DAB1] p-0.5">
                      <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    </span> */}
                    <div className="flex-shrink-0">
                      <Image src={TickIcon} alt="" width={24} height={24} />
                    </div>
                    <span className="font-joanna-sans font-normal text-lg text-brand leading-7">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );

    return (
      <article className={`flex flex-col lg:flex-row items-center gap-7 ${className}`}>
        {contentElement}
        {chartElement}
      </article>
    );
  }
);

StudyCard.displayName = 'StudyCard';
