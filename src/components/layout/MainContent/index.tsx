'use client';

import { usePathname } from 'next/navigation';

const AUTH_ROUTES = ['/login'];

const MainContent = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isAuthPage = AUTH_ROUTES.includes(pathname);

  return (
    <main id="main-content" className={isAuthPage ? 'h-screen' : 'h-full'}>
      {children}
    </main>
  );
};

export default MainContent;
