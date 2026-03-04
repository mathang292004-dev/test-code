// ─── Shared regex ─────────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ─── react-hook-form rule objects ─────────────────────────────────────────────
// No explicit RegisterOptions type — let TS infer so the generic `deps` field
// doesn't conflict with field-name-narrowed RegisterOptions<TFieldValues, TName>.

export const usernameRules = {
  required: 'Email or Username is required',
};

export const firstNameRules = {
  required: 'First name is required',
};

export const lastNameRules = {
  required: 'Last name is required',
};

export const userNameRules = {
  required: 'Username is required',
};

export const passwordRules = {
  required: 'Password is required',
  minLength: {
    value: 8,
    message: 'Password must be at least 8 characters',
  },
  pattern: {
    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])/,
    message: 'Password must include uppercase, lowercase, number, and special character',
  },
};

export const emailRules = {
  required: 'Email is required',
  pattern: {
    value: EMAIL_REGEX,
    message: 'Please enter a valid email address',
  },
};

export const groupCodeRules = {
  required: 'Group code is required',
};

export const levelRules = {
  required: 'Level is required',
};

export const institutionRules = {
  required: 'Institution is required',
};

// ─── Plain validators for custom forms (e.g. DonationSection) ─────────────────
// Each returns an error string or undefined

export const validateName = (value: string): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) return 'Name is required.';
  if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  return undefined;
};

export const validateEmail = (value: string): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) return 'Email is required.';
  if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
  return undefined;
};

export const validateAmount = (value: string): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) return 'Amount is required.';
  const num = Number(trimmed);
  if (isNaN(num) || num <= 0) return 'Enter a valid positive amount.';
  return undefined;
};

export const validateCardNumber = (value: string): string | undefined => {
  const digits = value.replace(/\s/g, '');
  if (!digits) return 'Card number is required.';
  if (!/^\d{16}$/.test(digits)) return 'Enter a valid 16-digit card number.';
  return undefined;
};
