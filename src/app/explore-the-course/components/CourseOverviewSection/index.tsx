'use client';

import React, { memo, useState, useCallback } from 'react';

import Image from 'next/image';

import {
  courseOverviewData,
  courseOverviewTabs,
  type CourseOverviewTabId,
  type CourseOverviewSectionProps,
} from '@/app/explore-the-course/utils';
import CourseContentIcon from '@/assets/icons/CourseContentIcon.svg';
import HowItWorksIcon from '@/assets/icons/HowItWorksIcon.svg';
import PedagogyIcon from '@/assets/icons/PedagogyIcon.svg';
import StudentOutcomesIcon from '@/assets/icons/StudentOutcomesIcon.svg';

import { PillTabs } from '@/components/common/PillTabs';
import { SectionHeader } from '@/components/common/SectionHeader';

import { HowItWorksContent } from '../HowItWorksContent';
import { PedagogyContent } from '../PedagogyContent';
import { StudentOutcomesContent } from '../StudentOutcomesContent';
import { ThinkArgumentsModules } from '../ThinkArgumentsModules';

import type { PillTab } from '@/interfaces';

const iconMap: Record<string, typeof CourseContentIcon> = {
  'course-content': CourseContentIcon,
  pedagogy: PedagogyIcon,
  'how-it-works': HowItWorksIcon,
  'student-outcomes': StudentOutcomesIcon,
};

const overviewPillTabs: PillTab<CourseOverviewTabId>[] = courseOverviewTabs.map(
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
            className={isActive ? '' : 'brightness-0 invert'}
          />
        )
      : undefined,
  })
);

export const CourseOverviewSection: React.FC<CourseOverviewSectionProps> = memo(
  ({ className = '' }) => {
    const [activeTab, setActiveTab] = useState<CourseOverviewTabId>('course-content');

    const handleTabChange = useCallback((tabId: CourseOverviewTabId) => {
      setActiveTab(tabId);
    }, []);

    return (
      <section className={`py-12 md:py-16 lg:py-20 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title={courseOverviewData.title}
            description={courseOverviewData.description}
            className="mb-8 sm:mb-10"
          />

          <PillTabs<CourseOverviewTabId>
            tabs={overviewPillTabs}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            variant="expanded"
            className="mb-10 sm:mb-14 md:mb-16"
          />

          <div
            role="tabpanel"
            id={`tabpanel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
          >
            {activeTab === 'course-content' && <ThinkArgumentsModules />}
            {activeTab === 'pedagogy' && <PedagogyContent />}
            {activeTab === 'how-it-works' && <HowItWorksContent />}
            {activeTab === 'student-outcomes' && <StudentOutcomesContent />}
          </div>
        </div>
      </section>
    );
  }
);

CourseOverviewSection.displayName = 'CourseOverviewSection';
