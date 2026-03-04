'use client';

import Image from 'next/image';

import { DEFAULT_FOUNDATIONS, type IFoundation } from '@/app/quick-facts/utils';
import TickIcon from '@/assets/icons/TickIcon.svg';

export interface IFoundationsListProps {
  title?: string;
  foundations?: IFoundation[];
  className?: string;
}

export const FoundationsList: React.FC<IFoundationsListProps> = ({
  title = 'Foundations of Critical Thinking',
  foundations = DEFAULT_FOUNDATIONS,
  className = '',
}) => {
  return (
    <div className={`w-full ${className}`}>
      <div className="flex flex-col gap-[24px]">
        {title && (
          <h3 className="text-[#313166] font-futura-pt font-semibold leading-[28px]">
            {title}
          </h3>
        )}
        <div className="flex flex-col gap-[20px]">
          {foundations.map((foundation) => (
            <div key={foundation.id} className="flex items-center gap-[14px]">
              <div className="flex-shrink-0">
                <Image src={TickIcon} alt="" width={24} height={24} />
              </div>
              <p className="text-[#313166] font-joanna-sans font-normal leading-[30px]">
                {foundation.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
