'use client';

import { useCallback } from 'react';

import { FILTER_TABS, UPDATES_HERO_DATA, UPDATES_CTA_DATA } from '@/app/updates/utils';
import { CALENDLY_BOOKING_URL } from '@/constants';

import { Banner } from '@/components/common/Banner';
import { HeroSection } from '@/components/common/HeroSection';

import { UpdatesSection } from './components/UpdatesSection';

const UpdatesPage = () => {
  const handleCTAClick = useCallback(() => {
    window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection
        title={UPDATES_HERO_DATA.title}
        highlightText={UPDATES_HERO_DATA.highlightText}
        subtitle={UPDATES_HERO_DATA.subtitle}
      />

      {/* Updates Section - Handles filtering, search, and pagination */}
      <UpdatesSection tabs={FILTER_TABS} />

      {/* CTA Banner */}
      <section className="px-4 sm:px-6 lg:px-14 pb-12 sm:pb-16 lg:pb-20">
        <Banner
          title={UPDATES_CTA_DATA.title}
          description={UPDATES_CTA_DATA.description}
          buttonText={UPDATES_CTA_DATA.buttonText}
          onButtonClick={handleCTAClick}
        />
      </section>
    </div>
  );
};

export default UpdatesPage;
