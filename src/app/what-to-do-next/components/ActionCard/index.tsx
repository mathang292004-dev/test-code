'use client';

import React, { memo } from 'react';

import { Button } from '@/components/common/Button';

export interface ActionCardProps {
  /** Card title */
  title: string;
  /** Card description text */
  description: string;
  /** Button text */
  buttonText: string;
  /** Button click handler */
  onButtonClick?: () => void;
  /** Icon component to display */
  icon?: React.ReactNode;
  /** Button left icon */
  buttonIcon?: React.ReactNode;
  /** Custom width (e.g., "300px", "50%", "full") */
  width?: string | number;
  /** Custom height (e.g., "400px", "auto") */
  height?: string | number;
  /** Additional CSS classes */
  className?: string;
  /** Button variant */
  buttonVariant?: 'primary' | 'secondary' | 'outline';
  /** Disable decorative circle */
  hideDecorativeCircle?: boolean;
}

export const ActionCard: React.FC<ActionCardProps> = memo(
  ({
    title,
    description,
    buttonText,
    onButtonClick,
    icon,
    buttonIcon,
    width = 'auto',
    height = 'auto',
    className = '',
    buttonVariant = 'primary',
    hideDecorativeCircle = false,
  }) => {
    // Convert width/height to CSS values
    const widthStyle =
      typeof width === 'number' ? `${width}px` : width === 'full' ? '100%' : width;
    const heightStyle =
      typeof height === 'number' ? `${height}px` : height === 'full' ? '100%' : height;

    return (
      <div
        className={`relative bg-white border border-[#e2e8f0] rounded-[24px] p-6 shadow-[0px_7px_14px_0px_rgba(0,0,0,0.06)] hover:shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)] transition-shadow duration-300 overflow-hidden flex flex-col ${className}`}
        style={{
          width: widthStyle,
          height: heightStyle,
        }}
      >
        {/* Decorative circle - purple/lavender gradient blur */}
        {!hideDecorativeCircle && (
          <div className="absolute left-[-19px] top-[-24px] size-[122px] pointer-events-none overflow-visible">
            <div
              className="absolute inset-[-78%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(147, 137, 216, 0.35) 0%, rgba(147, 137, 216, 0.15) 40%, rgba(147, 137, 216, 0.05) 70%, transparent 100%)',
              }}
            />
          </div>
        )}

        {/* Icon container */}
        {icon && (
          <div className="relative mb-5 inline-flex items-center justify-center w-[66px] h-[66px] bg-white border border-[rgba(255,255,255,0.1)] rounded-full shadow-[0px_6px_14px_0px_rgba(49,49,102,0.04)] self-start">
            <div className="flex items-center justify-center">{icon}</div>
          </div>
        )}

        {/* Content section - grows to fill available space */}
        <div className="relative flex flex-col gap-5 flex-1">
          {/* Text content */}
          <div className="flex flex-col gap-2.5">
            <h3 className="font-futura-pt font-semibold text-brand leading-[28px]">
              {title}
            </h3>
            <p className="font-joanna-sans text-brand leading-[30px]">{description}</p>
          </div>

          {/* Button - pushed to bottom */}
          <div className="flex flex-col items-end justify-center w-full mt-auto">
            <Button
              variant={buttonVariant}
              size="full"
              onClick={onButtonClick}
              className="w-full h-[46px] px-[30px] py-2.5 shadow-[0px_30px_25px_0px_rgba(49,49,102,0),0px_20px_23px_0px_rgba(49,49,102,0.02),0px_20px_19px_0px_rgba(49,49,102,0.08),0px_14px_14px_0px_rgba(49,49,102,0.13),0px_4px_8px_0px_rgba(49,49,102,0.15)]"
              leftIcon={buttonIcon}
            >
              <span className="font-joanna-sans font-medium text-[20px] tracking-[-0.04px]">
                {buttonText}
              </span>
            </Button>
          </div>
        </div>
      </div>
    );
  }
);

ActionCard.displayName = 'ActionCard';
