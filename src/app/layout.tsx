import './globals.scss';
import { Toaster } from 'sonner';

import ChatBot from '@/components/layout/ChatBot';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import MainContent from '@/components/layout/MainContent';

import { Providers } from './providers';

import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'Think Argument - Production Ready App',
  description:
    'Enterprise-level Next.js application with TypeScript, Redux, and Tailwind CSS',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html lang="en">
    <body>
      <Providers>
        <Header />
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <MainContent>{children}</MainContent>
        <Footer />
        {/* Help/Chat Button */}
        <ChatBot />
        <Toaster position="top-right" richColors closeButton />
      </Providers>
    </body>
  </html>
);

export default RootLayout;
