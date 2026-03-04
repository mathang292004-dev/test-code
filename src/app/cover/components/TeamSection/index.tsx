'use client';

import React, { memo, useState, useCallback } from 'react';

import { teamSectionData } from '@/app/cover/utils';

import { SectionHeader } from '@/components/common/SectionHeader';
import { TeamMemberCard } from '@/components/common/TeamMemberCard';

import { TeamMemberModal } from './TeamMemberModal';

import type { TeamMemberProps } from '@/interfaces';

export const TeamSection: React.FC = memo(() => {
  const [selectedMember, setSelectedMember] = useState<TeamMemberProps | null>(null);

  const handleClose = useCallback(() => setSelectedMember(null), []);

  return (
    <section className="py-6 sm:py-8 md:py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title={teamSectionData.title}
          description={teamSectionData.description}
          className="mb-8 sm:mb-12 md:mb-16"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 justify-items-center max-w-5xl mx-auto">
          {teamSectionData.members.map((member) => (
            <TeamMemberCard
              key={member.id}
              id={member.id}
              name={member.name}
              role={member.role}
              imageSrc={member.imageSrc}
              onClick={member.bio ? () => setSelectedMember(member) : undefined}
              className="w-full max-w-[300px]"
            />
          ))}
        </div>
      </div>

      <TeamMemberModal member={selectedMember} onClose={handleClose} />
    </section>
  );
});

TeamSection.displayName = 'TeamSection';
