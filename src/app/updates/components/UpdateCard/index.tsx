'use client';

import { memo, useState, useCallback } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { CATEGORY_LABELS } from '@/app/updates/utils';
import ReadMoreArrow from '@/assets/icons/ReadMoreArrow.svg';
import ThinkArgumentsBg from '@/assets/icons/ThinkArgumentsBg.svg';

import type { UpdateCardData } from '@/app/updates/utils';

export interface UpdateCardProps extends UpdateCardData {
  className?: string;
}

export const UpdateCard = memo(
  ({
    id,
    category,
    image,
    author,
    date,
    title,
    description,
    linkText,
    linkHref = '#',
    className = '',
  }: UpdateCardProps) => {
    const [imageError, setImageError] = useState(false);

    const handleImageError = useCallback(() => {
      setImageError(true);
    }, []);

    return (
      <article
        id={`update-${id}`}
        className={`p-4 sm:p-5 bg-white rounded-2xl sm:rounded-3xl outline outline-1 outline-offset-[-1px] outline-zinc-300 flex flex-col gap-3 sm:gap-3.5 overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}
      >
        {/* Image Section */}
        <div className="relative w-full aspect-[331/200] overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200">
          {!imageError && image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={handleImageError}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/5 to-brand/10" />
          )}
          {/* Category Badge */}
          <div className="absolute left-1 top-1 h-6 sm:h-7 px-3 sm:px-4 py-1 sm:py-1.5 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center">
            <span className="text-slate-700 text-sm sm:text-base font-medium font-joanna-sans">
              {CATEGORY_LABELS[category]}
            </span>
          </div>
        </div>

        {/* Content Section with Background */}
        <div className="relative flex flex-col gap-2 sm:gap-2.5 flex-1">
          {/* Background Logo */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Image src={ThinkArgumentsBg} alt="" width={120} height={100} />
          </div>
          {/* Author & Date */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-700 text-base sm:text-lg font-medium font-joanna-sans truncate">
              {author}
            </span>
            <span className="text-slate-700/60 text-sm sm:text-base font-bold font-joanna-sans tracking-tight whitespace-nowrap">
              {date}
            </span>
          </div>

          {/* Title & Description */}
          <div className="flex flex-col gap-2 sm:gap-2.5 flex-1">
            <h3 className="text-brand font-medium font-futura-pt line-clamp-2">
              {title}
            </h3>
            <p className="text-slate-700 font-joanna-sans leading-6 sm:leading-7 line-clamp-4 flex-1">
              {description}
            </p>
          </div>

          {/* Read More Link */}
          <div className="h-9 sm:h-10 py-2 sm:py-2.5 flex items-center justify-end gap-2">
            <Link href={linkHref} className="flex items-center gap-2 sm:gap-2.5 group">
              <span className="text-brand-secondary text-lg sm:text-xl font-medium font-futura-pt group-hover:underline">
                {linkText}
              </span>
              <Image
                src={ReadMoreArrow}
                alt=""
                width={16}
                height={16}
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }
);

UpdateCard.displayName = 'UpdateCard';
