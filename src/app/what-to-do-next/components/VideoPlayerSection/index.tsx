'use client';

import React, { memo, useState, useRef, useCallback } from 'react';

import Image from 'next/image';

import { LikeIcon } from '@/assets/icons/dynamicIcons/LikeIcon';
import { ShareIcon } from '@/assets/icons/dynamicIcons/ShareIcon';

export interface VideoPlayerSectionProps {
  title: string;
  description: string;
  videoUrl: string;
  videoPoster?: string;
  className?: string;
}

export const VideoPlayerSection: React.FC<VideoPlayerSectionProps> = memo(
  ({ title, description, videoUrl, videoPoster, className = '' }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handlePlayPause = () => {
      if (videoRef.current) {
        if (isPlaying) {
          videoRef.current.pause();
        } else {
          videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
      }
    };

    const handleLike = useCallback(() => {
      setIsLiked((prev) => !prev);
    }, []);

    const handleShare = useCallback(() => {
      if (navigator.share) {
        navigator.share({
          title,
          text: description,
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
      }
    }, [title, description]);

    return (
      <section className={`py-12 sm:py-16 lg:py-20 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Container with white background */}
          <div className="bg-white border border-[#e2e8f0] rounded-[24px] shadow-[0px_7px_14px_0px_rgba(0,0,0,0.06)] overflow-hidden max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="relative px-6 py-8 sm:px-8 sm:py-10 lg:px-6 lg:py-[30px] text-center">
              {/* Decorative circle - purple/lavender gradient */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[122px] h-[122px] rounded-full opacity-60"
                style={{
                  background:
                    'radial-gradient(circle, rgba(147, 137, 216, 0.3) 0%, rgba(147, 137, 216, 0.1) 70%, transparent 100%)',
                }}
              />

              {/* Icon - Video/Card icon */}
              <div className="relative mb-5 inline-flex items-center justify-center w-[66px] h-[66px] bg-white border border-[rgba(255,255,255,0.1)] rounded-full shadow-[0px_6px_14px_0px_rgba(49,49,102,0.04)]">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-brand"
                >
                  <rect
                    x="2"
                    y="5"
                    width="22"
                    height="16"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M10 10L16 13L10 16V10Z" fill="currentColor" />
                </svg>
              </div>

              {/* Title and Description */}
              <div className="relative flex flex-col gap-2.5 max-w-[732px] mx-auto">
                <h2 className="font-futura-pt font-semibold text-brand leading-[28px]">
                  {title}
                </h2>
                <p className="font-joanna-sans text-brand leading-[30px] text-center">
                  {description}
                </p>
              </div>
            </div>

            {/* Video Player Section */}
            <div className="px-6 pb-0 sm:px-8 lg:px-6">
              <div
                className="relative rounded-[30px] pt-[43.424px] px-[42.572px] pb-0 h-[400px]"
                style={{
                  background: 'linear-gradient(153.82deg, #313166 7.05%, #6262CC 94.04%)',
                }}
              >
                {/* Video Container */}
                <div className="relative bg-white rounded-[30px] shadow-[4.257px_3.406px_37.634px_0px_rgba(0,0,0,0.18)] overflow-hidden pt-[25.543px] px-[22.989px] pb-[110.688px] h-[426.708px]">
                  {/* Video Player */}
                  <div className="relative aspect-video bg-gradient-to-br from-amber-400 via-orange-300 to-amber-500 rounded-[20px] overflow-hidden">
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover rounded-[20px]"
                      poster={
                        videoPoster ||
                        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop'
                      }
                      src={videoUrl}
                      onClick={handlePlayPause}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    >
                      Your browser does not support the video tag.
                    </video>

                    {/* Top Bar with Logo and Action Icons */}
                    <div className="absolute top-0 left-0 right-0 p-3 sm:p-4 md:p-6 flex items-start justify-between z-30">
                      {/* Logo */}
                      <div className="bg-white border-[0.851px] border-brand rounded-[17px] p-2 shadow-sm">
                        <Image
                          src="/icons/ThinkerAnalytix.svg"
                          alt="thinkARGUMENTS"
                          width={19}
                          height={16}
                          className="w-[19px] h-auto"
                        />
                      </div>

                      {/* Action Icons - Circular with gradient */}
                      <div className="flex flex-col gap-3 sm:gap-4">
                        <button
                          onClick={handleShare}
                          className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-[17px] shadow-md hover:scale-110 transition-transform duration-200"
                          style={{
                            background:
                              'linear-gradient(149.37deg, #313166 11.72%, #6262CC 90.82%)',
                          }}
                          aria-label="Share"
                        >
                          <ShareIcon className="w-[14px] h-[14px] text-white" />
                        </button>
                        <button
                          onClick={handleLike}
                          className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-[17px] shadow-md hover:scale-110 transition-transform duration-200 ${isLiked ? 'ring-2 ring-brand-secondary' : ''}`}
                          style={{
                            background:
                              'linear-gradient(149.37deg, #313166 11.72%, #6262CC 90.82%)',
                          }}
                          aria-label={isLiked ? 'Unlike' : 'Like'}
                          aria-pressed={isLiked}
                        >
                          <LikeIcon className="w-[15px] h-[15px] text-white" />
                        </button>
                      </div>
                    </div>

                    {/* Play Button Overlay - Golden/Yellow */}
                    {!isPlaying && (
                      <button
                        onClick={handlePlayPause}
                        className="absolute inset-0 flex items-center justify-center group z-20"
                        aria-label="Play video"
                      >
                        <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] flex items-center justify-center bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-[0px_8px_24px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-200 border-4 border-white/30">
                          <svg
                            width="28"
                            height="32"
                            viewBox="0 0 28 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="text-white ml-1"
                          >
                            <path d="M2 2L26 16L2 30V2Z" fill="currentColor" />
                          </svg>
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

VideoPlayerSection.displayName = 'VideoPlayerSection';
