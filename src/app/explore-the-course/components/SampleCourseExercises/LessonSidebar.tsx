'use client';

import React, { memo, useCallback } from 'react';

import Image from 'next/image';

import {
  sampleExerciseSidebarData,
  type LessonSidebarProps,
} from '@/app/explore-the-course/utils';
import SelectedLeftTabSvg from '@/assets/images/SelectedLeftTab.webp';
import UnselectedTabSvg from '@/assets/images/UnselectedTab.webp';

export const LessonSidebar: React.FC<LessonSidebarProps> = memo(
  ({ lessons, activeLesson, onLessonChange }) => {
    const handleLessonClick = useCallback(
      (lessonId: string) => () => {
        onLessonChange(lessonId);
      },
      [onLessonChange]
    );

    return (
      <div className="w-full lg:w-[324px] flex flex-col gap-[30px]">
        {/* Title & description: centered on mobile, left-aligned on desktop */}
        <div className="flex flex-col gap-1 items-center lg:items-start text-center lg:text-left">
          <h3 className="font-futura-pt font-semibold text-brand">
            {sampleExerciseSidebarData.title}
          </h3>
          <p className="font-joanna-sans text-brand/90">
            {sampleExerciseSidebarData.description}
          </p>
        </div>

        {/* Lesson tabs: horizontal circles on mobile, vertical list on desktop */}
        <div className="flex flex-row lg:flex-col gap-3.5 justify-center lg:justify-start">
          {lessons.map((lesson) => {
            const isActive = activeLesson === lesson.id;

            return (
              <button
                key={lesson.id}
                onClick={handleLessonClick(lesson.id)}
                className={`
                  relative flex items-center gap-2.5 h-[60px] lg:pr-6
                  rounded-[12px]
                  transition-all duration-200 cursor-pointer
                  ${isActive ? 'bg-brand' : 'bg-brand/[0.06] hover:bg-brand/10'}
                  lg:w-full
                `}
              >
                {/* Arrow: points down on mobile, right on desktop */}
                {isActive && (
                  <>
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-[-12.64px] size-[28.284px] flex items-center justify-center lg:hidden">
                      <div className="w-[20px] h-[20px] bg-brand rounded-[4px] rotate-45" />
                    </div>
                    <div className="absolute right-[-12.64px] top-1/2 -translate-y-1/2 size-[28.284px] items-center justify-center hidden lg:flex">
                      <div className="w-[20px] h-[20px] bg-brand rounded-[4px] rotate-45" />
                    </div>
                  </>
                )}

                <div className="relative flex items-center justify-center size-[60px] mt-1">
                  <Image
                    src={isActive ? SelectedLeftTabSvg : UnselectedTabSvg}
                    alt=""
                    width={61}
                    height={61}
                    className="absolute inset-0 w-full h-full"
                  />
                  <span className="relative z-10 font-futura-pt font-semibold text-[20px] leading-none text-white text-center mb-2">
                    {lesson.number}
                  </span>
                </div>

                {/* Lesson title: hidden on mobile, visible on desktop */}
                <span
                  className={`
                    font-joanna-sans text-lg sm:text-xl hidden lg:inline-block mb-2
                    ${isActive ? 'text-white' : 'text-[#6e778c]'}
                  `}
                >
                  {lesson.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

LessonSidebar.displayName = 'LessonSidebar';
