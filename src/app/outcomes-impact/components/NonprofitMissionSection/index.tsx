'use client';

import { memo } from 'react';

import Image from 'next/image';

import { NONPROFIT_MISSION_SECTION } from '@/app/outcomes-impact/utils';
import ThinkerAnalytixLogo from '@/assets/icons/ThinkerAnalytixLogo.svg';

interface NonprofitMissionSectionProps {
  title?: string;
  description?: string;
  className?: string;
}

const NonprofitMissionSection = memo(
  ({
    title = NONPROFIT_MISSION_SECTION.title,
    description = NONPROFIT_MISSION_SECTION.description,
    className = '',
  }: NonprofitMissionSectionProps) => {
    return (
      <section className={`${className}`}>
        <div className="relative mx-auto bg-violet-50 overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 py-12 sm:py-16 lg:py-20 max-w-7xl mx-auto">
            {/* Content */}
            <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl lg:max-w-3xl">
              <h2 className="text-slate-700 text-2xl sm:text-3xl font-medium font-futura-pt capitalize">
                {title}
              </h2>
              <p className="text-slate-700 text-lg sm:text-xl lg:text-2xl font-medium font-joanna-sans leading-relaxed">
                {description}
              </p>
            </div>

            {/* Logo */}
            <div className="flex flex-col items-center mt-6 lg:mt-0 lg:ml-8 flex-shrink-0">
              <Image
                src={ThinkerAnalytixLogo}
                alt="ThinkerAnalytix"
                width={120}
                height={100}
                className="w-20 h-auto sm:w-24 lg:w-28"
              />
              <div className="flex items-center mt-2">
                <span className="text-slate-700 text-xl sm:text-2xl lg:text-3xl font-semibold font-futura-pt capitalize">
                  Thinker
                </span>
                <span className="text-slate-700 text-xl sm:text-2xl lg:text-3xl font-normal font-futura-pt capitalize">
                  Analytix
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

NonprofitMissionSection.displayName = 'NonprofitMissionSection';

export default NonprofitMissionSection;
