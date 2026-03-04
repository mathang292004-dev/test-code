'use client';

import React, { memo } from 'react';

import { VideoIconLarge } from '@/assets/icons/dynamicIcons/VideoIconLarge';

import { VideoPlayer } from '@/components/common/VideoPlayer';

export interface PitchVideoSectionProps {
  title: string;
  description: string;
  videoSubtitle?: string;
  videoId?: string;
  className?: string;
}

export const PitchVideoSection: React.FC<PitchVideoSectionProps> = memo(
  ({ title, description, videoSubtitle = 'for Educators', videoId, className = '' }) => {
    return (
      <section className={`py-12 sm:py-16 lg:py-20 bg-white ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header Card with shadow */}
          {/* overflow-hidden: clips the decorative blur gradient so it doesn't bleed outside the card boundary */}
          {/* NOTE: pb-[200px]/sm:pb-[240px]/md:pb-[280px] must stay in sync with the negative margins below (-mt-[170px]/sm:-mt-[200px]/md:-mt-[240px]) to maintain the video overlap effect */}
          <div className="relative rounded-[24px] pt-6 px-6 pb-[200px] sm:pb-[240px] md:pb-[280px] overflow-hidden bg-white shadow-[0px_4px_20px_0px_rgba(49,49,102,0.08)]">
            {/* Centered Decorative circle blur */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[-17px] size-[122px] pointer-events-none">
              <div
                className="w-full h-full rounded-[36.5px]"
                style={{
                  background: 'linear-gradient(180deg, #C3C3FF 0%, #D0D0FF 100%)',
                  filter: 'blur(55.5px)',
                }}
              />
            </div>

            {/* Content Container */}
            <div className="flex flex-col items-center justify-center relative">
              <div className="flex flex-col items-center gap-[30px] max-w-7xl w-full">
                <div className="flex flex-col gap-[20px] items-center relative w-full">
                  {/* Icon Container */}
                  <div
                    className="rounded-full shadow-[0px_6px_14px_0px_rgba(49,49,102,0.04)] size-[66px] flex items-center justify-center relative shrink-0 border border-transparent"
                    style={{
                      background:
                        'linear-gradient(#fff, #fff) padding-box, linear-gradient(360deg, #FFFFFF 10%, #313166 10%, #FFFFFF 100%) border-box',
                    }}
                  >
                    <VideoIconLarge className="w-[32px] h-[32px] text-brand" />
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col gap-[10px] items-center justify-center text-brand w-full z-[1]">
                    <h2 className="font-futura-pt font-semibold leading-[28px] text-center">
                      {title}
                    </h2>
                    <p className="font-joanna-sans leading-[30px] text-center max-w-[732px] w-full">
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Player - overlaps the card above */}
          {/* NOTE: -mt values must stay in sync with the card's pb values above to maintain the overlap effect */}
          <div className="-mt-[170px] sm:-mt-[200px] md:-mt-[240px] relative z-[1] px-4 sm:px-10 md:px-20">
            <VideoPlayer subtitle={videoSubtitle} VIMEO_VIDEO_ID={videoId} />
          </div>
        </div>
      </section>
    );
  }
);

PitchVideoSection.displayName = 'PitchVideoSection';
