'use client';

import { memo, useState, useCallback } from 'react';

import Image from 'next/image';

import {
  SKILLS_APPLICATION_SECTION,
  type SkillsTabId,
  type SkillsTab,
  type SkillsCard,
  type SkillsTabContent,
} from '@/app/outcomes-impact/utils';
import AnalysisIcon from '@/assets/icons/AnalysisIcon.svg';
import AssumptionsIcon from '@/assets/icons/AssumptionsIcon.svg';
import CheckmarkIcon from '@/assets/icons/CheckmarkIcon.svg';

import { SectionHeader } from '@/components/common/SectionHeader';

import { PillTabs } from '../../../../components/common/PillTabs';

import type { PillTab, SectionTitle } from '@/interfaces';

const iconMap: Record<string, typeof AnalysisIcon> = {
  'analysis-icon': AnalysisIcon,
  'assumptions-icon': AssumptionsIcon,
};

const skillsPillTabs: PillTab<SkillsTabId>[] = SKILLS_APPLICATION_SECTION.tabs.map(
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

interface SkillsApplicationSectionProps {
  title?: SectionTitle;
  description?: string;
  tabs?: SkillsTab[];
  content?: Record<SkillsTabId, SkillsTabContent>;
  className?: string;
}

// Skills Card Component
const SkillsCardComponent = memo(({ title, items }: SkillsCard) => (
  <div className="flex-1 p-5 sm:p-6 bg-[#E9EEF9] rounded-2xl sm:rounded-[30px] shadow-[inset_0px_-20px_50px_0px_rgba(0,0,0,0.04)] flex flex-col gap-4 sm:gap-5">
    <h3 className="text-slate-700 font-medium font-futura-pt leading-7">{title}</h3>
    <div className="p-4 sm:p-5 bg-white rounded-2xl sm:rounded-3xl">
      <ul className="flex flex-col gap-4 sm:gap-6">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 sm:gap-3.5 px-0.5">
            <Image
              src={CheckmarkIcon}
              alt=""
              width={24}
              height={24}
              className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
            />
            <span className="text-slate-700 md:text-[18px] lg:text-[20px] sm:text-[16px] font-[450] font-joanna-sans">
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </div>
));

SkillsCardComponent.displayName = 'SkillsCardComponent';

// Main Section Component
const SkillsApplicationSection = memo(
  ({
    title = SKILLS_APPLICATION_SECTION.title,
    description = SKILLS_APPLICATION_SECTION.description,
    content = SKILLS_APPLICATION_SECTION.content,
    className = '',
  }: SkillsApplicationSectionProps) => {
    const [activeTab, setActiveTab] = useState<SkillsTabId>('analysis');

    const handleTabChange = useCallback((tabId: SkillsTabId) => {
      setActiveTab(tabId);
    }, []);

    const activeContent = content[activeTab];

    return (
      <section className={`py-12 sm:py-16 lg:py-20 ${className}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Header */}
          <SectionHeader
            title={title}
            description={description}
            className="mb-6 sm:mb-8"
          />

          {/* Tabs */}
          <PillTabs<SkillsTabId>
            tabs={skillsPillTabs}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            className="mb-6 sm:mb-7"
          />

          {/* Cards */}
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-7">
            {activeContent.cards.map((card, index) => (
              <SkillsCardComponent
                key={`${activeTab}-card-${index}`}
                title={card.title}
                items={card.items}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }
);

SkillsApplicationSection.displayName = 'SkillsApplicationSection';

export default SkillsApplicationSection;
