'use client';

import React, { memo, useCallback, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SideMenu } from '@/components/layout/SideMenu';

export interface HeaderProps {
  showAuthButtons?: boolean;
}

export const Header: React.FC<HeaderProps> = memo(({ showAuthButtons = true }) => {
  const pathname = usePathname();
  const isCoverPage = pathname === '/cover';

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleOpenMenu = useCallback(() => setIsMenuOpen(true), []);
  const handleCloseMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-sticky bg-white">
        <div className="mx-auto px-8 py-4 flex items-center justify-between max-sm:px-4 max-sm:py-2">
          <div className="flex items-center gap-4 max-sm:gap-2">
            {!isCoverPage && (
              <button
                onClick={handleOpenMenu}
                className="flex items-center justify-center size-10 rounded-full cursor-pointer border-none bg-transparent transition-colors duration-150 group"
                aria-label="Open menu"
                aria-expanded={isMenuOpen}
              >
                <svg
                  width="20"
                  height="15"
                  viewBox="0 0 20 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-colors duration-150"
                >
                  <path
                    d="M18.5 0H1.5C1.102 0 0.721 0.158 0.439 0.439C0.158 0.721 0 1.102 0 1.5C0 1.898 0.158 2.279 0.439 2.561C0.721 2.842 1.102 3 1.5 3H18.5C18.898 3 19.279 2.842 19.561 2.561C19.842 2.279 20 1.898 20 1.5C20 1.102 19.842 0.721 19.561 0.439C19.279 0.158 18.898 0 18.5 0ZM15.667 6H1.5C1.102 6 0.721 6.158 0.439 6.439C0.158 6.721 0 7.102 0 7.5C0 7.898 0.158 8.279 0.439 8.561C0.721 8.842 1.102 9 1.5 9H15.667C16.065 9 16.446 8.842 16.728 8.561C17.009 8.279 17.167 7.898 17.167 7.5C17.167 7.102 17.009 6.721 16.728 6.439C16.446 6.158 16.065 6 15.667 6ZM10 12H1.5C1.102 12 0.721 12.158 0.439 12.439C0.158 12.721 0 13.102 0 13.5C0 13.898 0.158 14.279 0.439 14.561C0.721 14.842 1.102 15 1.5 15H10C10.398 15 10.779 14.842 11.061 14.561C11.342 14.279 11.5 13.898 11.5 13.5C11.5 13.102 11.342 12.721 11.061 12.439C10.779 12.158 10.398 12 10 12Z"
                    className="fill-brand group-hover:fill-brand-secondary transition-colors duration-150"
                  />
                </svg>
              </button>
            )}

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 no-underline text-gray-900 transition-opacity duration-150 hover:opacity-80"
            >
              <h1 className="md:text-[18px] sm:text-[14px] lg:text-[22px] font-semibold font-futura-pt text-brand tracking-tight whitespace-nowrap">
                {isCoverPage ? 'Thinker' : 'ThinkerU | The Course'}
              </h1>
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 max-sm:flex-1 max-sm:flex-wrap max-sm:justify-end max-sm:gap-x-1.5 max-sm:gap-y-1">
            {/* Auth Buttons */}
            {showAuthButtons && (
              <>
                <Link
                  href="/support"
                  className="px-6 py-2 text-base font-joanna-nova font-medium underline transition-all duration-150 text-brand max-sm:px-2 max-sm:py-1 max-sm:text-xs"
                >
                  Support
                </Link>
                <Link
                  href="/login"
                  className="px-6 py-2 text-base font-medium font-joanna-nova rounded-full no-underline transition-all duration-150 border-2 border-transparent bg-brand-muted text-white hover:bg-brand-muted/90 hover:-translate-y-px max-sm:px-3 max-sm:py-1"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-6 py-2 text-base font-joanna-nova font-medium rounded-full no-underline transition-all duration-150 border-t border-l border-r border-b-2 border-[#313166] bg-transparent text-gray-900 hover:bg-gray-50 hover:border-gray-400 max-sm:px-3 max-sm:py-1"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <SideMenu isOpen={isMenuOpen} onClose={handleCloseMenu} />
    </>
  );
});

Header.displayName = 'Header';
