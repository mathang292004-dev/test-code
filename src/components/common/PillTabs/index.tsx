'use client';

import { memo, useCallback } from 'react';

import type { PillTabsProps } from '@/interfaces';

const SCROLLBAR_HIDE =
  '[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]';

const variantStyles = {
  default: {
    wrapper: `flex sm:justify-center`,
    container: `inline-flex items-center gap-0 rounded-full bg-brand p-1 shadow-sm mx-auto sm:mx-0 overflow-x-auto ${SCROLLBAR_HIDE}`,
    tab: `relative inline-flex items-center justify-center gap-1.5
      h-10 sm:h-11 px-4 sm:px-6 py-2 sm:py-2.5
      min-w-[100px] sm:min-w-[140px]
      text-sm sm:text-xl leading-none font-medium font-joanna-sans
      rounded-full outline-none whitespace-nowrap flex-shrink-0
      transition-all duration-200 ease-in-out touch-manipulation`,
    activeTab: 'bg-brand-secondary text-brand shadow-sm',
    inactiveTab:
      'bg-transparent text-white/90 hover:text-white hover:bg-white/10 active:bg-white/20',
  },
  expanded: {
    wrapper: `sm:overflow-hidden`,
    container: `bg-gradient-to-br from-brand via-brand-light to-[#6262cc]
      rounded-[59px] p-2.5 flex flex-row items-stretch gap-2 sm:gap-3.5
      min-w-0 overflow-x-auto ${SCROLLBAR_HIDE}`,
    tab: `flex-shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2.5
      h-10 sm:h-[54px] px-3 sm:px-5 py-2.5 sm:py-3.5 rounded-[43px]
      font-futura-pt font-semibold text-xs sm:text-lg md:text-xl
      tracking-[-0.2px]
      transition-all duration-200 cursor-pointer whitespace-nowrap`,
    activeTab: 'bg-brand-secondary !text-brand border-2 border-white/20',
    inactiveTab: 'bg-transparent text-white hover:bg-white/10',
  },
};

const PillTabsInner = <T extends string = string>({
  tabs,
  activeTab,
  onTabChange,
  className = '',
  variant = 'default',
}: PillTabsProps<T>) => {
  const handleTabClick = useCallback(
    (tabId: T) => {
      onTabChange(tabId);
    },
    [onTabChange]
  );

  const styles = variantStyles[variant];

  return (
    <div className={`${styles.wrapper} ${className} mx-5`}>
      <div className={styles.container} role="tablist">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const iconContent =
            typeof tab.icon === 'function' ? tab.icon(isActive) : tab.icon;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabClick(tab.id)}
              className={`${styles.tab} ${isActive ? styles.activeTab : styles.inactiveTab}`}
            >
              {iconContent && (
                <span className="flex-shrink-0 flex items-center">{iconContent}</span>
              )}
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const PillTabs = memo(PillTabsInner) as typeof PillTabsInner & {
  displayName?: string;
};

PillTabs.displayName = 'PillTabs';
