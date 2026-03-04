'use client';

import { useState } from 'react';

import { WelcomeSection } from '@/components/common/WelcomeSection';

import { RegisterForm } from './components/RegisterForm';

type UserType = 'student' | 'instructor';

const welcomeContent = {
  student: {
    title: 'Start Your Learning Journey',
    subtitle: 'Build strong thinking habits through guided lessons and practice.',
  },
  instructor: {
    title: 'Create Your Instructor Account',
    subtitle: 'Teach structured thinking with evidence-based tools and frameworks',
  },
};

const RegisterPage = () => {
  const [userType, setUserType] = useState<UserType>('student');

  return (
    <>
      <div className="grid grid-cols-2 h-full pt-[72px] max-lg:grid-cols-1">
        {/* Left Side - Welcome Section */}
        <WelcomeSection
          title={welcomeContent[userType].title}
          subtitle={welcomeContent[userType].subtitle}
        />

        {/* Right Side - Register Form */}
        <div className="flex items-center justify-center bg-white max-sm:p-6">
          <RegisterForm onUserTypeChange={setUserType} />
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
