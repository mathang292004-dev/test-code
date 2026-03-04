'use client';

import {
  useState,
  useCallback,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
  Children,
  isValidElement,
  type ReactNode,
} from 'react';

import Image from 'next/image';

import LeftArrowIcon from '@/assets/icons/LeftArrow.svg';
import RightArrowIcon from '@/assets/icons/RightArrow.svg';

import { Button } from '@/components/common/Button';

import type {
  CarouselProps,
  CarouselRef,
  CarouselNavButtonProps,
  CarouselDotsProps,
} from '@/interfaces';

// Navigation Button Component using common Button
const NavButton = ({ direction, onClick, className = '' }: CarouselNavButtonProps) => {
  const icon = (
    <Image
      src={direction === 'prev' ? LeftArrowIcon : RightArrowIcon}
      alt=""
      width={20}
      height={16}
      className="h-4 w-5 sm:h-4 sm:w-5"
    />
  );

  return (
    <Button
      variant="icon"
      size="icon"
      onClick={onClick}
      leftIcon={icon}
      aria-label={direction === 'prev' ? 'Previous slide' : 'Next slide'}
      className={className}
    />
  );
};

// Pagination Dots Component
const PaginationDots = ({
  total,
  current,
  onSelect,
  className = '',
}: CarouselDotsProps) => (
  <div className={`flex items-center gap-2 ${className}`}>
    {Array.from({ length: total }, (_, index) => (
      <button
        type="button"
        key={`dot-${index}`}
        onClick={() => onSelect(index)}
        className={`h-3.5 w-3.5 rounded-md transition-all duration-300 ${
          index === current ? 'bg-slate-900' : 'bg-zinc-300'
        }`}
        style={{
          opacity:
            index === current ? 1 : Math.max(0.2, 1 - Math.abs(index - current) * 0.2),
        }}
        aria-label={`Go to slide ${index + 1}`}
        aria-current={index === current ? 'true' : undefined}
      />
    ))}
  </div>
);

// Helper to get key from child element
const getChildKey = (child: ReactNode, index: number): string => {
  if (isValidElement(child) && child.key != null) {
    return String(child.key);
  }
  return `slide-${index}`;
};

// Main Carousel Component
export const Carousel = forwardRef<CarouselRef, CarouselProps>(
  (
    {
      children,
      autoPlay = false,
      autoPlayInterval = 5000,
      showDots = true,
      showNavigation = true,
      className = '',
      slideClassName = '',
      onSlideChange,
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
    const childrenArray = Children.toArray(children);
    const totalSlides = childrenArray.length;

    const goToSlide = useCallback(
      (index: number) => {
        if (isAnimating || index === currentIndex) return;
        setIsAnimating(true);
        setCurrentIndex(index);
        onSlideChange?.(index);
      },
      [isAnimating, currentIndex, onSlideChange]
    );

    const goToNext = useCallback(() => {
      if (isAnimating) return;
      setIsAnimating(true);
      const nextIndex = (currentIndex + 1) % totalSlides;
      setCurrentIndex(nextIndex);
      onSlideChange?.(nextIndex);
    }, [currentIndex, totalSlides, isAnimating, onSlideChange]);

    const goToPrev = useCallback(() => {
      if (isAnimating) return;
      setIsAnimating(true);
      const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      setCurrentIndex(prevIndex);
      onSlideChange?.(prevIndex);
    }, [currentIndex, totalSlides, isAnimating, onSlideChange]);

    // Expose methods via ref
    useImperativeHandle(
      ref,
      () => ({
        goToNext,
        goToPrev,
        goToSlide,
        currentIndex,
      }),
      [goToNext, goToPrev, goToSlide, currentIndex]
    );

    // Reset animation state after transition
    useEffect(() => {
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }, [currentIndex]);

    // Auto-play functionality
    useEffect(() => {
      if (autoPlay && !isPaused && totalSlides > 1) {
        autoPlayRef.current = setInterval(() => {
          setIsAnimating(true);
          setCurrentIndex((prev) => {
            const nextIndex = (prev + 1) % totalSlides;
            onSlideChange?.(nextIndex);
            return nextIndex;
          });
        }, autoPlayInterval);
      }

      return () => {
        if (autoPlayRef.current) {
          clearInterval(autoPlayRef.current);
        }
      };
    }, [autoPlay, autoPlayInterval, isPaused, totalSlides, onSlideChange]);

    // Pause on hover
    const handleMouseEnter = useCallback(() => {
      if (autoPlay) setIsPaused(true);
    }, [autoPlay]);

    const handleMouseLeave = useCallback(() => {
      if (autoPlay) setIsPaused(false);
    }, [autoPlay]);

    if (totalSlides === 0) return null;

    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- mouse events for autoplay pause only
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Content carousel"
        className={`relative ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Slides */}
        <div className={`relative ${slideClassName}`}>
          {childrenArray.map((child, index) => (
            <div
              key={getChildKey(child, index)}
              className={`transition-opacity duration-300 ${
                index === currentIndex
                  ? 'opacity-100'
                  : 'pointer-events-none absolute inset-0 opacity-0'
              }`}
              aria-hidden={index !== currentIndex}
            >
              {child}
            </div>
          ))}
        </div>

        {/* Controls: Dots and Navigation */}
        {(showDots || showNavigation) && totalSlides > 1 && (
          <div className="mt-6 flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between">
            {showDots && (
              <PaginationDots
                total={totalSlides}
                current={currentIndex}
                onSelect={goToSlide}
              />
            )}

            {showNavigation && (
              <div className="flex items-center gap-6">
                <NavButton direction="prev" onClick={goToPrev} />
                <NavButton direction="next" onClick={goToNext} />
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = 'Carousel';

// Export sub-components for custom usage
export { NavButton as CarouselNavButton, PaginationDots as CarouselDots };
