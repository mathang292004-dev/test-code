'use client';

import { useState, useCallback } from 'react';

import { THINK_ARGUMENTS_SECTION, type SectionCard } from '@/app/outcomes-impact/utils';

import { SectionHeader } from '@/components/common/SectionHeader';

interface ThinkArgumentsSectionProps {
  description?: string;
  cards?: SectionCard[];
}

const AccordionItem = ({
  title,
  description,
  isOpen,
  onToggle,
}: {
  title: string;
  description: string;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="rounded-2xl border border-[rgba(49,49,102,0.2)] overflow-hidden">
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between px-5 py-4 sm:px-6 sm:py-5 text-left"
    >
      <span className="font-futura-pt font-semibold text-brand text-lg sm:text-xl lg:text-[22px]">
        {title}
      </span>
      <svg
        width="18"
        height="12"
        viewBox="0 0 18 12"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ml-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
      >
        <path d="M9 12L0 0H18L9 12Z" fill="#313166" />
      </svg>
    </button>
    <div
      className={`grid transition-all duration-300 ease-in-out ${
        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      }`}
    >
      <div className="overflow-hidden">
        <p className="px-5 pb-5 sm:px-6 sm:pb-6 font-joanna-sans text-brand leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  </div>
);

const ThinkArgumentsSection = ({
  // TODO: re-enable description prop when header is restored
  // description = THINK_ARGUMENTS_SECTION.description,
  cards = THINK_ARGUMENTS_SECTION.cards,
}: ThinkArgumentsSectionProps) => {
  const [openId, setOpenId] = useState<string>(cards[0]?.id ?? '');

  const handleToggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  }, []);

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* TODO: restore header once design is finalized */}
        {/* <header className="mx-auto mb-8 flex flex-col items-center gap-2.5 text-center sm:mb-10">
          <h2
            style={{ fontFamily: 'Futura PT', fontWeight: 500 }}
            className="text-2xl font-medium sm:text-3xl lg:text-4xl"
          >
            <span className="text-brand-secondary">What </span>
            <span className="text-brand">is the Thinker Course?</span>
          </h2>
          <p className="max-w-7xl font-joanna-sans text-base font-medium leading-7 text-brand sm:text-lg sm:leading-8 lg:text-[22px] lg:leading-8">
            {description}
          </p>
        </header> */}

        {/* Subtitle */}
        <SectionHeader
          title={{ title: 'Why it Works', highlightText: 'Why' }}
          className="mb-6 sm:mb-8"
        />

        {/* Accordion */}
        <div className="mx-auto flex max-w-[800px] flex-col gap-4">
          {cards.map((card) => (
            <AccordionItem
              key={card.id}
              title={card.title}
              description={card.description}
              isOpen={openId === card.id}
              onToggle={() => handleToggle(card.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThinkArgumentsSection;
