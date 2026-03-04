'use client';

import { useCallback } from 'react';

import {
  HERO_SECTION,
  THINK_ARGUMENTS_SECTION,
  THINK_ARGUMENTS_SECTION_TITLE,
  HABITS_SECTION,
  IMPACT_SECTION,
  SKILLS_APPLICATION_SECTION,
  TESTIMONIAL_SECTION,
  CTA_SECTION,
} from '@/app/outcomes-impact/utils';
import { CALENDLY_BOOKING_URL } from '@/constants';

import { Banner } from '@/components/common/Banner';
import { HabitsSection } from '@/components/common/HabitsSection';
import { HeroSection } from '@/components/common/HeroSection';

import ImpactOnLearningSection from './components/ImpactOnLearningSection';
import NonprofitMissionSection from './components/NonprofitMissionSection';
import SkillsApplicationSection from './components/SkillsApplicationSection';
import TestimonialSection from './components/TestimonialSection';
import ThinkArgumentsSection from './components/ThinkArgumentsSection';
import { ToolsWeUseSection } from './components/ToolsWeUseSection';

const OutcomesImpactPage = () => {
  const handleCTAClick = useCallback(() => {
    window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <>
      <HeroSection
        title={HERO_SECTION.title}
        highlightText={HERO_SECTION.highlightText}
        subtitle={HERO_SECTION.subtitle}
        buttonText={HERO_SECTION.buttonText}
        onButtonClick={handleCTAClick}
      />
      <HabitsSection
        headerTitle={THINK_ARGUMENTS_SECTION_TITLE}
        headerDescription={THINK_ARGUMENTS_SECTION.description}
        title={HABITS_SECTION.title}
        description={HABITS_SECTION.description}
        cards={HABITS_SECTION.cards}
      />
      <ThinkArgumentsSection
        description={THINK_ARGUMENTS_SECTION.description}
        cards={THINK_ARGUMENTS_SECTION.cards}
      />
      <ToolsWeUseSection />

      <ImpactOnLearningSection
        title={IMPACT_SECTION.title}
        description={IMPACT_SECTION.description}
        studies={IMPACT_SECTION.studies}
      />
      <TestimonialSection
        title={TESTIMONIAL_SECTION.title}
        titleLine2={TESTIMONIAL_SECTION.titleLine2}
        image={TESTIMONIAL_SECTION.image}
        testimonials={TESTIMONIAL_SECTION.testimonials}
      />
      <SkillsApplicationSection
        title={SKILLS_APPLICATION_SECTION.title}
        description={SKILLS_APPLICATION_SECTION.description}
        tabs={SKILLS_APPLICATION_SECTION.tabs}
        content={SKILLS_APPLICATION_SECTION.content}
      />
      <div className="pb-[80px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Banner
            title={CTA_SECTION.title}
            description={CTA_SECTION.description}
            buttonText={CTA_SECTION.buttonText}
            onButtonClick={handleCTAClick}
          />
        </div>
      </div>
      <NonprofitMissionSection />
    </>
  );
};

export default OutcomesImpactPage;
