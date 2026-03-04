'use client';

import { useMemo } from 'react';

import type { SectionHeaderProps } from '@/interfaces';

export const SectionHeader = ({
  title,
  description,
  className = '',
}: SectionHeaderProps) => {
  const renderedTitle = useMemo(() => {
    const { title: text, highlightText } = title;
    if (!highlightText || !text.includes(highlightText)) {
      return <span className="text-brand">{text}</span>;
    }
    const idx = text.indexOf(highlightText);
    const before = text.slice(0, idx);
    const after = text.slice(idx + highlightText.length);
    return (
      <>
        {before && <span className="text-brand">{before}</span>}
        <span className="text-brand-secondary">{highlightText}</span>
        {after && <span className="text-brand">{after}</span>}
      </>
    );
  }, [title]);

  return (
    <header className={`mx-auto text-center max-w-7xl px-4 sm:px-6 ${className}`.trim()}>
      <h2 className="mb-4 font-futura-pt font-[500] sm:mb-6">{renderedTitle}</h2>
      {description && (
        <p className="font-joanna-sans font-[450] md:leading-[28px] lg:leading-[32px] leading-[1.5] text-brand mx-auto max-w-4xl">
          {description}
        </p>
      )}
    </header>
  );
};
