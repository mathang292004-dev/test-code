'use client';

import React, { useEffect, useCallback, useRef, useState } from 'react';

import Image from 'next/image';

import { createPortal } from 'react-dom';

import type { TeamMemberProps } from '@/interfaces';

interface TeamMemberModalProps {
  member: TeamMemberProps | null;
  onClose: () => void;
}

export const TeamMemberModal: React.FC<TeamMemberModalProps> = ({ member, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl?.focus();
          }
        } else {
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl?.focus();
          }
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!member) {
      setIsVisible(false);
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    requestAnimationFrame(() => setIsVisible(true));

    const timer = setTimeout(() => {
      modalRef.current?.querySelector<HTMLElement>('button')?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
      previousFocusRef.current?.focus();
    };
  }, [member, handleKeyDown]);

  if (!member) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-modal flex items-center justify-center p-4 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} details`}
    >
      {/* Overlay — button because it is interactive (click to close) */}
      <button
        type="button"
        className="absolute inset-0 border-none bg-black/50 p-0 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close dialog"
        tabIndex={-1}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className={`relative bg-white rounded-[24px] w-full max-w-[680px] max-h-[90vh] overflow-hidden shadow-2xl transition-all duration-300 ${
          isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
        }`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand shadow-md transition-colors"
          aria-label="Close"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="#313166"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Header with brand background */}
        <div className="relative bg-gradient-to-br from-[#313166] to-[#3E3D6E] pt-8 pb-6 m-3 rounded-[24px] flex flex-col items-center overflow-hidden">
          {/* Golden circle with profile image — Figma uses a bg-removed PNG over a
              golden disc. Since our images have backgrounds, we use a golden circle
              with the image clipped inside, leaving a visible golden ring. */}
          <div className="relative w-[180px] h-[180px] rounded-full bg-[#DEB058]">
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <Image
                src={member.imageSrc}
                alt={member.name}
                fill
                className="object-cover object-top"
                sizes="160px"
              />
            </div>
          </div>
          {/* Name */}
          <h3 className="mt-3 font-futura-pt font-bold text-white text-center px-6">
            {member.name}
          </h3>
        </div>

        {/* Bio content */}
        <div className="px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto max-h-[50vh]">
          {member.bio &&
            member.bio.split('\n\n').map((paragraph, i) => (
              <p
                key={i}
                className="font-joanna-sans text-brand leading-relaxed mb-4 last:mb-0"
              >
                {paragraph}
              </p>
            ))}
        </div>
      </div>
    </div>,
    document.body
  );
};
