'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { passwordRules, usernameRules } from '@/utils/validation';

import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

import { useAuth } from '@/hooks/useAuth';

interface LoginFormData {
  username: string;
  password: string;
}

export const LoginForm = () => {
  const router = useRouter();
  const { login, isLoading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      toast.success('Login successful!');
      router.push('/dashboard');
    } catch (err) {
      toast.error(
        (err as { message?: string })?.message || 'Login failed. Please try again.'
      );
    }
  };

  return (
    <div className="w-full max-w-[600px] mx-auto px-12 bg-white rounded-xl text-brand max-sm:p-6">
      <div className="text-center mb-12 font-futura-pt font-extrabold">
        <h1 className="text-3xl font-bold text-brand mb-2">Log In</h1>
        {/* <p className="text-base font-semibold text-brand m-0">
          Continue your learning journey.
        </p> */}
      </div>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Email"
          type="text"
          placeholder="Email address or Username"
          error={errors.username?.message}
          disabled={isLoading}
          {...register('username', usernameRules)}
          className="font-joanna-nova"
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter Password"
          showPasswordToggle
          error={errors.password?.message}
          disabled={isLoading}
          {...register('password', passwordRules)}
          className="font-joanna-nova"
        />

        <div className="text-right -mt-1">
          <Link
            href="/forgot-password"
            className="font-semibold font-joanna-nova text-brand no-underline transition-colors duration-150 hover:text-brand-secondary"
          >
            Forgot Password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="full"
          fullWidth
          loading={isLoading}
          className="mt-4 font-joanna-nova !font-bold"
        >
          Login Now
        </Button>
      </form>

      <div className="mt-8 text-center text-brand font-joanna-nova font-medium">
        <p className="m-0">
          Don't have an account?{' '}
          <Link
            href="/register"
            className="text-brand underline font-semibold transition-colors duration-150 hover:text-brand-secondary"
          >
            Create now
          </Link>
        </p>
      </div>
    </div>
  );
};
