'use client';

import { memo, useCallback } from 'react';

import { Button } from '@/components/common/Button';

import type { UpdateCategory, FilterTab } from '@/app/updates/utils';

interface FilterTabsProps {
  tabs: FilterTab[];
  activeTab: UpdateCategory;
  onTabChange: (tab: UpdateCategory) => void;
  className?: string;
}

export const FilterTabs = memo(
  ({ tabs, activeTab, onTabChange, className = '' }: FilterTabsProps) => {
    const handleTabClick = useCallback(
      (tabId: typeof activeTab) => () => {
        onTabChange(tabId);
      },
      [onTabChange]
    );

    return (
      <div
        className={`flex flex-wrap items-center gap-2 sm:gap-3 ${className}`}
        role="tablist"
        aria-label="Filter updates"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Button
              key={tab.id}
              variant={isActive ? 'tab' : 'tab-outline'}
              size="tab"
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.id}`}
              onClick={handleTabClick(tab.id)}
              className="font-joanna-sans"
            >
              {tab.label}
            </Button>
          );
        })}
      </div>
    );
  }
);

FilterTabs.displayName = 'FilterTabs';
