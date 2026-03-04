'use client';

import React, { useState } from 'react';

import { useForm } from 'react-hook-form';

import { emailRules } from '@/utils/validation';

import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

import { forgotPassword } from '@/services/authService';

interface ForgotPasswordFormData {
  email: string;
}

export const ForgotPasswordForm: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    setError(null);
    try {
      await forgotPassword(data.email);
      setIsSubmitted(true);
    } catch (err: unknown) {
      const apiErr = err as { message?: string };
      setError(apiErr?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-[600px] mx-auto p-[clamp(24px,3vw,48px)] bg-white rounded-xl text-brand max-sm:p-6">
        <div className="text-center">
          <h1 className="text-[clamp(24px,1.9vw,34px)] font-futura-pt font-extrabold text-brand mb-4">
            Check Your Email
          </h1>
          <p className="text-[clamp(18px,1vw,20px)] font-medium font-joanna-sans text-brand">
            We&apos;ve sent a password reset link to your email address. Please check your
            inbox and follow the instructions to reset your password.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[600px] mx-auto p-[clamp(24px,3vw,48px)] bg-white rounded-xl text-brand max-sm:p-6">
      {/* Header */}
      <div className="text-center mb-[clamp(16px,2vw,32px)]">
        <h1 className="text-[clamp(24px,1.9vw,34px)] font-futura-pt font-extrabold text-brand mb-4">
          Forgot Password
        </h1>
        <p className="text-[clamp(18px,1vw,20px)] font-medium font-joanna-sans text-brand m-0">
          Enter your email address and we&apos;ll send you a link you can use to pick a
          new password.
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <Input
          label="Email"
          type="email"
          placeholder="Email address"
          error={errors.email?.message}
          disabled={isLoading}
          {...register('email', emailRules)}
          className="font-joanna-nova"
        />

        {error && <p className="text-error text-sm text-center -mt-2">{error}</p>}

        <Button type="submit" variant="primary" size="full" fullWidth loading={isLoading}>
          Reset Password
        </Button>
        <p className="text-[18px] text-center text-brand font-joanna-nova font-normal px-5">
          If you don't see an email in your inbox shortly, check your spam folder!
        </p>
      </form>
    </div>
  );
};
