'use client';

import React, { memo, useCallback } from 'react';

import { exploreTheCourseHeroData } from '@/app/explore-the-course/utils';
import { CALENDLY_BOOKING_URL } from '@/constants';

import { HeroSection } from '@/components/common/HeroSection';

export const ExploreTheCourseHero: React.FC = memo(() => {
  const handleButtonClick = useCallback(() => {
    window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <HeroSection
      title={exploreTheCourseHeroData.title}
      // highlightText={exploreTheCourseHeroData.highlightText}
      subtitle={exploreTheCourseHeroData.subtitle}
      description={exploreTheCourseHeroData.description}
      buttonText={exploreTheCourseHeroData.buttonText}
      onButtonClick={handleButtonClick}
    />
  );
});

ExploreTheCourseHero.displayName = 'ExploreTheCourseHero';
