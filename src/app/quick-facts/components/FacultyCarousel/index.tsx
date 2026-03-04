'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

import Image, { StaticImageData } from 'next/image';

import LeftArrow from '@/assets/icons/LeftArrow.svg';
import RightArrow from '@/assets/icons/RightArrow.svg';

export interface FacultyCarouselItem {
  id: number;
  name: string;
  mainImage: string | StaticImageData;
  image: string | StaticImageData;
  role: string;
  education: string;
  bio: string;
}

export interface FacultyCarouselProps {
  items: FacultyCarouselItem[];
  className?: string;
  onItemClick?: (item: FacultyCarouselItem, index: number) => void;
}

export const FacultyCarousel: React.FC<FacultyCarouselProps> = ({
  items,
  className = '',
  onItemClick,
}) => {
  // P2: Select the middle item instead of hardcoded index 2
  const initialIndex = Math.floor(items.length / 2);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeIndexRef = useRef(initialIndex);
  const onItemClickRef = useRef(onItemClick);
  // P4: Ref for mount-only scroll — avoids ESLint exhaustive-deps suppression
  const initialIndexRef = useRef(initialIndex);
  // P5: Guard against setState after unmount
  const isMountedRef = useRef(true);

  // Always keep the callback ref current
  onItemClickRef.current = onItemClick;

  const scrollToIndex = useCallback((index: number) => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const itemElements = Array.from(container.children);
    const item = itemElements.at(index) as HTMLElement | undefined;
    if (!item) return;
    const itemCenter = item.offsetLeft + item.offsetWidth / 2;
    const scrollPosition = itemCenter - container.offsetWidth / 2;

    container.scrollTo({
      left: Math.max(0, scrollPosition),
      behavior: 'smooth',
    });
  }, []);

  // P1: navigateToIndex only updates state + scrolls (for auto-advance / mount)
  const navigateToIndex = useCallback(
    (index: number) => {
      if (!isMountedRef.current) return;
      activeIndexRef.current = index;
      setActiveIndex(index);
      scrollToIndex(index);
    },
    [scrollToIndex]
  );

  // P1: goToIndex also fires onItemClick (for user-initiated actions only)
  const goToIndex = useCallback(
    (index: number) => {
      navigateToIndex(index);
      const item = items.at(index);
      if (onItemClickRef.current && item) onItemClickRef.current(item, index);
    },
    [items, navigateToIndex]
  );

  const resetAutoAdvance = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (items.length <= 1) return;
    intervalRef.current = setInterval(() => {
      const current = activeIndexRef.current;
      const newIndex = current < items.length - 1 ? current + 1 : 0;
      // Auto-advance uses goToIndex so the parent updates displayed content
      goToIndex(newIndex);
    }, 5000);
  }, [items.length, goToIndex]);

  // Clamp activeIndex when items change
  useEffect(() => {
    if (items.length === 0) return;
    const clamped = Math.min(activeIndexRef.current, items.length - 1);
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
  }, [items.length]);

  // P4: Scroll to initial index on mount using ref (no lint suppression needed)
  useEffect(() => {
    scrollToIndex(initialIndexRef.current);
  }, [scrollToIndex]);

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    resetAutoAdvance();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [resetAutoAdvance]);

  // P5: Track mounted state
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // P3: Use activeIndexRef.current to avoid stale closure from rapid clicks
  const handlePrevious = () => {
    const current = activeIndexRef.current;
    const newIndex = current > 0 ? current - 1 : items.length - 1;
    goToIndex(newIndex);
    resetAutoAdvance();
  };

  const handleNext = () => {
    const current = activeIndexRef.current;
    const newIndex = current < items.length - 1 ? current + 1 : 0;
    goToIndex(newIndex);
    resetAutoAdvance();
  };

  const handleItemClick = (index: number) => {
    goToIndex(index);
    resetAutoAdvance();
  };

  return (
    <div className={`flex justify-center items-center gap-3 sm:gap-10 ${className}`}>
      {/* Previous Button */}
      <button
        onClick={handlePrevious}
        className="w-10 h-10 shrink-0 px-3 py-3.5 bg-gradient-to-br from-[#313166] to-indigo-900 rounded-[20px] shadow-[0px_6.225px_8.715px_0px_rgba(49,49,102,0.16)] inline-flex flex-col justify-center items-center gap-1.5 transition-opacity"
        aria-label="Previous"
      >
        <Image src={LeftArrow} alt="Previous" width={14} height={12} />
      </button>

      {/* Carousel Container */}
      <div
        ref={containerRef}
        className="flex justify-center items-center gap-[6px] sm:gap-[10px] min-w-0 overflow-hidden"
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(index)}
              className={`relative rounded-full shrink-0 overflow-hidden transition-all duration-300 ${
                isActive
                  ? 'w-[42px] h-[42px] sm:w-[80px] sm:h-[80px] outline outline-2 outline-offset-[-2px] outline-[#DEB058]'
                  : 'w-[32px] h-[32px] sm:w-[60px] sm:h-[60px] border border-neutral-400/40'
              }`}
              aria-label={`View ${item.name}`}
            >
              {/* Profile Image */}
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded-full"
                priority={index < 5}
              />
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="w-10 h-10 shrink-0 px-3 py-3.5 bg-gradient-to-br from-[#313166] to-indigo-900 rounded-[20px] shadow-[0px_6.225px_8.715px_0px_rgba(49,49,102,0.16)] inline-flex flex-col justify-center items-center gap-1.5 transition-opacity"
        aria-label="Next"
      >
        <Image src={RightArrow} alt="Next" width={14} height={12} />
      </button>
    </div>
  );
};
