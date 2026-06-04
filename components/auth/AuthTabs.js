'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AuthTabs() {
  const pathname = usePathname();
  const isLogin = pathname === '/login';

  return (
    <div className="mb-8 flex rounded-xl bg-slate-100 p-1">
      <Link
        href="/login"
        className={`flex-1 rounded-lg py-2.5 text-center text-sm font-semibold transition ${
          isLogin
            ? 'bg-white text-primary shadow-sm'
            : 'text-slate-600 hover:text-secondary'
        }`}
      >
        Sign In
      </Link>
      <Link
        href="/register"
        className={`flex-1 rounded-lg py-2.5 text-center text-sm font-semibold transition ${
          !isLogin
            ? 'bg-white text-primary shadow-sm'
            : 'text-slate-600 hover:text-secondary'
        }`}
      >
        Register
      </Link>
    </div>
  );
}
