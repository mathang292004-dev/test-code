'use client';

import { WelcomeSection } from '@/components/common/WelcomeSection';

import { ForgotPasswordForm } from './components/ForgotPasswordForm';

const ForgotPasswordPage = () => (
  <>
    <div className="grid grid-cols-2 h-screen pt-[75px] max-lg:grid-cols-1 max-md:h-auto max-md:min-h-screen">
      {/* Left Side - Welcome Section */}
      <WelcomeSection />

      {/* Right Side - Forgot Password Form */}
      <div className="flex items-center justify-center bg-white p-12 max-sm:p-6">
        <ForgotPasswordForm />
      </div>
    </div>
  </>
);

export default ForgotPasswordPage;
