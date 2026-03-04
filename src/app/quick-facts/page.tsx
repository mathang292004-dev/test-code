'use client';

import { useState } from 'react';

import Image from 'next/image';

import DownloadedIcon from '@/assets/icons/DownloadedIcon.svg';
import LaptopIcon from '@/assets/icons/LaptopIcon.svg';
import { CALENDLY_BOOKING_URL, PARTNERS_LIST_DOWNLOAD_URL } from '@/constants';

import { Banner } from '@/components/common/Banner';
import { Button } from '@/components/common/Button';
import { FacultyMemberCard } from '@/components/common/FacultyMemberCard';
import { HeroSection } from '@/components/common/HeroSection';
import { SectionHeader } from '@/components/common/SectionHeader';

import { AiSupportCard } from './components/AiSupportCard';
import { FacultyCarousel, type FacultyCarouselItem } from './components/FacultyCarousel';
import { FoundationsList } from './components/FoundationsList';
import { StatsCard } from './components/StatsCard';
import {
  FACULTY_ADVISORY_MEMBERS,
  FACULTY_ADVISORY_SECTION_DATA,
  FACULTY_MEMBERS,
  FLEXIBILITY_SECTION_DATA,
  LEARNING_TECHNOLOGY_SECTION_DATA,
  MASTERY_LEARNING_ITEMS,
  MASTERY_LEARNING_SECTION_DATA,
  QUICK_FACTS_CTA_BANNER_DATA,
  QUICK_FACTS_HERO_DATA,
  STATUS_CARD_DATA,
  SUPPORT_CARDS_DATA,
  THINKER_TEAM_SECTION_DATA,
} from './utils';

const QuickFacts = () => {
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyCarouselItem>(
    FACULTY_MEMBERS[2]
  );

  const handleBookDemo = () => {
    window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer');
  };

  const handleFacultyClick = (item: FacultyCarouselItem) => {
    setSelectedFaculty(item);
  };

  const handleDownload = () => {
    window.open(PARTNERS_LIST_DOWNLOAD_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <HeroSection
        title={QUICK_FACTS_HERO_DATA.title}
        highlightText={QUICK_FACTS_HERO_DATA.highlightText}
        subtitle={QUICK_FACTS_HERO_DATA.subtitle}
        buttonText={QUICK_FACTS_HERO_DATA.buttonText}
        onButtonClick={handleBookDemo}
      />

      {/* Built for Flexibility Section */}
      <section className="px-4 sm:px-8 lg:px-[60px]">
        <SectionHeader
          title={FLEXIBILITY_SECTION_DATA.title}
          description={FLEXIBILITY_SECTION_DATA.description}
        />

        <div className="mt-10 lg:mt-[40px] max-w-[1160px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[32px] items-center">
            {/* Left Column - Foundations List */}
            <div className="flex flex-col max-w-[530px]">
              <FoundationsList />
              <Button
                variant="primary"
                size="full"
                className="mt-[30px] px-6 py-3 w-fit shadow-[0_4px_15px_rgba(49,49,102,0.4)]"
                onClick={handleDownload}
              >
                <span className="flex items-center gap-2 text-[20px] font-joanna-nova">
                  <Image
                    src={DownloadedIcon}
                    alt="Download icon"
                    width={20}
                    height={20}
                  />
                  Download Our Partners List
                </span>
              </Button>
            </div>

            {/* Right Column - Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[24px]">
              {STATUS_CARD_DATA.map((data) => (
                <StatsCard
                  key={data.id}
                  title={data.title}
                  value={data.value}
                  yearPeriod={data.yearPeriod}
                  subtitle={data.subtitle}
                  className="w-full min-h-[152px]"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Innovative Learning Technology Section */}
      <section className="mt-[80px]">
        <SectionHeader
          title={LEARNING_TECHNOLOGY_SECTION_DATA.title}
          description={LEARNING_TECHNOLOGY_SECTION_DATA.description}
        />
        <div className="mt-[80px] px-4 sm:px-8 lg:px-[64px] max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-[40px]">
            {SUPPORT_CARDS_DATA.map((card) => (
              <AiSupportCard
                key={card.id}
                title={card.title}
                subtitle={card.subtitle}
                features={card.features}
                icon={card.icon}
                className="max-w-[556px] mx-auto w-full"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mastery Learning Model Section */}
      <section className="mt-[80px] px-4 sm:px-8 lg:px-[78px]">
        <SectionHeader
          title={MASTERY_LEARNING_SECTION_DATA.title}
          description={MASTERY_LEARNING_SECTION_DATA.description}
        />
        <div className="mt-10 lg:mt-[40px] max-w-[1124px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[40px] items-center">
            {/* Left Column - Students Work Through List */}
            <div className="flex flex-col max-w-[580px]">
              <h3 className="text-[#2D3E7C] font-futura-pt font-bold mb-6">
                Students work through
              </h3>
              <FoundationsList
                title=""
                foundations={MASTERY_LEARNING_ITEMS}
                className="mt-0"
              />
            </div>

            {/* Right Column - Laptop Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[504px]">
                <Image
                  src={LaptopIcon}
                  alt="Student learning with laptop"
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Thinker Team Section */}
      <section className="mt-[80px]">
        <div className="px-4 sm:px-8 lg:px-[60px]">
          <SectionHeader
            title={THINKER_TEAM_SECTION_DATA.title}
            description={THINKER_TEAM_SECTION_DATA.description}
          />
        </div>

        {/* Selected Faculty Member Details */}
        <div className="mt-5 px-4 sm:px-10 lg:px-[120px] max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-[30px] items-center lg:items-start">
            {/* Left Column - Image */}
            <div className="flex justify-center lg:justify-start shrink-0">
              <div className="relative w-[280px] h-[298px] sm:w-[340px] sm:h-[362px] lg:w-[378px] lg:h-[402px] overflow-hidden rounded-[30px]">
                {/* Purple Background - Bottom shape */}
                <div className="absolute left-0 w-full h-[141px] bg-[#313166] rounded-[30px] bottom-0" />

                {/* Image */}
                <div
                  className="absolute inset-0 rounded-[30px] shadow-[0px_6px_6px_0px_rgba(0,0,0,0.14)]"
                  style={{ top: '8px' }}
                >
                  <Image
                    src={selectedFaculty.mainImage}
                    alt={selectedFaculty.name}
                    fill
                    className="object-contain object-top rounded-[30px]"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="flex flex-col gap-[20px] w-full lg:w-[632px] pt-0 lg:pt-[40px]">
              <div className="flex flex-col gap-[20px]">
                <div className="flex flex-col gap-[10px]">
                  <div className="flex flex-col gap-[14px]">
                    <h3 className="text-[#313166] text-[24px] sm:text-[28px] lg:text-[32px] font-futura-pt font-bold leading-normal">
                      {selectedFaculty.name}
                    </h3>
                    <p className="text-[#6ca08f] text-[18px] sm:text-[20px] lg:text-[22px] font-joanna-sans font-semibold leading-[16px]">
                      {selectedFaculty.role}
                    </p>
                  </div>
                  <p className="text-[#313166] font-joanna-sans leading-normal">
                    {selectedFaculty.education}
                  </p>
                </div>
                <p className="text-[#5a5a85] font-joanna-sans leading-[26px] sm:leading-[28px] lg:leading-[30px]">
                  {selectedFaculty.bio}
                </p>
              </div>
            </div>
          </div>

          {/* Faculty Carousel */}
          <div className="mt-[40px] flex justify-center">
            <FacultyCarousel items={FACULTY_MEMBERS} onItemClick={handleFacultyClick} />
          </div>
        </div>
      </section>

      {/* Faculty Advisory Committee Section */}
      <section className="mt-[80px] px-4 sm:px-8 lg:px-[60px]">
        <SectionHeader
          title={FACULTY_ADVISORY_SECTION_DATA.title}
          description={FACULTY_ADVISORY_SECTION_DATA.description}
          className="mb-10 lg:mb-[40px]"
        />

        {/* Faculty Members Grid */}
        <div className="flex flex-col gap-5 items-center w-full max-w-[1160px] mx-auto">
          {/* First Row - 3 Cards */}
          <div className="w-full flex flex-col md:flex-row gap-5 justify-center items-center md:items-stretch">
            {FACULTY_ADVISORY_MEMBERS.slice(0, 3).map((member) => (
              <div
                key={member.id}
                className="flex justify-center w-full md:flex-1 md:max-w-[373px]"
              >
                <FacultyMemberCard
                  name={member.name}
                  field={member.field}
                  university={member.university}
                  image={member.image}
                />
              </div>
            ))}
          </div>

          {/* Second Row - 2 Cards Centered */}
          <div className="w-full flex flex-col md:flex-row gap-5 md:gap-[28px] justify-center items-center md:items-stretch">
            {FACULTY_ADVISORY_MEMBERS.slice(3, 5).map((member) => (
              <div
                key={member.id}
                className="flex justify-center w-full md:flex-1 md:max-w-[373px]"
              >
                <FacultyMemberCard
                  name={member.name}
                  field={member.field}
                  university={member.university}
                  image={member.image}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="mt-[80px] mb-[80px] px-4 sm:px-8 lg:px-[63px]">
        <div className="max-w-[1154px] mx-auto">
          <Banner
            title={QUICK_FACTS_CTA_BANNER_DATA.title}
            description={QUICK_FACTS_CTA_BANNER_DATA.description}
            buttonText={QUICK_FACTS_CTA_BANNER_DATA.buttonText}
            onButtonClick={handleBookDemo}
          />
        </div>
      </section>
    </>
  );
};

export default QuickFacts;
