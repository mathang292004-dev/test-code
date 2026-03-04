'use client';

import React, { memo, useCallback } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { toast } from 'sonner';

import CreateAccountIcon from '@/assets/icons/CreateAccountIcon.svg';
import { CreateIconLarge } from '@/assets/icons/dynamicIcons/CreateIconLarge';
import { ShareIconLarge } from '@/assets/icons/dynamicIcons/ShareIconLarge';
import ShareIcon from '@/assets/icons/ShareIcon.svg';

import { Button } from '@/components/common/Button';
import { SectionHeader } from '@/components/common/SectionHeader';

interface GetStartedCard {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  buttonIcon: 'create' | 'share';
}

export interface GetStartedSectionProps {
  title: {
    title: string;
    highlightText: string;
  };
  description: string;
  cards: GetStartedCard[];
  className?: string;
}

const getIconComponent = (iconType: 'create' | 'share') => {
  const iconMap = {
    create: <CreateIconLarge className="w-[50px] h-[50px] text-brand" />,
    share: <ShareIconLarge className="w-[50px] h-[50px] text-brand" />,
  };
  return iconMap[iconType];
};

const getButtonIcon = (iconType: 'create' | 'share') => {
  const iconComponents = {
    create: CreateAccountIcon,
    share: ShareIcon,
  };
  const IconComponent = iconComponents[iconType];
  return <Image src={IconComponent} alt={`${iconType} icon`} className="w-5 h-5" />;
};

export const GetStartedSection: React.FC<GetStartedSectionProps> = memo(
  ({ title, description, cards, className = '' }) => {
    const router = useRouter();
    const handleShare = useCallback(() => {
      if (navigator.share) {
        navigator
          .share({
            title: title.title,
            url: window.location.href,
          })
          .catch((err) => {
            if ((err as DOMException).name !== 'AbortError') {
              toast.error('Unable to share. Please try again.');
            }
          });
      } else {
        navigator.clipboard
          .writeText(window.location.href)
          .then(() => {
            toast.success('Link copied to clipboard!');
          })
          .catch(() => {
            toast.error('Unable to copy link. Please copy it manually.');
          });
      }
    }, [title.title]);

    const handleCardAction = (iconType: 'create' | 'share') => {
      if (iconType === 'share') {
        handleShare();
      }
      if (iconType === 'create') {
        router.push('/register');
      }
    };
    return (
      <section className={`py-12 sm:py-16 lg:py-20 bg-white pb-0 pt-0 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <SectionHeader
            title={title}
            description={description}
            className="mb-10 sm:mb-12 lg:mb-[60px]"
          />

          {/* Cards Container */}
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-[40px] max-w-7xl mx-auto px-0 lg:px-[90px]">
            {/* overflow-hidden: clips the decorative blur gradient so it doesn't bleed outside the card boundary */}
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-white border border-[#e2e8f0] rounded-[24px] p-6 shadow-[0px_7px_14px_0px_rgba(0,0,0,0.06)] hover:shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)] transition-shadow duration-300 overflow-hidden flex flex-col gap-[20px] relative flex-1"
              >
                {/* Decorative circle blur */}
                <div className="absolute left-[-19px] top-[-24px] size-[122px] pointer-events-none">
                  <div
                    className="w-full h-full rounded-[36.5px]"
                    style={{
                      background: 'linear-gradient(180deg, #C3C3FF 0%, #D0D0FF 100%)',
                      filter: 'blur(55.5px)',
                    }}
                  />
                </div>

                {/* Icon container — gradient border via background-clip trick (Figma: 1px linear-gradient #FFF 10%, #313166 10%, #FFF) */}
                <div
                  className="rounded-full shadow-[0px_6px_14px_0px_rgba(49,49,102,0.04)] size-[66px] flex items-center justify-center relative shrink-0 border border-transparent"
                  style={{
                    background:
                      'linear-gradient(#fff, #fff) padding-box, linear-gradient(360deg, #FFFFFF 10%, #313166 10%, #FFFFFF 100%) border-box',
                  }}
                >
                  {getIconComponent(card.buttonIcon)}
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between flex-1 relative">
                  <div className="flex flex-col gap-[10px]">
                    <h3 className="font-futura-pt font-semibold text-brand leading-[28px]">
                      {card.title}
                    </h3>
                    <p className="font-joanna-sans text-brand leading-[30px]">
                      {card.description}
                    </p>
                  </div>

                  {/* Button */}
                  <div className="flex flex-col items-end justify-center w-full">
                    <Button
                      variant="primary"
                      size="full"
                      onClick={() => handleCardAction(card.buttonIcon)}
                      className="h-[46px] px-[30px] py-2.5 shadow-[0px_30px_25px_0px_rgba(49,49,102,0),0px_20px_23px_0px_rgba(49,49,102,0.02),0px_20px_19px_0px_rgba(49,49,102,0.08),0px_14px_14px_0px_rgba(49,49,102,0.13),0px_4px_8px_0px_rgba(49,49,102,0.15)]"
                      leftIcon={getButtonIcon(card.buttonIcon)}
                    >
                      <span className="font-joanna-sans font-medium text-[20px] tracking-[-0.04px]">
                        {card.buttonText}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
);

GetStartedSection.displayName = 'GetStartedSection';
