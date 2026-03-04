'use client';

import {
  whatToDoNextHeroData,
  getStartedSectionData,
  pitchVideoSectionData,
  instructorResourcesData,
  demoBannerData,
} from '@/app/what-to-do-next/utils';
import { CALENDLY_BOOKING_URL } from '@/constants';

import { Banner } from '@/components/common/Banner';
import { HeroSection } from '@/components/common/HeroSection';

import { GetStartedSection } from './components/GetStartedSection';
import { InstructorResourcesSection } from './components/InstructorResourcesSection';
import { PitchVideoSection } from './components/PitchVideoSection';

const WhatToDoNextPage = () => (
  <div className="min-h-screen bg-white">
    <HeroSection
      title={whatToDoNextHeroData.title}
      highlightText={whatToDoNextHeroData.highlightText}
      subtitle={whatToDoNextHeroData.subtitle}
      hideButton={true}
      className="bg-white py-[40px]"
    />

    <GetStartedSection
      title={getStartedSectionData.title}
      description={getStartedSectionData.description}
      cards={getStartedSectionData.cards}
    />

    <PitchVideoSection
      title={pitchVideoSectionData.title}
      description={pitchVideoSectionData.description}
      videoSubtitle="for Educators"
      videoId="733713023"
    />

    <InstructorResourcesSection
      title={instructorResourcesData.title}
      description={instructorResourcesData.description}
      cards={instructorResourcesData.cards}
      className="bg-white pb-[60px]"
    />

    <div className="py-0 pb-[80px] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Banner
          title={demoBannerData.title}
          description={demoBannerData.description}
          buttonText={demoBannerData.buttonText}
          onButtonClick={() => {
            window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
          }}
        />
      </div>
    </div>
  </div>
);

export default WhatToDoNextPage;
