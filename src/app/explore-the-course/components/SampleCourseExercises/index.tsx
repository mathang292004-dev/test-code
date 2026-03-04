'use client';

import React, { memo, useState, useCallback, useMemo } from 'react';

import Image from 'next/image';

import {
  sampleCourseExercisesData,
  sampleExerciseTabs,
  sampleLessons,
  type SampleExerciseTabId,
  type SampleCourseExercisesProps,
} from '@/app/explore-the-course/utils';
import AnalysisIcon from '@/assets/icons/AnalysisIcon.svg';
import AssumptionsIcon from '@/assets/icons/AssumptionsIcon.svg';
import BasicsIcon from '@/assets/icons/BasicsIcon.svg';

import { PillTabs } from '@/components/common/PillTabs';
import { SectionHeader } from '@/components/common/SectionHeader';

import { ExercisePreview } from './ExercisePreview';
import { LessonSidebar } from './LessonSidebar';

import type { PillTab } from '@/interfaces';

const iconMap: Record<string, typeof BasicsIcon> = {
  basics: BasicsIcon,
  analysis: AnalysisIcon,
  assumptions: AssumptionsIcon,
};

const exercisePillTabs: PillTab<SampleExerciseTabId>[] = sampleExerciseTabs.map(
  (tab) => ({
    id: tab.id,
    label: tab.label,
    icon: iconMap[tab.icon]
      ? (isActive: boolean) => (
          <Image
            src={iconMap[tab.icon]}
            alt=""
            width={24}
            height={24}
            className={`w-[18px] sm:w-[24px] h-[18px] sm:h-[24px] ${isActive ? 'brightness-0' : 'brightness-0 invert'}`}
          />
        )
      : undefined,
  })
);

export const SampleCourseExercises: React.FC<SampleCourseExercisesProps> = memo(
  ({ className = '' }) => {
    const [activeTab, setActiveTab] = useState<SampleExerciseTabId>('basics');
    const [activeLesson, setActiveLesson] = useState<string>('basics-1');

    const handleTabChange = useCallback((tabId: SampleExerciseTabId) => {
      setActiveTab(tabId);
      const firstLesson = sampleLessons.find((l) => l.tabId === tabId);
      if (firstLesson) {
        setActiveLesson(firstLesson.id);
      }
    }, []);

    const handleLessonChange = useCallback((lessonId: string) => {
      setActiveLesson(lessonId);
    }, []);

    const filteredLessons = useMemo(
      () => sampleLessons.filter((l) => l.tabId === activeTab),
      [activeTab]
    );

    const currentLesson = useMemo(
      () => sampleLessons.find((l) => l.id === activeLesson),
      [activeLesson]
    );

    return (
      <section className={`py-12 md:py-16 lg:py-20 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title={sampleCourseExercisesData.title}
            description={sampleCourseExercisesData.description}
            className="mb-8 sm:mb-10"
          />

          <PillTabs<SampleExerciseTabId>
            tabs={exercisePillTabs}
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />

          <div
            role="tabpanel"
            id={`exercise-tabpanel-${activeTab}`}
            aria-labelledby={`exercise-tab-${activeTab}`}
            className="mt-8 sm:mt-10 flex flex-col lg:flex-row gap-5 lg:gap-8 items-center lg:items-start justify-center"
          >
            <LessonSidebar
              lessons={filteredLessons}
              activeLesson={activeLesson}
              onLessonChange={handleLessonChange}
            />
            <ExercisePreview lesson={currentLesson} />
          </div>
        </div>
      </section>
    );
  }
);

SampleCourseExercises.displayName = 'SampleCourseExercises';
