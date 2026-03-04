'use client';

import { IMPACT_SECTION, type StudyCardData } from '@/app/outcomes-impact/utils';

import { SectionHeader } from '@/components/common/SectionHeader';

import { StudyCard } from '../StudyCard';

import type { SectionTitle } from '@/interfaces';

interface ImpactOnLearningSectionProps {
  title?: SectionTitle;
  description?: string;
  studies?: StudyCardData[];
}

const ImpactOnLearningSection = ({
  title = IMPACT_SECTION.title,
  description = IMPACT_SECTION.description,
  studies = IMPACT_SECTION.studies,
}: ImpactOnLearningSectionProps) => (
  <section className="bg-white w-full flex flex-col items-center py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
    <div className="w-full flex flex-col items-start gap-10 max-w-7xl">
      {/* Section Header */}
      <SectionHeader title={title} description={description} className="w-full" />

      {/* Study Cards */}
      <div className="w-full flex flex-col items-center gap-7 max-w-7xl mx-auto">
        {studies.map((study) => (
          <StudyCard
            key={study.id}
            id={study.id}
            university={study.university}
            badge={study.badge}
            statValue={study.statValue}
            statLabel={study.statLabel}
            paragraphs={study.paragraphs}
            statisticalNote={study.statisticalNote}
            effectSizesTitle={study.effectSizesTitle}
            effectSizes={study.effectSizes}
            chart={study.chart}
            chartPosition={study.chartPosition}
            className="w-full"
          />
        ))}
      </div>
    </div>
  </section>
);

export default ImpactOnLearningSection;
