'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import type { IFacultyMember } from '@/app/quick-facts/utils/interfaces';

export type FacultyMemberCardProps = Omit<IFacultyMember, 'id'> & {
  className?: string;
};

export const FacultyMemberCard: React.FC<FacultyMemberCardProps> = memo(
  ({ name, field, university, image, className = '' }) => {
    return (
      <div
        className={`flex flex-col gap-2.5 items-center w-full max-w-[366.67px] ${className}`}
      >
        {/* Profile Image Container with Purple Circle Background */}
        <div className="relative flex items-center justify-center w-[152.866px] h-[200px] overflow-hidden rounded-bl-[636.943px] rounded-br-[636.943px]">
          {/* Purple Circle Background */}
          <div className="absolute left-0 top-[47.13px] w-[152.866px] h-[152.866px] bg-[#313166] rounded-full" />

          {/* Profile Image */}
          <div className="relative w-full h-full z-10">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>

        {/* Text Content Card */}
        <div className="w-full min-h-[110px] bg-[#F8F9FA] rounded-[20px] p-3.5 flex flex-col justify-center gap-1.5">
          <div className="flex flex-col gap-0.5">
            {/* Professor Name */}
            <p className="text-[#313166] font-futura-pt font-semibold text-center leading-normal">
              {name}
            </p>

            {/* Field */}
            <p className="text-[#6ca08f] font-joanna-sans font-medium text-center leading-4">
              {field}
            </p>
          </div>

          {/* University */}
          <p className="text-[#313166] text-xs lg:text-[15px] font-joanna-sans font-medium text-center leading-normal">
            {university}
          </p>
        </div>
      </div>
    );
  }
);

FacultyMemberCard.displayName = 'FacultyMemberCard';
