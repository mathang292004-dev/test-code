'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import { type ModuleCardProps } from '@/app/explore-the-course/utils';
import AnalysisIcon from '@/assets/icons/AnalysisIcon.svg';
import AssumptionsIcon from '@/assets/icons/AssumptionsIcon.svg';
import BasicsIcon from '@/assets/icons/BasicsIcon.svg';
import DiagnosticIcon from '@/assets/icons/DiagnosticIcon.svg';

const iconMap: Record<string, typeof DiagnosticIcon> = {
  diagnostic: DiagnosticIcon,
  basics: BasicsIcon,
  analysis: AnalysisIcon,
  assumptions: AssumptionsIcon,
};

export const ModuleCard: React.FC<ModuleCardProps> = memo(
  ({ title, description, icon, className = '' }) => {
    const IconSrc = iconMap[icon];

    return (
      <div
        className={`rounded-[40px] p-[2px] ${className}`}
        style={{
          background: 'linear-gradient(140deg, #FFFFFF 0%, #DEB058 70%, #FFFFFF 100%)',
        }}
      >
        <div className="backdrop-blur-[26.5px] bg-white rounded-[38px] p-5 h-full shadow-[inset_-41px_-46px_102.9px_0px_rgba(242,161,8,0.1)]">
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex items-center justify-center gap-1.5">
              {IconSrc && <Image src={IconSrc} alt="" width={36} height={36} />}
              <h3 className="font-futura-pt font-semibold lg:text-3xl text-brand text-center">
                {title}
              </h3>
            </div>
            <p className="font-joanna-sans text-sm sm:text-base md:text-xl lg:text-2xl font-[450] text-brand text-center leading-relaxed sm:leading-7">
              {description}
            </p>
          </div>
        </div>
      </div>
    );
  }
);

ModuleCard.displayName = 'ModuleCard';
