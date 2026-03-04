'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import {
  studentOutcomesTabData,
  type StudentOutcomesContentProps,
} from '@/app/explore-the-course/utils';
import DownloadedIcon from '@/assets/icons/DownloadedIcon.svg';
import { PARTNERS_LIST_DOWNLOAD_URL } from '@/constants';

import { Button } from '@/components/common/Button';

import { OutcomeCard } from './OutcomeCard';

export const StudentOutcomesContent: React.FC<StudentOutcomesContentProps> = memo(
  ({ className = '' }) => {
    const { outcomes } = studentOutcomesTabData;
    const handleDownload = () => {
      window.open(PARTNERS_LIST_DOWNLOAD_URL, '_blank', 'noopener,noreferrer');
    };

    return (
      <div className={`px-4 sm:px-6 flex flex-col gap-[30px] items-center ${className}`}>
        <h2 className="font-futura-pt font-semibold text-brand text-center">
          What to Expect after Students Complete the Course
        </h2>
        <Button
          onClick={handleDownload}
          variant="primary"
          size="full"
          className="mt-8 px-6 py-3 w-fit shadow-[0_4px_15px_#313166]"
        >
          <span className="flex items-center gap-2">
            <Image src={DownloadedIcon} alt="download icon" className="w-5 h-5" />
            Download Targets
          </span>
        </Button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] w-full max-w-7xl mx-auto">
          {outcomes.map((outcome) => (
            <OutcomeCard
              key={outcome.id}
              track={outcome.track}
              image={outcome.image}
              points={outcome.points}
            />
          ))}
        </div>
      </div>
    );
  }
);

StudentOutcomesContent.displayName = 'StudentOutcomesContent';
