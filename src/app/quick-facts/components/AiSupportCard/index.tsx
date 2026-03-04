'use client';

import React from 'react';

import Image from 'next/image';

import BulletPointIcon from '@/assets/icons/bulletPointIcon.svg';
import { AiIcon1 } from '@/assets/icons/dynamicIcons/AiIcon1';
import { AiIcon2 } from '@/assets/icons/dynamicIcons/AiIcon2';
import Rectangle1 from '@/assets/icons/Rectangle1.svg';
import Rectangle2 from '@/assets/icons/Rectangle2.svg';

export interface AiSupportCardProps {
  title: string;
  subtitle: string;
  features: string[];
  icon: 'AiIcon1' | 'AiIcon2';
  className?: string;
}

export const AiSupportCard: React.FC<AiSupportCardProps> = ({
  title,
  subtitle,
  features,
  icon,
  className = '',
}) => {
  const IconComponent = icon === 'AiIcon1' ? AiIcon1 : AiIcon2;
  return (
    <div
      className={`w-full rounded-[40px] p-[2px] relative ${className}`}
      style={{
        background:
          'linear-gradient(112.8deg, rgba(49, 49, 102, 0.5) 6.7%, rgba(255, 255, 255, 0.5) 19.42%, rgba(255, 255, 255, 0.5) 81.2%, rgba(49, 49, 102, 0.5) 97.84%)',
      }}
    >
      {/* Icon positioned on top of border */}
      <div className="absolute -top-[43px] left-0 z-10 w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[112px] md:h-[114px]">
        <IconComponent className="w-full h-full" />
      </div>
      <Image
        src={Rectangle1}
        alt=""
        className="absolute -top-[3px] right-1 w-[223px] h-[48px] pointer-events-none rounded-tr-[40px]"
      />
      <Image
        src={Rectangle2}
        alt=""
        className="absolute -bottom-[3px] left-1 w-[223px] h-[48px] pointer-events-none rounded-bl-[40px]"
      />
      <div
        className="bg-[#FFFFFF] rounded-[40px] pt-6 pb-6 px-6 sm:px-8 sm:pb-8 sm:pt-6 flex flex-col gap-6 sm:gap-[30px] w-full h-full overflow-hidden relative"
        style={{
          boxShadow: 'inset 0px -20px 50px 0px rgba(0, 0, 0, 0.04)',
        }}
      >
        {/* Title and Subtitle */}
        <div className="text-center pl-[30px]">
          <h3 className="text-[#313166] text-[24px] sm:text-[28px] md:text-[30px] font-futura-pt font-semibold leading-normal">
            {title}
          </h3>
          {subtitle && (
            <p className="text-[#313166] font-futura-pt font-normal leading-normal">
              {subtitle}
            </p>
          )}
        </div>

        {/* Feature List */}
        <div className="flex flex-col w-full gap-[14px]">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-[10px]">
              <div className="flex-shrink-0 pt-[6px]">
                <Image src={BulletPointIcon} alt="" width={22} height={22} />
              </div>
              <p className="text-[#313166] font-joanna-sans font-normal leading-[30px] flex-1">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
