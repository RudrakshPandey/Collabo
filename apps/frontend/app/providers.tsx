'use client';

import { SessionProvider } from 'next-auth/react';
import { useEffect } from 'react';
import { useUIStore } from '@/store/uiStore';

function ThemeWatcher() {
  const theme = useUIStore((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      // system
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      root.classList.toggle('dark', mq.matches);
    }
  }, [theme]);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeWatcher />
      {children}
    </SessionProvider>
  );
}
