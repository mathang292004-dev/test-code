'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import {
  thinkArgumentsModulesData,
  type ThinkArgumentsModulesProps,
} from '@/app/explore-the-course/utils';
// import { DiagonalArrowLeftIcon } from '@/assets/icons/dynamicIcons/DiagonalArrowLeftIcon';
// import { DiagonalArrowRightIcon } from '@/assets/icons/dynamicIcons/DiagonalArrowRightIcon';
// import { VerticalArrowIcon } from '@/assets/icons/dynamicIcons/VerticalArrowIcon';
import LeftArrowIcon from '@/assets/icons/LeftArrowIcon.svg';
import MobileStepArrow from '@/assets/icons/MobileStepArrow.svg';
import RightArrowIcon from '@/assets/icons/rightArrowIcon.svg';

import { ModuleCard } from './ModuleCard';

export const ThinkArgumentsModules: React.FC<ThinkArgumentsModulesProps> = memo(
  ({ className = '' }) => {
    const { modules } = thinkArgumentsModulesData;
    const [diagnostic, basics, analysis, assumptions] = modules;

    return (
      <div className={`mx-5 ${className}`}>
        <h2 className="font-futura-pt font-semibold text-brand text-center mb-8 sm:mb-12 md:mb-16">
          {/* <span className="lowercase">think</span>
          <span className="uppercase">ARGUMENTS</span>{' '}
          <span className="uppercase">Modules</span> */}
          The Course Modules
        </h2>

        <div className="relative flex flex-col items-center">
          <ModuleCard
            title={diagnostic.title}
            description={diagnostic.description}
            icon={diagnostic.icon}
            className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[495px]"
          />

          <Image
            src={MobileStepArrow}
            alt=""
            width={18}
            height={105}
            className="h-[50px] sm:h-[65px] md:h-[80px] w-auto"
          />

          <ModuleCard
            title={basics.title}
            description={basics.description}
            icon={basics.icon}
            className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[495px]"
          />

          <div className="flex justify-center gap-14 md:gap-[80px]">
            <Image
              src={LeftArrowIcon}
              alt=""
              width={209}
              height={149}
              className="w-[90px] md:w-[130px] h-auto translate-x-[30px] md:translate-x-[40px]"
            />
            <Image
              src={RightArrowIcon}
              alt=""
              width={209}
              height={149}
              className="w-[90px] md:w-[130px] h-auto -translate-x-[30px] md:-translate-x-[40px]"
            />
          </div>

          <div className="flex justify-center gap-3 sm:gap-6 md:gap-[58px] mt-3 sm:mt-4 md:mt-5 w-full">
            <ModuleCard
              title={analysis.title}
              description={analysis.description}
              icon={analysis.icon}
              className="flex-1 max-w-[495px]"
            />
            <ModuleCard
              title={assumptions.title}
              description={assumptions.description}
              icon={assumptions.icon}
              className="flex-1 max-w-[495px]"
            />
          </div>
        </div>
      </div>
    );
  }
);

ThinkArgumentsModules.displayName = 'ThinkArgumentsModules';
