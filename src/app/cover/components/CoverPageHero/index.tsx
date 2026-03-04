'use client';

import React, { memo, useMemo, useCallback } from 'react';

import Image from 'next/image';

import { heroSectionData } from '@/app/cover/utils';
import GraduatesIconSvg from '@/assets/icons/GraduatesIcon.svg';
import StudentsIconSvg from '@/assets/icons/StudentsIcon.svg';

import { HeroSection } from '@/components/common/HeroSection';

const studentsIcon = (
  <Image src={StudentsIconSvg} alt="Students" width={23} height={22} />
);
const graduatesIcon = (
  <Image src={GraduatesIconSvg} alt="Graduates" width={25} height={20} />
);

export const CoverPageHero: React.FC = memo(() => {
  const cardsWithIcons = useMemo(
    () => [
      {
        id: 'students-card',
        text: heroSectionData.cards[0].text,
        icon: studentsIcon,
      },
      {
        id: 'graduates-card',
        text: heroSectionData.cards[1].text,
        icon: graduatesIcon,
      },
    ],
    []
  );

  const handleButtonClick = useCallback(() => {
    //TODO: For now no explore online campus
  }, []);

  return (
    <HeroSection
      title={heroSectionData.title}
      highlightText={heroSectionData.highlightText}
      subtitle={heroSectionData.subtitle}
      cards={cardsWithIcons}
      description={heroSectionData.description}
      buttonText={heroSectionData.buttonText}
      onButtonClick={handleButtonClick}
    />
  );
});

CoverPageHero.displayName = 'CoverPageHero';
