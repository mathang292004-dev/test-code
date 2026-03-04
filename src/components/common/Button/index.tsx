'use client';

import React, { ButtonHTMLAttributes, forwardRef } from 'react';

import type { ButtonVariant, ButtonSize } from '@/interfaces';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-muted text-white hover:opacity-90 active:bg-brand/70 active:scale-[0.98] shadow-inner',
  secondary:
    'bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700 active:scale-[0.98]',
  outline:
    'bg-transparent text-primary-500 border-2 border-primary-500 hover:bg-primary-50 active:bg-primary-100 active:scale-[0.98]',
  ghost:
    'bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200 active:scale-[0.98]',
  danger: 'bg-error text-white hover:bg-red-600 active:bg-red-700 active:scale-[0.98]',
  icon: 'bg-gradient-to-br from-brand to-indigo-900 text-white shadow-[0px_10px_14px_0px_rgba(49,49,102,0.16)] hover:scale-105 active:scale-95',
  tab: 'bg-brand text-white hover:bg-brand/90 active:scale-[0.98] shadow-none',
  'tab-outline':
    'bg-neutral-50 text-brand outline outline-[1.4px] outline-offset-[-1.4px] outline-brand hover:bg-brand/5 active:scale-[0.98] shadow-none',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1 text-sm rounded',
  md: 'px-4 py-2 text-base rounded-md',
  lg: 'px-6 py-3 text-lg rounded-lg',
  full: 'px-8 py-4 text-lg rounded-full',
  icon: 'h-14 w-14 sm:h-16 sm:w-16 rounded-full',
  tab: 'h-10 sm:h-11 px-4 sm:px-6 py-2 sm:py-2.5 text-base sm:text-xl rounded-full',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'relative inline-flex items-center justify-center font-medium shadow-sm outline-none transition-all duration-150 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2';
    const disabledClasses = 'disabled:opacity-50 disabled:cursor-not-allowed';
    const widthClass = fullWidth ? 'w-full' : '';
    const loadingClass = loading ? 'pointer-events-none opacity-70' : '';

    const buttonClasses = [
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      disabledClasses,
      widthClass,
      loadingClass,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        className={buttonClasses}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="block w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
          </span>
        )}

        {!loading && leftIcon && (
          <span className={`inline-flex items-center ${children ? 'mr-2' : ''}`}>
            {leftIcon}
          </span>
        )}

        {children && (
          <span className="inline-flex items-center leading-none">{children}</span>
        )}

        {!loading && rightIcon && (
          <span className={`inline-flex items-center ${children ? 'ml-2' : ''}`}>
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
