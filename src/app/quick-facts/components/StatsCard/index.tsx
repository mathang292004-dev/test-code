'use client';

import React from 'react';

export interface StatsCardProps {
  title: string;
  value: string;
  yearPeriod?: string;
  subtitle: string;
  className?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  yearPeriod,
  subtitle,
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-[24px] border border-[rgba(49,49,102,0.4)] p-[24px] flex flex-col justify-between overflow-hidden ${className}`}
      style={{
        boxShadow:
          '0px 20px 50px 0px rgba(55,55,110,0), 0px 14px 27px 0px rgba(55,55,110,0.01), 0px 16px 23px 0px rgba(55,55,110,0.05), 0px 10px 17px 0px rgba(55,55,110,0.05), 0px 4px 9px 0px rgba(55,55,110,0.06)',
      }}
    >
      <p className="text-[#313166] text-[20px] md:text-[26px] font-futura-pt font-semibold capitalize leading-normal">
        {title}
      </p>
      <div className="flex flex-col gap-[4px]">
        <div className="text-[#313166] font-joanna-sans font-bold leading-normal flex items-center gap-[4px]">
          <span className="text-[26px] md:text-[30px] capitalize">{value}</span>
          {yearPeriod && <span className="text-[18px] md:text-[20px]">{yearPeriod}</span>}
        </div>
        <p className="text-[#313166] font-joanna-sans font-normal leading-normal">
          {subtitle}
        </p>
      </div>
    </div>
  );
};
