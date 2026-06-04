'use client';

import { usePathname } from 'next/navigation';
import { FiPhone, FiTruck } from 'react-icons/fi';
import { isAuthPage } from '@/lib/authPaths';

export default function TopBar() {
  const pathname = usePathname();

  if (isAuthPage(pathname)) return null;

  return (
    <div className="hidden border-b border-slate-200 bg-secondary text-white md:block">
      <div className="container-main flex items-center justify-between py-2 text-xs">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-slate-300">
            <FiPhone className="text-primary" />
            +92 300 1234567
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <FiTruck className="text-primary" />
            Free delivery on orders above Rs. 2,000
          </span>
        </div>
        <p className="text-slate-400">support@mobilemart.pk</p>
      </div>
    </div>
  );
}
