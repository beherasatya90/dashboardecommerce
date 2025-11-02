'use client';

import { ReactNode, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Cookies from 'js-cookie';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();

  const isAuthPage = pathname === '/' || pathname?.startsWith('/login');
  const isProtected = !isAuthPage; // everything except login is protected

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // const token = localStorage.getItem('auth_token');
    const token = Cookies.get("EMP_authToken")

    // If on auth page but already logged in, go to dashboard
    if (isAuthPage && token) {
      router.replace('/dashboard');
      return;
    }

    // If on protected page and not logged in, send to login
    if (isProtected && !token) {
      router.replace('/');
    }
  }, [isAuthPage, isProtected, router]);

  if (isAuthPage) {
    // Render auth pages without dashboard chrome
    return (
      <div className="min-h-screen bg-gray-50">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      {/* Main content */}
      <div className="lg:pl-64">
        <Header />
        <main className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
