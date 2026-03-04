'use client';

export interface ToggleOption<T extends string> {
  value: T;
  label: string;
}

export interface ToggleButtonProps<T extends string> {
  options: ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}

export const ToggleButton = <T extends string>({
  options,
  value,
  onChange,
  disabled = false,
  className = '',
}: ToggleButtonProps<T>) => {
  return (
    <div className={`inline-flex rounded-full p-1 bg-gray-100 gap-2 ${className}`}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          disabled={disabled}
          onClick={() => onChange(option.value)}
          className={`px-8 py-2 rounded-full text-base font-medium transition-all duration-200 ${
            value === option.value
              ? 'bg-brand-secondary text-brand shadow-sm'
              : 'bg-transparent text-white hover:bg-gray-200'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
