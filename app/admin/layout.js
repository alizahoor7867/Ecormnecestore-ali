'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { useAuthStore } from '@/store/authStore';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, token } = useAuthStore();
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!isLoginPage && (!token || user?.role !== 'admin')) {
      router.push('/admin/login');
    }
  }, [token, user, router, isLoginPage]);

  if (isLoginPage) return <>{children}</>;

  return (
    <div className="flex bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
