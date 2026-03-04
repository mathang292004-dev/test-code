'use client';

import {
  supportDemoBannerData,
  supportHeroData,
  supportVideoSectionData,
} from '@/app/support/utils';
import { CALENDLY_BOOKING_URL } from '@/constants';

import { Banner } from '@/components/common/Banner';
import { HeroSection } from '@/components/common/HeroSection';
import { SectionHeader } from '@/components/common/SectionHeader';
import { VideoPlayer } from '@/components/common/VideoPlayer';

import { DonationSection } from './components/DonationSection';

const SupportPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col gap-20 pb-20">
        {/* Section 1: Hero — existing HeroSection component */}
        <HeroSection
          title={supportHeroData.title}
          highlightText={supportHeroData.highlightText}
          subtitle={supportHeroData.subtitle}
          hideButton
          className="bg-white py-[40px]"
        />

        {/* Section 2: Video — SectionHeader + VideoPlayer (no extra decorative effects) */}
        <section className="flex flex-col gap-10 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-24">
          <SectionHeader
            title={supportVideoSectionData.title}
            description={supportVideoSectionData.description}
          />
          <VideoPlayer
            subtitle="From Discord to Discourse"
            VIMEO_VIDEO_ID={supportVideoSectionData.videoId}
          />
        </section>

        {/* Section 3: Donation form — new component inside this page */}
        <DonationSection />

        {/* CTA Banner — existing Banner component */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6">
          <Banner
            title={supportDemoBannerData.title}
            description={supportDemoBannerData.description}
            buttonText={supportDemoBannerData.buttonText}
            onButtonClick={() => {
              window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
