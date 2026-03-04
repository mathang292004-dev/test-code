'use client';

import { memo, useCallback, useMemo } from 'react';

import Image from 'next/image';

import NextIcon from '@/assets/icons/Next.svg';
import PrevIcon from '@/assets/icons/Prev.svg';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

// Generate visible page numbers with ellipsis
const getVisiblePages = (
  currentPage: number,
  totalPages: number
): (number | 'ellipsis')[] => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | 'ellipsis')[] = [1, 2];

  if (currentPage <= 3) {
    pages.push('ellipsis', totalPages - 1, totalPages);
  } else if (currentPage >= totalPages - 2) {
    pages.push('ellipsis', totalPages - 1, totalPages);
  } else {
    pages.push('ellipsis', currentPage, 'ellipsis', totalPages - 1, totalPages);
  }

  // Remove duplicates while preserving order
  return pages.filter(
    (page, index, arr) => page === 'ellipsis' || arr.indexOf(page) === index
  );
};

// Format page number with leading zero
const formatPageNumber = (page: number): string => (page < 10 ? `0${page}` : `${page}`);

export const Pagination = memo(
  ({ currentPage, totalPages, onPageChange, className = '' }: PaginationProps) => {
    const visiblePages = useMemo(
      () => getVisiblePages(currentPage, totalPages),
      [currentPage, totalPages]
    );

    const handlePrevious = useCallback(() => {
      if (currentPage > 1) {
        onPageChange(currentPage - 1);
      }
    }, [currentPage, onPageChange]);

    const handleNext = useCallback(() => {
      if (currentPage < totalPages) {
        onPageChange(currentPage + 1);
      }
    }, [currentPage, totalPages, onPageChange]);

    const createPageClickHandler = useCallback(
      (page: number) => () => onPageChange(page),
      [onPageChange]
    );

    if (totalPages <= 1) return null;

    return (
      <nav
        className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`}
        aria-label="Pagination"
      >
        {/* Previous Button */}
        <button
          type="button"
          onClick={handlePrevious}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="w-9 h-9 sm:w-10 sm:h-10 p-0 bg-white rounded-lg sm:rounded-[10px] outline outline-[1.27px] outline-offset-[-1.27px] outline-zinc-100 hover:bg-gray-50 inline-flex items-center justify-center transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Image
            src={PrevIcon}
            alt=""
            width={20}
            height={20}
            className="w-4 h-4 sm:w-5 sm:h-5"
          />
        </button>

        {/* Page Numbers */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {visiblePages.map((page, index) => {
            if (page === 'ellipsis') {
              return (
                <div
                  key={`ellipsis-${index}`}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-brand font-joanna-sans">...</span>
                </div>
              );
            }

            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={createPageClickHandler(page)}
                aria-label={`Page ${page}`}
                aria-current={isActive ? 'page' : undefined}
                className={`w-9 h-9 sm:w-10 sm:h-10 p-0 rounded-lg sm:rounded-[10px] inline-flex items-center justify-center transition-all duration-150 ${
                  isActive
                    ? 'bg-brand text-white hover:bg-slate-600'
                    : 'bg-white text-brand outline outline-[1.27px] outline-offset-[-1.27px] outline-zinc-100 hover:bg-gray-50'
                }`}
              >
                <span className="text-sm sm:text-base font-joanna-sans">
                  {formatPageNumber(page)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={handleNext}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="w-9 h-9 sm:w-10 sm:h-10 p-0 bg-white rounded-lg sm:rounded-[10px] outline outline-[1.27px] outline-offset-[-1.27px] outline-zinc-100 hover:bg-gray-50 inline-flex items-center justify-center transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Image
            src={NextIcon}
            alt=""
            width={20}
            height={20}
            className="w-4 h-4 sm:w-5 sm:h-5"
          />
        </button>
      </nav>
    );
  }
);

Pagination.displayName = 'Pagination';
