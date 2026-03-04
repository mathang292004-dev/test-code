'use client';

import { WelcomeSection } from '@/components/common/WelcomeSection';

import { LoginForm } from './components/LoginForm';

const LoginPage = () => (
  <>
    <div className="grid grid-cols-2 h-full pt-[75px] max-lg:grid-cols-1">
      {/* Left Side - Welcome Section */}
      <WelcomeSection />

      {/* Right Side - Login Form */}
      <div className="flex items-center justify-center bg-white max-sm:p-6">
        <LoginForm />
      </div>
    </div>
  </>
);

export default LoginPage;
