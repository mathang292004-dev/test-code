'use client';

import React, { memo } from 'react';

import { habitsSectionData } from '@/app/cover/utils';

import { HabitsSection as CommonHabitsSection } from '@/components/common/HabitsSection';

export const HabitsSection: React.FC = memo(() => (
  <CommonHabitsSection
    title={habitsSectionData.title}
    description={habitsSectionData.description}
    cards={habitsSectionData.cards}
  />
));

HabitsSection.displayName = 'HabitsSection';
