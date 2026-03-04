'use client';

import { memo, useState, useCallback, useEffect, useRef } from 'react';

import axios from 'axios';

import { UPDATES_PAGINATION } from '@/app/updates/utils';

import { getUpdates } from '@/services/updatesService';

import { FilterTabs } from '../FilterTabs';
import { Pagination } from '../Pagination';
import { SearchBar } from '../SearchBar';
import { UpdateCard } from '../UpdateCard';

import type { UpdateCategory, FilterTab, UpdateCardData } from '@/app/updates/utils';
import type { GetUpdatesParams } from '@/interfaces';

export interface UpdatesSectionProps {
  tabs: FilterTab[];
  className?: string;
}

export const UpdatesSection = memo(({ tabs, className = '' }: UpdatesSectionProps) => {
  const [activeTab, setActiveTab] = useState<UpdateCategory>('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [updates, setUpdates] = useState<UpdateCardData[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const fetchUpdates = useCallback(
    async (tab: UpdateCategory, search: string, page: number) => {
      // Cancel any in-flight request to prevent stale responses
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);
      setError(null);

      const params: GetUpdatesParams = {
        limit: UPDATES_PAGINATION.ITEMS_PER_PAGE,
        offset: (page - 1) * UPDATES_PAGINATION.ITEMS_PER_PAGE,
      };

      if (tab !== 'all') {
        params.type = tab as GetUpdatesParams['type'];
      }

      if (search.trim()) {
        params.search = search.trim();
      }

      try {
        const response = await getUpdates(params, controller.signal);

        const mapped: UpdateCardData[] = response.items.map((item) => ({
          id: String(item.id),
          category: (['news', 'podcast', 'event'].includes(item.type)
            ? item.type
            : 'news') as Exclude<UpdateCategory, 'all'>,
          image:
            [item.image?.large, item.image?.medium, item.image?.full].find(
              (url) => url && new URL(url, 'https://x').hostname !== 'via.placeholder.com'
            ) || '',
          author: item.author?.name || '',
          date: item.formatted_date,
          title: item.title,
          description: item.excerpt,
          linkText: item.cta_text || 'Read More',
          linkHref: item.link,
        }));

        setUpdates(mapped);
        setTotalPages(response.pagination.total_pages);
      } catch (err) {
        // Ignore aborted requests — a newer request is already in-flight
        if (axios.isCancel(err)) return;
        setError(err instanceof Error ? err.message : 'Failed to load updates');
        setUpdates([]);
        setTotalPages(1);
      } finally {
        // Only clear loading for the active (non-aborted) request
        if (abortControllerRef.current === controller) {
          setIsLoading(false);
        }
      }
    },
    []
  );

  // Fetch updates whenever filters or page change
  useEffect(() => {
    fetchUpdates(activeTab, searchQuery, currentPage);
  }, [activeTab, searchQuery, currentPage, fetchUpdates]);

  // Cleanup debounce timer and abort in-flight request on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, []);

  // Handlers
  const handleTabChange = useCallback((tab: UpdateCategory) => {
    setActiveTab(tab);
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchInput(value);
    // Debounce search to avoid excessive API calls
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearchQuery(value);
      setCurrentPage(1);
    }, 400);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleClearFilters = useCallback(() => {
    setActiveTab('all');
    setSearchInput('');
    setSearchQuery('');
    setCurrentPage(1);
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-20 ${className}`}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8 sm:gap-10">
        {/* Filter Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterTabs tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
          <SearchBar
            value={searchInput}
            onChange={handleSearchChange}
            placeholder="Search by title.."
          />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-16 sm:py-20">
            <div className="w-8 h-8 border-4 border-brand/20 border-t-brand rounded-full animate-spin" />
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-16 sm:py-20">
            <p className="text-error font-joanna-sans text-center">{error}</p>
            <button
              type="button"
              onClick={() => fetchUpdates(activeTab, searchQuery, currentPage)}
              className="mt-4 text-brand-secondary hover:underline font-medium"
            >
              Try again
            </button>
          </div>
        )}

        {/* Updates Grid */}
        {!isLoading && !error && updates.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {updates.map((update) => (
              <UpdateCard key={update.id} {...update} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && updates.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 sm:py-20">
            <p className="text-slate-500 font-joanna-sans text-center">
              No updates found matching your criteria.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-4 text-brand-secondary hover:underline font-medium"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </section>
  );
});

UpdatesSection.displayName = 'UpdatesSection';
