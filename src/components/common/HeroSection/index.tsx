'use client';

import React, { memo, useCallback, useMemo } from 'react';

import Image from 'next/image';

import ArrowIconSvg from '@/assets/icons/ArrowIcon.svg';

import { Button } from '../Button';
import { InfoCard } from '../InfoCard';

import type { HeroSectionProps, HeroCardItem } from '@/interfaces';

export type { HeroSectionProps, HeroCardItem };

const arrowIcon = <Image src={ArrowIconSvg} alt="Arrow" width={24} height={14} />;

export const HeroSection: React.FC<HeroSectionProps> = memo(
  ({
    title,
    highlightText,
    subtitle,
    cards,
    description,
    buttonText,
    onButtonClick,
    hideButton = false,
    className = '',
  }) => {
    const handleButtonClick = useCallback(() => {
      onButtonClick?.();
    }, [onButtonClick]);

    const renderedCards = useMemo(
      () =>
        cards?.map((card) => (
          <InfoCard key={card.id} icon={card.icon} text={card.text} className="flex-1" />
        )),
      [cards]
    );

    const renderedTitle = useMemo(() => {
      if (!highlightText || !title.includes(highlightText)) {
        return <span className="text-brand">{title}</span>;
      }
      const idx = title.indexOf(highlightText);
      const before = title.slice(0, idx);
      const after = title.slice(idx + highlightText.length);
      return (
        <>
          {before && <span className="text-brand">{before}</span>}
          <span className="text-brand-secondary">{highlightText}</span>
          {after && <span className="text-brand">{after}</span>}
        </>
      );
    }, [title, highlightText]);

    const hasCards = cards && cards?.length > 0;

    return (
      <section
        className={`text-center py-12 mt-16 sm:py-16 lg:py-20 px-4 sm:px-6 ${className}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-futura-pt font-semibold leading-tight sm:leading-tight lg:leading-[74px] tracking-[0.124px] mb-4 sm:mb-6">
              {renderedTitle}
            </h1>

            {subtitle && (
              <p className="font-joanna-sans mx-3 font-medium text-brand text-base sm:text-[18px] md:text-[20px] lg:text-[26px] mb-6 sm:mb-8 leading-[38px]">
                {subtitle}
              </p>
            )}
          </div>
          <div className="mx-auto max-w-5xl">
            {hasCards && (
              <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 mb-8 px-[4%]">
                {renderedCards}
              </div>
            )}

            {description && (
              <p className="font-joanna-sans font-medium text-brand mx-auto mb-6 sm:mb-8 text-xs sm:text-sm md:text-base lg:text-lg px-2 sm:px-5">
                {description}
              </p>
            )}
          </div>
          {buttonText && !hideButton && (
            <Button
              variant="primary"
              size="full"
              onClick={handleButtonClick}
              rightIcon={arrowIcon}
              className="px-5 py-2 font-joanna-nova [box-shadow:0px_30px_25px_0px_rgba(49,49,102,0),0px_20px_23px_0px_rgba(49,49,102,0.02),0px_20px_19px_0px_rgba(49,49,102,0.08),0px_14px_14px_0px_rgba(49,49,102,0.13),0px_4px_8px_0px_rgba(49,49,102,0.15),inset_0px_-8px_22px_0px_rgba(0,0,0,0.34)]"
            >
              {buttonText}
            </Button>
          )}
        </div>
      </section>
    );
  }
);

HeroSection.displayName = 'HeroSection';
