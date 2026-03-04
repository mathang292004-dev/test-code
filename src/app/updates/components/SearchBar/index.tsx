'use client';

import { memo, useCallback } from 'react';

import Image from 'next/image';

import SearchIcon from '@/assets/icons/SearchIcon.svg';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar = memo(
  ({
    value,
    onChange,
    placeholder = 'Search by title..',
    className = '',
  }: SearchBarProps) => {
    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
      },
      [onChange]
    );

    return (
      <div
        className={`w-full sm:w-80 lg:w-96 h-10 sm:h-11 px-1.5 bg-transparent rounded-full shadow-[inset_0px_2px_0px_0px_rgba(231,235,238,0.20)] outline outline-1 outline-offset-[-1px] outline-slate-700/60 flex items-center gap-2.5 ${className}`}
      >
        {/* Search Icon Button */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-slate-700 rounded-full flex items-center justify-center flex-shrink-0">
          <Image
            src={SearchIcon}
            alt=""
            width={16}
            height={16}
            className="w-3.5 h-3.5 sm:w-4 sm:h-4"
          />
        </div>

        {/* Input Field */}
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-base sm:text-lg font-joanna-sans text-slate-700 placeholder:text-slate-700/80 outline-none"
          aria-label="Search updates"
        />
      </div>
    );
  }
);

SearchBar.displayName = 'SearchBar';
