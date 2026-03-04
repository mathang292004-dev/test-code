'use client';

import React, { memo, useState, useCallback, useRef, useEffect } from 'react';

import Image from 'next/image';

import { toast } from 'sonner';

import { type VideoPlayerProps } from '@/app/explore-the-course/utils';
import HeartIcon from '@/assets/icons/HeartIcon.svg';
import PlayIcon from '@/assets/icons/PlayIcon.svg';
import SendIcon from '@/assets/icons/SendIcon.svg';
import ThinkerAnalytixLogo from '@/assets/icons/ThinkerAnalytixLogo.svg';

const DEFAULT_VIMEO_VIDEO_ID = '1059851162';

export const VideoPlayer: React.FC<VideoPlayerProps> = memo(
  ({ subtitle, onLike, VIMEO_VIDEO_ID }) => {
    const videoId = VIMEO_VIDEO_ID || DEFAULT_VIMEO_VIDEO_ID;
    const [isLiked, setIsLiked] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showSharePopup, setShowSharePopup] = useState(false);
    const sharePopupRef = useRef<HTMLDivElement>(null);

    const vimeoUrl = `https://vimeo.com/${videoId}`;

    // Close share popup on outside click
    useEffect(() => {
      if (!showSharePopup) return;
      const handleClickOutside = (e: MouseEvent) => {
        if (sharePopupRef.current && !sharePopupRef.current.contains(e.target as Node)) {
          setShowSharePopup(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showSharePopup]);

    const handleLike = useCallback(() => {
      setIsLiked((prev) => {
        if (!prev) {
          // Only open Vimeo login popup when liking (not un-liking)
          const width = 500;
          const height = 600;
          const left = (window.screen.width - width) / 2;
          const top = (window.screen.height - height) / 2;
          window.open(
            `https://vimeo.com/log_in?clip_id=${videoId}&context=like&fe=li&fl=pl&iframe=1&player=1`,
            'vimeo-like',
            `width=${width},height=${height},left=${left},top=${top},noopener,noreferrer`
          );
        }
        return !prev;
      });
      onLike?.();
    }, [videoId, onLike]);

    const handleShareToggle = useCallback(() => {
      setShowSharePopup((prev) => !prev);
    }, []);

    const handleCopyLink = useCallback(() => {
      const copyToClipboard = async () => {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(vimeoUrl);
          } else {
            // Fallback for non-secure contexts or older browsers
            const textArea = document.createElement('textarea');
            textArea.value = vimeoUrl;
            textArea.style.position = 'fixed';
            textArea.style.left = '-9999px';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
          }
          toast.success('Link copied to clipboard!');
          setShowSharePopup(false);
        } catch {
          toast.error('Unable to copy link.');
        }
      };
      copyToClipboard();
    }, [vimeoUrl]);

    const handleShareFacebook = useCallback(() => {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(vimeoUrl)}`,
        '_blank',
        'noopener,noreferrer,width=600,height=400'
      );
      setShowSharePopup(false);
    }, [vimeoUrl]);

    const handleShareTwitter = useCallback(() => {
      window.open(
        `https://x.com/intent/tweet?url=${encodeURIComponent(vimeoUrl)}&text=${encodeURIComponent(subtitle)}`,
        '_blank',
        'noopener,noreferrer,width=600,height=400'
      );
      setShowSharePopup(false);
    }, [vimeoUrl, subtitle]);

    const handleShareEmail = useCallback(() => {
      window.location.href = `mailto:?subject=${encodeURIComponent(subtitle)}&body=${encodeURIComponent(vimeoUrl)}`;
      setShowSharePopup(false);
    }, [vimeoUrl, subtitle]);

    const handlePlay = useCallback(() => {
      setIsPlaying(true);
    }, []);

    return (
      <div className="relative w-full max-w-5xl mx-auto">
        <div className="mb-5 relative">
          {/* Gradient background - fixed height, positioned behind content */}
          <div
            className={`absolute inset-x-0 top-0 rounded-[20px] sm:rounded-[30px] ${isPlaying ? 'h-[200px] sm:h-[350px] md:h-[450px] lg:h-[530px]' : 'h-[200px] sm:h-[350px] md:h-[450px] lg:h-[450px]'}`}
            style={{
              backgroundImage:
                'linear-gradient(154.17deg, #313166 7.05%, #6262cc 94.04%)',
            }}
          />
          {/* Content wrapper - determines actual layout height */}
          <div className="relative pt-[20px] sm:pt-[30px] md:pt-[50px] lg:pt-[51px] px-[8px] sm:px-[20px] md:px-[35px] lg:px-[50px]">
            <div
              className={`
                relative rounded-[20px] sm:rounded-[30px]
                shadow-[0px_5px_41px_0px_rgba(0,0,0,0.1),5px_4px_44.2px_0px_rgba(0,0,0,0.18)]
                overflow-hidden
                ${isPlaying ? 'aspect-video bg-black' : 'h-[220px] sm:h-[380px] md:h-[400px] lg:h-[500px] bg-white'}
              `}
            >
              {isPlaying ? (
                <iframe
                  src={`https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0`}
                  className="absolute inset-0 w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title="Educators Video"
                />
              ) : (
                <div className="flex flex-col h-full px-[10px] sm:px-[27px] pt-[10px] sm:pt-[30px] pb-[30px] sm:pb-[130px]">
                  <div className="flex justify-between items-start w-full mb-0 sm:mb-1.5">
                    <div className="bg-white border border-brand rounded-full p-1 sm:p-[8.744px] size-[28px] sm:size-[39.585px] flex items-center justify-center">
                      <Image
                        src={ThinkerAnalytixLogo}
                        alt="ThinkerAnalytix"
                        width={22}
                        height={19}
                        className="object-contain"
                      />
                    </div>

                    <div className="relative flex flex-col gap-2 sm:gap-[21px]">
                      <button
                        onClick={handleLike}
                        className={`
                        size-[28px] sm:size-[39.585px] rounded-full sm:rounded-[19.793px] p-1 sm:p-[8.744px]
                        flex items-center justify-center
                        hover:opacity-90 transition-opacity
                        ${isLiked ? 'ring-2 ring-brand-secondary' : ''}
                      `}
                        style={{
                          backgroundImage:
                            'linear-gradient(149.37deg, #313166 11.72%, #6262cc 90.82%)',
                        }}
                        aria-label={isLiked ? 'Unlike video' : 'Like video'}
                        aria-pressed={isLiked}
                      >
                        <Image src={HeartIcon} alt="" width={18} height={16} />
                      </button>

                      <button
                        onClick={handleShareToggle}
                        className="
                        size-[28px] sm:size-[39.585px] rounded-full sm:rounded-[19.793px] p-1 sm:p-[8.744px]
                        flex items-center justify-center
                        hover:opacity-90 transition-opacity
                      "
                        style={{
                          backgroundImage:
                            'linear-gradient(149.37deg, #313166 11.72%, #6262cc 90.82%)',
                        }}
                        aria-label="Share video"
                      >
                        <Image src={SendIcon} alt="" width={18} height={18} />
                      </button>

                      {/* Share popup - Vimeo style */}
                      {showSharePopup && (
                        <div
                          ref={sharePopupRef}
                          className="absolute top-0 right-[calc(100%+8px)] sm:right-[calc(100%+12px)] bg-[#1a1a2e] rounded-lg shadow-xl p-3 sm:p-4 w-[220px] sm:w-[260px] z-20"
                        >
                          <p className="text-white text-xs sm:text-sm font-semibold mb-2 sm:mb-3">
                            Share this video
                          </p>

                          <div
                            className="flex items-center bg-[#2a2a4a] rounded-md px-2 sm:px-3 py-1.5 sm:py-2 mb-2 sm:mb-3 cursor-pointer hover:bg-[#3a3a5a] transition-colors"
                            onClick={handleCopyLink}
                          >
                            <span className="text-gray-300 text-[10px] sm:text-xs truncate flex-1">
                              {vimeoUrl}
                            </span>
                            <span className="text-white text-[10px] sm:text-xs font-medium ml-2 shrink-0">
                              Copy
                            </span>
                          </div>

                          <div className="flex gap-2 sm:gap-3">
                            <button
                              onClick={handleShareFacebook}
                              className="flex items-center justify-center size-8 sm:size-9 rounded-full bg-[#1877F2] hover:opacity-90 transition-opacity"
                              aria-label="Share on Facebook"
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="white"
                              >
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                              </svg>
                            </button>

                            <button
                              onClick={handleShareTwitter}
                              className="flex items-center justify-center size-8 sm:size-9 rounded-full bg-black hover:opacity-90 transition-opacity"
                              aria-label="Share on X"
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="white"
                              >
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                              </svg>
                            </button>

                            <button
                              onClick={handleShareEmail}
                              className="flex items-center justify-center size-8 sm:size-9 rounded-full bg-[#555] hover:opacity-90 transition-opacity"
                              aria-label="Share via Email"
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center flex-1 relative">
                    <Image
                      src={ThinkerAnalytixLogo}
                      alt="ThinkerAnalytix"
                      width={233}
                      height={198}
                      className="object-contain w-[100px] sm:w-[180px] md:w-[180px] h-auto"
                    />

                    <button
                      onClick={handlePlay}
                      className="
                      absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      hover:scale-110 transition-transform duration-200
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary
                    "
                      aria-label="Play video"
                    >
                      <Image
                        src={PlayIcon}
                        alt="play"
                        width={200}
                        height={200}
                        className="w-[80px] sm:w-[80px] md:w-[150px] h-auto drop-shadow-[0_0_50px_rgba(0,0,0,0.7)]"
                      />
                    </button>

                    <p className="font-joanna-sans text-brand text-center capitalize mt-2 font-bold">
                      {subtitle}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

VideoPlayer.displayName = 'VideoPlayer';
