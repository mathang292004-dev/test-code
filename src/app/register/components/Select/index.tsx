'use client';

import {
  forwardRef,
  type RefObject,
  type SelectHTMLAttributes,
  useEffect,
  useRef,
  useState,
} from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      options,
      placeholder = 'Select an option',
      className = '',
      onChange,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);
    const selectRef = useRef<HTMLSelectElement | null>(null);

    // Close on click outside
    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setIsOpen(false);
        }
      };
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsOpen(false);
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
      };
    }, []);

    const handleOptionClick = (option: SelectOption) => {
      setSelectedValue(option.value);
      setIsOpen(false);

      // Update hidden select and trigger react-hook-form onChange
      if (selectRef.current) {
        const nativeSetter = Object.getOwnPropertyDescriptor(
          window.HTMLSelectElement.prototype,
          'value'
        )?.set;
        if (nativeSetter) {
          nativeSetter.call(selectRef.current, option.value);
        }
        selectRef.current.dispatchEvent(new Event('change', { bubbles: true }));
      }
    };

    const selectedLabel = options.find((o) => o.value === selectedValue)?.label;

    const triggerClasses = [
      'w-full p-4 text-base border text-left rounded-full outline-none transition-all duration-150 cursor-pointer focus-visible:ring-2 focus-visible:ring-brand',
      isOpen
        ? 'bg-white ring-[1px] ring-brand'
        : 'ring-[1px] ring-[#31316633] hover:bg-gray-100',
      error ? 'border-error ring-error/10' : '',
      props.disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : '',
      className,
    ].join(' ');

    return (
      <div className="flex flex-col gap-2 w-full" ref={containerRef}>
        {label && (
          <label
            className="text-sm font-medium text-brand font-joanna-nova"
            htmlFor={props.id || props.name}
          >
            {label}
          </label>
        )}

        {/* Hidden native select for react-hook-form */}
        <select
          ref={(el) => {
            selectRef.current = el;
            if (typeof ref === 'function') ref(el);
            else if (ref) (ref as RefObject<HTMLSelectElement | null>).current = el;
          }}
          className="sr-only"
          tabIndex={-1}
          onChange={onChange}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {/* Custom dropdown */}
        <div className="relative w-full">
          {/* Trigger */}
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            onClick={() => !props.disabled && setIsOpen(!isOpen)}
            className={triggerClasses}
          >
            <span
              className={`${selectedLabel ? 'text-brand' : 'text-gray-400'} text-[15px] font-joanna-nova`}
            >
              {selectedLabel || placeholder}
            </span>
          </button>

          {/* Chevron */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Dropdown panel */}
          {isOpen && (
            <div
              role="listbox"
              className="absolute z-50 mt-2 w-full bg-white border-2 border-brand rounded-3xl p-2 shadow-lg"
            >
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={option.value === selectedValue}
                  onClick={() => handleOptionClick(option)}
                  className={`w-full text-left px-4 py-3 text-base rounded-full transition-colors duration-150 cursor-pointer ${
                    option.value === selectedValue
                      ? 'bg-brand text-white'
                      : 'text-brand hover:bg-gray-100'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {error && <span className="text-sm text-error -mt-1">{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';
