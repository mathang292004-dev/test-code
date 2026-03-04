'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import DownloadedIcon from '@/assets/icons/DownloadedIcon.svg';
import { GraduateIcon } from '@/assets/icons/dynamicIcons/GraduateIcon';
import { OnboardingIcon } from '@/assets/icons/dynamicIcons/OnboardingIcon';
import { PaperIcon } from '@/assets/icons/dynamicIcons/PaperIcon';
import { RESOURCE_DOWNLOAD_URLS } from '@/constants';

import { Button } from '@/components/common/Button';

export interface ResourceCardProps {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  buttonIcon: 'access' | 'download';
  className?: string;
}

const getCardIcon = (id: string) => {
  if (id.includes('library')) return GraduateIcon;
  if (id.includes('white-paper')) return PaperIcon;
  if (id.includes('onboarding')) return OnboardingIcon;
  return GraduateIcon;
};

export const ResourceCard: React.FC<ResourceCardProps> = memo(
  ({ id, title, description, buttonText, buttonIcon, className = '' }) => {
    const CardIcon = getCardIcon(id);
    const handleCardAction = (iconType: string) => {
      if (iconType === 'download') {
        const url = RESOURCE_DOWNLOAD_URLS[id];
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
      }
    };

    return (
      <div
        className={`flex-1 relative bg-white rounded-3xl shadow-[0px_20px_50px_0px_rgba(55,55,110,0),0px_14px_27px_0px_rgba(55,55,110,0.01),0px_16px_23px_0px_rgba(55,55,110,0.04),0px_10px_17px_0px_rgba(55,55,110,0.07),0px_4px_9px_0px_rgba(55,55,110,0.04)] hover:shadow-[0px_20px_50px_0px_rgba(55,55,110,0.1),0px_14px_27px_0px_rgba(55,55,110,0.05),0px_16px_23px_0px_rgba(55,55,110,0.08)] transition-all duration-300 overflow-hidden group ${className}`}
      >
        {/* Decorative top wave - Navy/Purple gradient.
            preserveAspectRatio="none" stretches the wave to fill the container at any card width,
            keeping the arc's vertical position consistent across all responsive sizes.
            "xMidYMid slice" would zoom + crop the SVG at wide widths, shifting the arc down
            and breaking the icon's half-on / half-off positioning. */}
        <div className="absolute top-0 left-0 right-0 h-[120px] overflow-hidden pointer-events-none">
          <svg
            width="100%"
            height="111"
            viewBox="0 28 333 111"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M0 0H333V111C333 111 250 80 166.5 80C83 80 0 111 0 111V0Z"
              fill="url(#paint0_linear_wave)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_wave"
                x1="0"
                y1="0"
                x2="333"
                y2="111"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#3E3D6E" />
                <stop offset="0.5" stopColor="#4A4980" />
                <stop offset="1" stopColor="#5A5A9E" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Hexagonal Icon — absolutely positioned so half sits on the wave arc, half below it */}
        <div className="absolute top-[11px] left-1/2 -translate-x-1/2 z-10">
          <CardIcon className="w-[87px] h-[90px] text-brand" />
        </div>

        {/* Content — pt accounts for the absolutely positioned icon (11px top + 90px icon + 16px gap) */}
        <div className="relative pt-[117px] px-5 pb-5 sm:px-6 sm:pb-6 flex flex-col h-full min-h-[340px] justify-between">
          {/* Text Content */}
          <div className="space-y-3 mb-5 text-center">
            <h3 className="font-futura-pt font-semibold text-brand leading-tight">
              {title}
            </h3>
            <p className="font-joanna-sans font-normal text-brand leading-relaxed">
              {description}
            </p>
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <Button
              variant="primary"
              onClick={() => handleCardAction(buttonIcon)}
              size="full"
              className="px-7 py-3 shadow-[0px_8.519px_21.296px_0px_rgba(49,49,102,0),0px_11.926px_19.593px_0px_rgba(49,49,102,0.02),0px_3.407px_6.815px_0px_rgba(49,49,102,0.15)] hover:scale-[1.02] transition-transform"
              leftIcon={
                buttonIcon === 'download' ? (
                  <Image src={DownloadedIcon} alt="download icon" className="w-6 h-6" />
                ) : (
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M15.8358 6.66667C16.0568 6.66667 16.2688 6.57887 16.4251 6.42259C16.5814 6.26631 16.6692 6.05435 16.6692 5.83333V0.833333C16.6692 0.61232 16.5814 0.400358 16.4251 0.244078C16.2688 0.0877973 16.0568 0 15.8358 0H10.8333C10.6123 0 10.4004 0.0877973 10.2441 0.244078C10.0878 0.400358 10 0.61232 10 0.833333C10 1.05435 10.0878 1.26631 10.2441 1.42259C10.4004 1.57887 10.6123 1.66667 10.8333 1.66667H13.825L6.6525 8.83917C6.5007 8.99634 6.41671 9.20684 6.4186 9.42533C6.4205 9.64383 6.50814 9.85284 6.66265 10.0073C6.81716 10.1619 7.02617 10.2495 7.24467 10.2514C7.46316 10.2533 7.67367 10.1693 7.83083 10.0175L15.0033 2.845V5.83333C15.0033 6.05435 15.0911 6.26631 15.2474 6.42259C15.4037 6.57887 15.6148 6.66667 15.8358 6.66667ZM2.5 2.5C1.83696 2.5 1.20107 2.76339 0.732233 3.23223C0.263392 3.70107 0 4.33696 0 5V14.1667C0 14.8297 0.263392 15.4656 0.732233 15.9344C1.20107 16.4033 1.83696 16.6667 2.5 16.6667H11.6667C12.3297 16.6667 12.9656 16.4033 13.4344 15.9344C13.9033 15.4656 14.1667 14.8297 14.1667 14.1667V9.16667C14.1667 8.94565 14.0789 8.73369 13.9226 8.57741C13.7663 8.42113 13.5543 8.33333 13.3333 8.33333C13.1123 8.33333 12.9004 8.42113 12.7441 8.57741C12.5878 8.73369 12.5 8.94565 12.5 9.16667V14.1667C12.5 14.3877 12.4122 14.5996 12.2559 14.7559C12.0996 14.9122 11.8877 15 11.6667 15H2.5C2.27899 15 2.06702 14.9122 1.91074 14.7559C1.75446 14.5996 1.66667 14.3877 1.66667 14.1667V5C1.66667 4.77899 1.75446 4.56702 1.91074 4.41074C2.06702 4.25446 2.27899 4.16667 2.5 4.16667H7.5C7.72101 4.16667 7.93297 4.07887 8.08926 3.92259C8.24554 3.76631 8.33333 3.55435 8.33333 3.33333C8.33333 3.11232 8.24554 2.90036 8.08926 2.74408C7.93297 2.5878 7.72101 2.5 7.5 2.5H2.5Z"
                      fill="currentColor"
                    />
                  </svg>
                )
              }
            >
              {buttonText}
            </Button>
          </div>
        </div>
      </div>
    );
  }
);

ResourceCard.displayName = 'ResourceCard';
