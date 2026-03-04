'use client';

import { useRef, useCallback } from 'react';

import Image from 'next/image';
import type { StaticImageData } from 'next/image';

import QuoteIcon from '@/assets/icons/QuoteIcon.svg';
import QuoteIcon1 from '@/assets/icons/QuoteIcon1.svg';

import { Carousel, CarouselNavButton } from '../Carousel';

import type { Testimonial } from '@/app/outcomes-impact/utils';
import type { CarouselRef } from '@/interfaces';

interface TestimonialSectionProps {
  title?: string;
  titleLine2?: string;
  image?: string | StaticImageData;
  testimonials?: Testimonial[];
}

// Star Rating Component
const StarRating = ({ rating }: { rating: number }) => (
  <div
    className="flex items-center gap-1.5"
    role="img"
    aria-label={`Rating: ${rating} out of 5 stars`}
  >
    {[1, 2, 3, 4, 5].map((star) => (
      <svg
        key={`star-${star}`}
        className={`h-5 w-5 sm:h-6 sm:w-6 ${star <= rating ? 'text-amber-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

// Testimonial Slide Component
const TestimonialSlide = ({ testimonial }: { testimonial: Testimonial }) => (
  <div className="flex flex-col gap-2.5">
    <StarRating rating={testimonial.rating} />
    <p className="font-joanna-sans font-medium leading-8 text-gray-700">
      {testimonial.quote}
    </p>
  </div>
);

const TestimonialSection = ({
  title = 'What Our',
  titleLine2 = 'Students Say',
  image,
  testimonials = [],
}: TestimonialSectionProps) => {
  const carouselRef = useRef<CarouselRef>(null);

  const handlePrev = useCallback(() => {
    carouselRef.current?.goToPrev();
  }, []);

  const handleNext = useCallback(() => {
    carouselRef.current?.goToNext();
  }, []);

  if (!testimonials.length) return null;

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-7">
          {/* Image Section */}
          <div className="relative w-full max-w-[500px] flex-shrink-0">
            <div className="relative aspect-[500/361] w-full overflow-hidden rounded-[30px] shadow-[0px_14px_20px_0px_rgba(49,49,102,0.10)]">
              {image ? (
                <Image
                  src={image}
                  alt="Students in classroom"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                  <span className="text-slate-400">Image placeholder</span>
                </div>
              )}
            </div>
            {/* Quote Icon Badge */}
            <div className="absolute right-0 bottom-4 flex h-16 w-16 items-center justify-center rounded-[30px] bg-white shadow-[-6px_6px_0px_0px_rgba(0,0,0,0.25)] outline outline-[0.75px] outline-[#6CA08F]">
              {/* <QuoteIcon className="h-5 w-6 rotate-180 text-[#3D7068]" /> */}
              <Image src={QuoteIcon1} alt="Quote Icon" width={24} height={19} />
            </div>
          </div>

          {/* Content Section */}
          <div className="relative flex flex-1 flex-col items-start gap-6 lg:pl-6">
            {/* Title */}
            <h2 className="font-futura-pt text-[34px] font-semibold capitalize leading-[42px] tracking-tight text-brand sm:text-4xl">
              {title}
              <br />
              {titleLine2}
            </h2>

            {/* Testimonial Carousel */}
            <div className="relative flex h-60 w-full max-w-[462px] flex-col justify-between">
              {/* Decorative Quote */}
              <div className="absolute -top-28 right-0 hidden h-36 w-44 opacity-40 lg:-right-10 lg:block xl:-right-40">
                {/* <QuoteIcon className="h-full w-full rotate-180 text-brand-secondary" /> */}
                <Image src={QuoteIcon} alt="Quote Icon" width={182} height={142} />
              </div>

              <Carousel
                ref={carouselRef}
                autoPlay
                autoPlayInterval={5000}
                showDots
                showNavigation={false}
                className="relative flex h-full flex-col justify-between"
                slideClassName="min-h-[120px] sm:min-h-[100px]"
              >
                {testimonials.map((testimonial) => (
                  <TestimonialSlide key={testimonial.id} testimonial={testimonial} />
                ))}
              </Carousel>
            </div>

            {/* Navigation Buttons - Desktop */}
            <div className="absolute bottom-0 right-0 hidden items-center gap-6 lg:flex">
              <CarouselNavButton direction="prev" onClick={handlePrev} />
              <CarouselNavButton direction="next" onClick={handleNext} />
            </div>

            {/* Navigation Buttons - Mobile */}
            <div className="flex w-full items-center justify-center gap-6 lg:hidden">
              <CarouselNavButton direction="prev" onClick={handlePrev} />
              <CarouselNavButton direction="next" onClick={handleNext} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
