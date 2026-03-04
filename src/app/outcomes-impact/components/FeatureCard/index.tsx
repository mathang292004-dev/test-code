import { memo } from 'react';

import { FeatureCardProps } from '@/interfaces';

const FeatureCardComponent = ({ title, description }: FeatureCardProps) => (
  <article className="h-full overflow-hidden rounded-[20px] bg-brand/70 p-1 shadow-[0px_9px_20.6px_rgba(0,0,0,0.06),0px_4px_9px_rgba(55,55,110,0.04),0px_10px_17px_rgba(55,55,110,0.07),0px_16px_23px_rgba(55,55,110,0.04)] sm:rounded-[30px]">
    <div className="flex h-full flex-col gap-2.5 rounded-[16px] bg-white p-4 sm:rounded-[26px]">
      <h3 className="font-futura-pt font-medium text-brand lg:text-[26px]">{title}</h3>
      <p className="font-joanna-sans font-[450] leading-7 text-brand sm:leading-[30px] lg:text-xl lg:leading-[30px]">
        {description}
      </p>
    </div>
  </article>
);

// Memoize to prevent unnecessary re-renders when parent re-renders
export const FeatureCard = memo(FeatureCardComponent);
