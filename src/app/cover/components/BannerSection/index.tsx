'use client';

import React, { memo, useCallback } from 'react';

import { ctaBannerData } from '@/app/cover/utils';
import { CALENDLY_BOOKING_URL } from '@/constants';

import { Banner } from '@/components/common/Banner';

export const CTABannerSection: React.FC = memo(() => {
  const handleButtonClick = useCallback(() => {
    window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <Banner
          title={ctaBannerData.title}
          description={ctaBannerData.description}
          buttonText={ctaBannerData.buttonText}
          onButtonClick={handleButtonClick}
        />
      </div>
    </section>
  );
});

CTABannerSection.displayName = 'CTABannerSection';
