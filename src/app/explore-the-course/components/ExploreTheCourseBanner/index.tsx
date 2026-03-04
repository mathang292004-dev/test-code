'use client';

import React, { memo, useCallback } from 'react';

import { exploreTheCourseBannerData } from '@/app/explore-the-course/utils';
import { CALENDLY_BOOKING_URL } from '@/constants';

import { Banner } from '@/components/common/Banner';

export const ExploreTheCourseBanner: React.FC = memo(() => {
  const handleButtonClick = useCallback(() => {
    window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <Banner
          title={exploreTheCourseBannerData.title}
          description={exploreTheCourseBannerData.description}
          buttonText={exploreTheCourseBannerData.buttonText}
          onButtonClick={handleButtonClick}
        />
      </div>
    </section>
  );
});

ExploreTheCourseBanner.displayName = 'ExploreTheCourseBanner';
