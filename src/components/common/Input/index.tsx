'use client';

import { forwardRef, useState, InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  showPasswordToggle?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, error, type = 'text', showPasswordToggle = false, className = '', ...props },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputType = showPasswordToggle && showPassword ? 'text' : type;

    const inputClasses = [
      'w-full p-4 text-base border-gray-300 text-brand bg-gray-50 border rounded-full outline-none transition-all duration-150',
      'placeholder:text-gray-400',
      'hover:bg-gray-100',
      'focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand',
      'disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60',
      error ? 'border-error focus:ring-error' : '',
      className,
    ].join(' ');

    return (
      <div className="flex flex-col gap-2 w-full">
        {label && (
          <label
            className="text-sm font-medium font-joanna-nova text-brand"
            htmlFor={props.id || props.name}
          >
            {label}
          </label>
        )}

        <div className="relative w-full">
          <input ref={ref} type={inputType} className={inputClasses} {...props} />

          {showPasswordToggle && type === 'password' && (
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-gray-500 p-1 flex items-center justify-center rounded transition-all duration-150 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 border-gray-300"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    fill="currentColor"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 3L21 21M10.5 10.677A2 2 0 1013.5 13.677M6.71 6.71C4.49 8.1 3 10.667 3 12C3 16 7.333 19 12 19C13.488 19 14.866 18.565 16.05 17.83M9 5.207C9.973 5.065 10.973 5 12 5C16.667 5 21 8 21 12C21 13.069 20.497 14.244 19.658 15.337"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          )}
        </div>

        {error && (
          <span className="text-sm text-error -mt-1 font-joanna-nova">{error}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
