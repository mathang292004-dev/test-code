import React from 'react';

import frameLogo from '@/assets/images/Frame.webp';

export interface WelcomeSectionProps {
  title?: string;
  subtitle?: string;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  title = 'Welcome Back',
  subtitle = 'Continue where you left off and sharpen your thinking skills',
}) => {
  return (
    <div
      className="h-full flex flex-col items-center justify-center p-10 isolate overflow-hidden bg-cover bg-center bg-no-repeat rounded-r-5xl max-lg:hidden"
      style={{ backgroundImage: `url(${frameLogo.src})` }}
    >
      {/* Main Content */}
      <div className="relative z-[5] flex flex-col justify-center items-center w-[568px] h-[632px] p-5 gap-2.5 isolate rounded-[30px]">
        <div className="flex flex-col justify-center gap-2 items-center w-40 h-[158px] drop-shadow-[0_8px_8px_rgba(0,0,0,0.2)]">
          <svg
            width="142"
            height="121"
            viewBox="0 0 142 121"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[141.51px] h-[121px]"
          >
            <path
              d="M59.4739 96.3911L69.7283 75.8823L82.0336 96.3911H59.4739Z"
              fill="white"
            />
            <path
              d="M41.0176 16.407V0H98.4422V16.407H79.9843L26.6614 104.595H77.9334L88.1878 121.002H0L61.5264 16.407H41.0176Z"
              fill="white"
            />
            <path
              d="M69.7309 47.1701L41.0186 96.3912H59.4765L69.7309 75.8824L96.3923 121.002H114.85L69.7309 47.1701Z"
              fill="white"
            />
            <path
              d="M84.0869 24.6105L73.8325 38.9666L123.054 121.002H141.512L84.0869 24.6105Z"
              fill="white"
            />
          </svg>
          <div className="flex flex-row justify-center font-normal font-futura-pt items-center w-40 h-8 text-[24.94px] leading-8 tracking-[-0.01em] capitalize text-white">
            <span className="font-semibold font-futura-pt text-[24.94px]">Thinker</span>
            <span className="font-normal font-futura-pt text-[24.94px]">Analytix</span>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center gap-3.5 w-[500px]">
          <h1 className="w-[500px] h-9 font-futura-pt font-semibold text-[28px] leading-9 text-center text-white m-0">
            {title}
          </h1>
          <p className="w-[450px] h-[72px] font-futura-pt font-medium text-[26px] leading-9 text-center tracking-[0.002em] text-white/95 m-0">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};
