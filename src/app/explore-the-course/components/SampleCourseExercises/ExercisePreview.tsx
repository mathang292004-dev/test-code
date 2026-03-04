'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import { type ExercisePreviewProps } from '@/app/explore-the-course/utils';
import AnalysisLesson1Img from '@/assets/images/AnalysisLesson1.webp';
import AnalysisLesson2Img from '@/assets/images/AnalysisLesson2.webp';
import AssumptionsLesson1Img from '@/assets/images/AssumptionsLesson1.webp';
import AssumptionsLesson2Img from '@/assets/images/AssumptionsLesson2.webp';
import BasicsLesson1Img from '@/assets/images/BasicsLesson1.webp';
import BasicsLesson2Img from '@/assets/images/BasicsLesson2.webp';
import MonitorFrameSvg from '@/assets/images/MonitorFrame.webp';
import MonitorShadowSvg from '@/assets/images/MonitorShadow.webp';
import MonitorStandSvg from '@/assets/images/MonitorStand.webp';
import MonitorStandBase1Svg from '@/assets/images/MonitorStandBase1.webp';
import MonitorStandBase2Svg from '@/assets/images/MonitorStandBase2.webp';

const imageMap: Record<string, typeof BasicsLesson1Img> = {
  'basics-1': BasicsLesson1Img,
  'basics-2': BasicsLesson2Img,
  'analysis-1': AnalysisLesson1Img,
  'analysis-2': AnalysisLesson2Img,
  'assumptions-1': AssumptionsLesson1Img,
  'assumptions-2': AssumptionsLesson2Img,
};

export const ExercisePreview: React.FC<ExercisePreviewProps> = memo(({ lesson }) => {
  const screenshotSrc = lesson ? imageMap[lesson.image] : undefined;

  return (
    <div className="flex-1 relative flex flex-col items-center">
      <div className="relative flex flex-col items-center w-full max-w-[735px] leading-[0]">
        {/* Monitor with glass bezel */}
        <div className="relative z-[2] w-full backdrop-blur-[2px] bg-white/30 rounded-[20px] shadow-[0px_-6px_20px_0px_rgba(11,18,32,0.12)]">
          <Image
            src={MonitorFrameSvg}
            alt="Course preview monitor"
            width={723}
            height={449}
            className="w-full h-auto block rounded-[16px]"
            priority
          />

          {/* Screenshot overlay on the screen area */}
          {screenshotSrc && (
            <div className="absolute top-[1.5%] left-[0.5%] right-[0.5%] bottom-[7.5%] overflow-hidden rounded-[12px]">
              <Image
                src={screenshotSrc}
                alt={lesson?.exercise.exerciseTitle ?? 'Exercise preview'}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 711px"
              />
            </div>
          )}
        </div>

        {/* Monitor stand + shadow - overlap behind monitor, font-size:0 kills all inline gaps */}
        <div className="relative z-[1] flex flex-col items-center w-full -mt-[6px] text-[0px] [&_span]:!block [&_span]:!leading-[0]">
          <div className="w-[30%]">
            <Image src={MonitorStandBase2Svg} alt="" className="w-full h-auto block" />
            <Image src={MonitorStandSvg} alt="" className="w-full h-auto block" />
            <Image src={MonitorStandBase1Svg} alt="" className="w-full h-auto block" />
          </div>
          <div className="w-[60%]">
            <Image src={MonitorShadowSvg} alt="" className="w-full h-auto block" />
          </div>
        </div>
      </div>
    </div>
  );
});

ExercisePreview.displayName = 'ExercisePreview';
