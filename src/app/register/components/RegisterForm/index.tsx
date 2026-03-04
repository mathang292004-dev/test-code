'use client';

import React, { useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import {
  emailRules,
  firstNameRules,
  groupCodeRules,
  institutionRules,
  lastNameRules,
  levelRules,
  passwordRules,
  userNameRules,
} from '@/utils/validation';

import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

import { useAuth } from '@/hooks/useAuth';

import { Select } from '../Select';
import { ToggleButton } from '../ToggleButton';

import type { ToggleOption } from '../ToggleButton';

type UserType = 'student' | 'instructor';

interface StudentFormData {
  firstName: string;
  lastName: string;
  userName: string;
  password: string;
  email: string;
  groupCode: string;
}

interface InstructorStep1Data {
  firstName: string;
  lastName: string;
  userName: string;
  password: string;
  email: string;
}

interface InstructorStep2Data {
  level: string;
  institution: string;
  hearAboutUs: string;
}

interface RegisterFormProps {
  onUserTypeChange?: (userType: UserType) => void;
}

const levelOptions = [
  { value: 'high-school', label: 'High School' },
  { value: 'College & University', label: 'College/University' },
];

const hearAboutUsOptions = [
  { value: 'Online ad', label: 'Online ad' },
  { value: 'Email', label: 'Email' },
  { value: 'Colleague recommendation', label: 'Colleague recommendation' },
  { value: 'Online search', label: 'Online search' },
  { value: 'Other', label: 'Other' },
];

const userTypeOptions: ToggleOption<UserType>[] = [
  { value: 'student', label: 'Student' },
  { value: 'instructor', label: 'Instructor' },
];

export const RegisterForm: React.FC<RegisterFormProps> = ({ onUserTypeChange }) => {
  const router = useRouter();
  const { register: registerUser, isLoading } = useAuth();
  const [userType, setUserType] = useState<UserType>('student');
  const [instructorStep, setInstructorStep] = useState<1 | 2>(1);
  const [instructorStep1Data, setInstructorStep1Data] =
    useState<InstructorStep1Data | null>(null);

  const studentForm = useForm<StudentFormData>();
  const instructorStep1Form = useForm<InstructorStep1Data>();
  const instructorStep2Form = useForm<InstructorStep2Data>();

  const handleUserTypeChange = (type: UserType) => {
    setUserType(type);
    setInstructorStep(1);
    onUserTypeChange?.(type);
  };

  const onStudentSubmit = async (data: StudentFormData) => {
    try {
      await registerUser({
        first_name: data.firstName,
        last_name: data.lastName,
        username: data.userName,
        password: data.password,
        email: data.email,
        group_code: data.groupCode,
        role: 'student',
      });
      toast.success('Registration successful! Please log in.');
      router.push('/login');
    } catch (err) {
      toast.error(
        (err as { message?: string })?.message || 'Registration failed. Please try again.'
      );
    }
  };

  const onInstructorStep1Submit = (data: InstructorStep1Data) => {
    setInstructorStep1Data(data);
    setInstructorStep(2);
  };

  const onInstructorStep2Submit = async (data: InstructorStep2Data) => {
    if (!instructorStep1Data) return;
    try {
      await registerUser({
        first_name: instructorStep1Data.firstName,
        last_name: instructorStep1Data.lastName,
        username: instructorStep1Data.userName,
        password: instructorStep1Data.password,
        email: instructorStep1Data.email,
        level: data.level,
        institution: data.institution,
        how_learned: data.hearAboutUs,
        role: 'teacher',
      });
      toast.success('Registration successful! Please log in.');
      router.push('/login');
    } catch (err) {
      toast.error(
        (err as { message?: string })?.message || 'Registration failed. Please try again.'
      );
    }
  };

  return (
    <div className="w-full max-w-[700px] mx-auto px-8 py-12 bg-white rounded-xl text-brand max-sm:p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-futura-pt font-extrabold text-brand mb-2">
          {userType === 'student' ? 'Register Here' : 'Register As'}
        </h1>
        {/* <p className="text-base font-futura-pt font-semibold text-brand m-0">
          Begin your journey in structured thinking.
        </p> */}
      </div>

      {/* User Type Toggle */}
      <div className="flex justify-center mb-8">
        <ToggleButton
          options={userTypeOptions}
          value={userType}
          onChange={handleUserTypeChange}
          className="!bg-[#313166] font-joanna-nova"
        />
      </div>

      {/* Step Indicator for Instructor */}
      {userType === 'instructor' && (
        <div className="flex justify-center mb-14">
          <div className="flex items-center">
            {/* Step 1 */}
            <div
              role="button"
              tabIndex={0}
              className={`relative w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 cursor-pointer ${
                instructorStep === 1 ? 'bg-brand text-white' : 'bg-brand text-white'
              }`}
              onClick={() => instructorStep === 2 && setInstructorStep(1)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (instructorStep === 2) setInstructorStep(1);
                }
              }}
            >
              1
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-joanna-nova text-brand font-normal">
                Account Details
              </span>
            </div>

            {/* Connecting line */}
            <div
              className={`w-20 h-[2px] shrink-0 ${instructorStep === 2 ? 'bg-brand' : 'bg-gray-300'}`}
            />

            {/* Step 2 */}
            <div
              className={`relative w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                instructorStep === 2 ? 'bg-brand text-white' : 'bg-gray-300 text-white'
              }`}
            >
              2
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-joanna-nova text-brand font-normal">
                Academic Details
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Student Form */}
      <form
        noValidate
        onSubmit={studentForm.handleSubmit(onStudentSubmit)}
        className={`flex flex-col gap-4 ${userType !== 'student' ? 'hidden' : ''}`}
      >
        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <Input
            label="First/Given Name*"
            placeholder="Enter First/Given Name"
            error={studentForm.formState.errors.firstName?.message}
            disabled={isLoading}
            {...studentForm.register('firstName', firstNameRules)}
            className="font-joanna-nova"
          />
          <Input
            label="Last/Family Name *"
            placeholder="Enter Last/Family Name"
            error={studentForm.formState.errors.lastName?.message}
            disabled={isLoading}
            {...studentForm.register('lastName', lastNameRules)}
            className="font-joanna-nova"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <Input
            label="User Name *"
            placeholder="Enter Username"
            error={studentForm.formState.errors.userName?.message}
            disabled={isLoading}
            {...studentForm.register('userName', userNameRules)}
            className="font-joanna-nova"
          />
          <Input
            label="Password *"
            type="password"
            placeholder="Enter a Strong Password"
            showPasswordToggle
            error={studentForm.formState.errors.password?.message}
            disabled={isLoading}
            {...studentForm.register('password', passwordRules)}
            className="font-joanna-nova"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <Input
            label="Email *"
            type="email"
            placeholder="Enter E-mail Address"
            error={studentForm.formState.errors.email?.message}
            disabled={isLoading}
            {...studentForm.register('email', emailRules)}
            className="font-joanna-nova"
          />
          <Input
            label="Group Code *"
            placeholder="Enter Group codes start with G!"
            error={studentForm.formState.errors.groupCode?.message}
            disabled={isLoading}
            {...studentForm.register('groupCode', groupCodeRules)}
            className="font-joanna-nova"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="full"
          fullWidth
          loading={isLoading}
          className="mt-4 font-joanna-nova !font-bold [&>span]:text-[18px]"
        >
          Register
        </Button>
      </form>

      {/* Instructor Form - Step 1 */}
      <form
        noValidate
        onSubmit={instructorStep1Form.handleSubmit(onInstructorStep1Submit)}
        className={`flex flex-col gap-4 ${userType !== 'instructor' || instructorStep !== 1 ? 'hidden' : ''}`}
      >
        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <Input
            label="First/Given Name*"
            placeholder="Enter First/Given Name"
            error={instructorStep1Form.formState.errors.firstName?.message}
            disabled={isLoading}
            {...instructorStep1Form.register('firstName', firstNameRules)}
            className="font-joanna-nova"
          />
          <Input
            label="Last/Family Name *"
            placeholder="Enter Last/Family Name"
            error={instructorStep1Form.formState.errors.lastName?.message}
            disabled={isLoading}
            {...instructorStep1Form.register('lastName', lastNameRules)}
            className="font-joanna-nova"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <Input
            label="User Name *"
            placeholder="Enter Username"
            error={instructorStep1Form.formState.errors.userName?.message}
            disabled={isLoading}
            {...instructorStep1Form.register('userName', userNameRules)}
            className="font-joanna-nova"
          />
          <Input
            label="Password *"
            type="password"
            placeholder="Enter a Strong Password"
            showPasswordToggle
            error={instructorStep1Form.formState.errors.password?.message}
            disabled={isLoading}
            {...instructorStep1Form.register('password', passwordRules)}
            className="font-joanna-nova"
          />
        </div>

        <Input
          label="Email *"
          type="email"
          placeholder="Enter E-mail Address"
          error={instructorStep1Form.formState.errors.email?.message}
          disabled={isLoading}
          {...instructorStep1Form.register('email', emailRules)}
          className="font-joanna-nova"
        />

        <Button
          type="submit"
          variant="primary"
          size="full"
          fullWidth
          loading={isLoading}
          className="mt-4 font-joanna-nova !font-bold [&>span]:text-[18px]"
        >
          Continue
        </Button>
      </form>

      {/* Instructor Form - Step 2 */}
      <form
        noValidate
        onSubmit={instructorStep2Form.handleSubmit(onInstructorStep2Submit)}
        className={`flex flex-col gap-4 ${userType !== 'instructor' || instructorStep !== 2 ? 'hidden' : ''}`}
      >
        <Select
          label="Level *"
          placeholder="Select the Level"
          options={levelOptions}
          error={instructorStep2Form.formState.errors.level?.message}
          disabled={isLoading}
          {...instructorStep2Form.register('level', levelRules)}
          className="font-joanna-nova"
        />

        <Input
          label="Institution *"
          placeholder="Enter Institution Name"
          error={instructorStep2Form.formState.errors.institution?.message}
          disabled={isLoading}
          {...instructorStep2Form.register('institution', institutionRules)}
          className="font-joanna-nova"
        />

        <Select
          label="How did you hear about us?"
          placeholder="Select the options"
          options={hearAboutUsOptions}
          error={instructorStep2Form.formState.errors.hearAboutUs?.message}
          disabled={isLoading}
          {...instructorStep2Form.register('hearAboutUs')}
          className="font-joanna-nova"
        />

        <Button
          type="submit"
          variant="primary"
          size="full"
          fullWidth
          loading={isLoading}
          className="mt-4 font-joanna-nova !font-bold [&>span]:text-[18px]"
        >
          Complete
        </Button>
      </form>

      {/* Footer Link */}
      <div className="mt-8 text-center text-brand font-joanna-nova">
        <p className="m-0 text-[18px]">
          Already have an account?{' '}
          <Link
            href="/login"
            className="text-brand underline text-[18px] font-semibold transition-colors duration-150 hover:text-brand-secondary"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};
