'use client';

import React, { useRef, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { Provider } from 'react-redux';

import { makeStore, AppStore } from '@/store';

import { hydrateAuth } from '@/store/authSlice';

import { setNavigate } from '@/services/interceptors';

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  const storeRef = useRef<AppStore | undefined>(undefined);
  const router = useRouter();

  if (!storeRef.current) {
    storeRef.current = makeStore();
    storeRef.current.dispatch(hydrateAuth());
  }

  useEffect(() => {
    setNavigate((path) => router.push(path));
    return () => setNavigate(null);
  }, [router]);

  return <Provider store={storeRef.current}>{children}</Provider>;
};
