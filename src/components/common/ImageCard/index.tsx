'use client';

import React, { memo } from 'react';

import Image from 'next/image';

import type { ImageCardProps } from '@/interfaces';

export const ImageCard: React.FC<ImageCardProps> = memo(
  ({ imageSrc, imageAlt, title, description, className = '' }) => (
    <div
      className={`bg-white rounded-3xl shadow-[0_0_10px_rgba(0,0,0,0.15)] p-6 ${className}`}
    >
      <div className="relative w-full aspect-[16/10] overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-contain !h-[90%]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <h3 className="font-futura-pt font-bold text-brand mb-3">{title}</h3>
      <p className="font-joanna-sans text-brand text-xs sm:text-sm md:text-base lg:text-xl leading-relaxed">
        {description}
      </p>
    </div>
  )
);

ImageCard.displayName = 'ImageCard';
