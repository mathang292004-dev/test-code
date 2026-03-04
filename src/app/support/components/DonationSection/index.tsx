'use client';

import React, { memo, useCallback, useState } from 'react';

import {
  validateAmount,
  validateCardNumber,
  validateEmail,
  validateName,
} from '@/utils/validation';

import { Button } from '@/components/common/Button';

interface DonationFormData {
  name: string;
  email: string;
  amount: string;
  cardNumber: string;
}

interface DonationFormErrors {
  name?: string;
  email?: string;
  amount?: string;
  cardNumber?: string;
}

type TouchedState = Record<keyof DonationFormData, boolean>;

const INITIAL_FORM: DonationFormData = {
  name: '',
  email: '',
  amount: '',
  cardNumber: '',
};
const INITIAL_TOUCHED: TouchedState = {
  name: false,
  email: false,
  amount: false,
  cardNumber: false,
};

const validate = (data: DonationFormData): DonationFormErrors => {
  const nameError = validateName(data.name);
  const emailError = validateEmail(data.email);
  const amountError = validateAmount(data.amount);
  const cardError = validateCardNumber(data.cardNumber);
  return {
    ...(nameError && { name: nameError }),
    ...(emailError && { email: emailError }),
    ...(amountError && { amount: amountError }),
    ...(cardError && { cardNumber: cardError }),
  };
};

const getInputClass = (hasError: boolean) =>
  `h-[50px] w-full px-5 bg-white rounded-[24px] outline outline-1 ${
    hasError
      ? 'outline-error focus:outline-error'
      : 'outline-[rgba(49,49,102,0.20)] focus:outline-brand'
  } font-joanna-sans text-[15px] text-brand placeholder:text-brand/60 focus:ring-0 transition-all duration-150 font-medium`;

const labelClass = 'font-joanna-sans font-bold text-brand text-sm';

const FieldError: React.FC<{ message?: string }> = ({ message }) =>
  message ? (
    <span role="alert" className="font-joanna-sans text-xs text-error mt-0.5 pl-1">
      {message}
    </span>
  ) : null;

export const DonationSection: React.FC = memo(() => {
  const [formData, setFormData] = useState<DonationFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<DonationFormErrors>({});
  const [touched, setTouched] = useState<TouchedState>(INITIAL_TOUCHED);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      let formatted = value;

      // Card: digits only, max 16, auto-space every 4
      if (name === 'cardNumber') {
        formatted = value
          .replace(/\D/g, '')
          .slice(0, 16)
          .replace(/(.{4})/g, '$1 ')
          .trim();
      }

      // Amount: allow digits and a single decimal point only
      if (name === 'amount') {
        formatted = value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
      }

      const next = { ...formData, [name]: formatted };
      setFormData(next);

      // Re-validate in real-time only for fields already touched
      if (touched[name as keyof DonationFormData]) {
        setErrors(validate(next));
      }
    },
    [formData, touched]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors(validate(formData));
    },
    [formData]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setTouched({ name: true, email: true, amount: true, cardNumber: true });
      const validationErrors = validate(formData);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length > 0) return;
      // TODO: Implement donation submission
    },
    [formData]
  );

  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-6 bg-white shadow-[0px_7px_14px_rgba(0,0,0,0.06)] rounded-[24px] outline outline-1 outline-[#E2E8F0] flex flex-col lg:flex-row gap-[30px]">
          {/* Left: Securities info */}
          <div className="flex-1 flex flex-col gap-5">
            <h3 className="font-futura-pt font-[500] text-brand leading-[32px]">
              Looking to give using publicly traded securities or ETFs?
            </h3>
            <div className="flex flex-col gap-[10px]">
              <p className="font-joanna-sans text-brand leading-[30px]">
                Set up a{' '}
                <a
                  href="https://www.fidelitycharitable.org/open-account.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6CA08F] font-[500] hover:underline cursor-pointer"
                >
                  Fidelity Giving Account
                </a>{' '}
                or{' '}
                <a
                  href="https://www.dafgiving360.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6CA08F] font-[500] hover:underline cursor-pointer"
                >
                  Schwab Charitable Donor-Advised Fund
                </a>
                , and make a Donor-Advised Grant to The Course{' '}
                <a
                  href="https://www.dafdirect.org/DAFDirect/daflink?_dafdirect_settings=NDY1MDU1MzAzXzIxMTFfM2ExNWM3ZDUtZjZmYy00NWI5LTk4ZDktNmE4YWU2NmNhOGFj&designatedText=&amountValue="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6CA08F] font-[500] hover:underline cursor-pointer"
                >
                  using this link.
                </a>
              </p>
              <p className="font-joanna-sans text-brand leading-[30px]">
                Email priten@thinkeranalytix.org with any questions or to receive help
                with any step of the process.
              </p>
              <p className="font-joanna-sans text-brand leading-[30px]">
                Thank you for your support!
              </p>
            </div>
          </div>

          {/* Right: Donation form */}
          <div className="w-full lg:w-[537px] flex flex-col gap-6">
            <h3 className="font-futura-pt font-[500] text-brand leading-[32px]">
              Way to Give
            </h3>

            <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-5">
                {/* Name + Email row */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 flex flex-col gap-1">
                    <label htmlFor="support-name" className={labelClass}>
                      Name *
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter Name"
                      autoComplete="name"
                      className={getInputClass(!!(touched.name && errors.name))}
                    />
                    <FieldError message={touched.name ? errors.name : undefined} />
                  </div>

                  <div className="flex-1 flex flex-col gap-1">
                    <label htmlFor="support-email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter E-mail Address"
                      autoComplete="email"
                      className={getInputClass(!!(touched.email && errors.email))}
                    />
                    <FieldError message={touched.email ? errors.email : undefined} />
                  </div>
                </div>

                {/* Amount */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="support-amount" className={labelClass}>
                    Amount *
                  </label>
                  <input
                    id="support-amount"
                    type="text"
                    inputMode="decimal"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter Amount"
                    className={getInputClass(!!(touched.amount && errors.amount))}
                  />
                  <FieldError message={touched.amount ? errors.amount : undefined} />
                </div>

                {/* Credit Card */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="support-card" className={labelClass}>
                    Credit Card *
                  </label>
                  <div
                    className={`h-[50px] px-5 bg-white rounded-[24px] outline outline-1 ${
                      touched.cardNumber && errors.cardNumber
                        ? 'outline-error focus-within:outline-error'
                        : 'outline-[rgba(49,49,102,0.20)] focus-within:outline-brand'
                    } flex items-center gap-[10px] transition-all duration-150`}
                  >
                    <svg
                      width="24"
                      height="17"
                      viewBox="0 0 24 17"
                      fill="none"
                      className="shrink-0"
                      aria-hidden="true"
                    >
                      <rect
                        width="24"
                        height="17"
                        rx="2"
                        fill="#313166"
                        fillOpacity="0.9"
                      />
                      <rect y="4" width="24" height="4" fill="white" fillOpacity="0.4" />
                    </svg>
                    <input
                      id="support-card"
                      type="text"
                      inputMode="numeric"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Card Number"
                      maxLength={19}
                      autoComplete="cc-number"
                      className="flex-1 h-full font-medium bg-transparent outline-none font-joanna-sans text-[15px] text-brand placeholder:text-brand/60"
                    />
                  </div>
                  <FieldError
                    message={touched.cardNumber ? errors.cardNumber : undefined}
                  />
                </div>
              </div>

              {/* Donate Button */}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  size="full"
                  className="lg:px-[57px] md:px-[47px] sm:px-[37px] h-[46px] shadow-[0px_4px_7px_rgba(49,49,102,0.15),0px_12px_20px_rgba(49,49,102,0.02),0px_9px_22px_rgba(49,49,102,0)]"
                >
                  <span className="font-joanna-sans font-medium text-[20px] capitalize">
                    Donate
                  </span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
});

DonationSection.displayName = 'DonationSection';
