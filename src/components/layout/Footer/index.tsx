'use client';

import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/common/Button';

export const Footer = () => {
  return (
    <footer className="w-full bg-white">
      <div className="mx-auto px-8 py-5 max-sm:px-4">
        <div className="flex items-start gap-10 max-md:flex-col max-md:gap-8">
          {/* Brand */}
          <div className="flex-1 flex flex-col gap-2.5">
            <p className="font-medium font-joanna-nova text-brand">Thinker</p>
            <span className="text-brand font-[450] font-joanna-nova leading-5">
              Building habits of mind for clear thinking and productive disagreement
              through innovative technology and evidence-based pedagogy.
            </span>
          </div>

          {/* Helpful Links */}
          <div className="flex-1 flex flex-col gap-3.5 pl-[120px] max-lg:pl-10 max-md:pl-0">
            <p className="font-bold font-joanna-nova text-brand">Helpful Links</p>
            <ul className="flex flex-col gap-2.5 text-[#5A5A85] font-joanna-nova font-[450]">
              <li>
                <Link href="/support">Support</Link>
              </li>
              <li>
                <Link href="/pricing">Pricing</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Stay Updated */}
          <div className="flex-1 flex flex-col gap-3.5">
            <p className="font-bold font-joanna-nova text-brand">Stay Updated</p>
            <span className="text-[#313166E6] font-joanna-nova font-[450] leading-[22px]">
              Subscribe to our newsletter for the latest critical thinking resources.
            </span>
            <div className="flex items-start gap-2.5">
              <input
                type="email"
                id="newsletter-email"
                placeholder="Enter your email"
                className="flex-1 h-9 font-joanna-nova rounded-full border border-[#E2E8F0] px-4 pt-1 pb-1.5 text-[#313166CC] placeholder:text-[#313166CC] focus:outline-none focus:ring-2 focus:ring-brand"
              />
              <Button
                type="button"
                variant="primary"
                className="!h-9 !w-9 !min-w-0 !p-0 !rounded-full flex-shrink-0"
                aria-label="Subscribe to newsletter"
              >
                <Image
                  src="/icons/Mail.svg"
                  alt="Mail"
                  width={16}
                  height={16}
                  loading="lazy"
                />
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex justify-center items-center pt-5 max-sm:pt-4">
          <span className="font-joanna-nova font-normal text-[#313166CC] text-center">
            © 2022 Thinker. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
