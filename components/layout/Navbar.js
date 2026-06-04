'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { getCart } from '@/services/cartService';
import { isAuthPage } from '@/lib/authPaths';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Shop' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, token, logout } = useAuthStore();
  const { itemCount, setCart } = useCartStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAdminRoute = pathname?.startsWith('/admin');
  const isRiderRoute = pathname?.startsWith('/rider');

  useEffect(() => {
    if (token && user?.role === 'customer') {
      getCart()
        .then((res) => setCart(res.data))
        .catch(() => {});
    }
  }, [token, user, setCart]);

  if (isAuthPage(pathname) || isAdminRoute || isRiderRoute) return null;

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="container-main">
        <div className="flex h-16 items-center gap-4 md:h-[72px] md:gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white shadow-md">
              M
            </span>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-secondary">Mobile</span>
              <span className="text-lg font-bold text-primary">Mart</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive(link.href) ? 'nav-link-active' : 'nav-link'
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <form action="/search" className="hidden flex-1 md:flex max-w-md lg:max-w-lg">
            <div className="relative w-full">
              <input
                name="q"
                type="search"
                placeholder="Search covers, gimbals, mics..."
                className="input-field py-2.5 pl-4 pr-12 text-sm"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md bg-primary p-2 text-white hover:bg-primary-dark"
              >
                <FiSearch size={18} />
              </button>
            </div>
          </form>

          <div className="ml-auto flex items-center gap-2 md:gap-4">
            <Link
              href="/track"
              className="hidden text-sm font-medium text-slate-600 hover:text-primary xl:block"
            >
              Track Order
            </Link>

            {user?.role === 'customer' && (
              <Link
                href="/cart"
                className="relative rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 hover:text-primary"
              >
                <FiShoppingCart size={22} />
                {itemCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <div className="hidden items-center gap-3 sm:flex">
                {user.role === 'customer' && (
                  <Link
                    href="/account"
                    className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <FiUser size={18} />
                    Account
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link href="/admin" className="btn-primary py-2 text-xs">
                    Admin
                  </Link>
                )}
                {user.role === 'rider' && (
                  <Link href="/rider" className="btn-primary py-2 text-xs">
                    Deliveries
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="text-sm font-medium text-slate-500 hover:text-primary"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className="btn-primary hidden py-2 text-sm sm:inline-flex">
                Login
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-100 py-4 lg:hidden animate-fade-in">
            <form action="/search" className="mb-4 md:hidden">
              <input
                name="q"
                type="search"
                placeholder="Search products..."
                className="input-field text-sm"
              />
            </form>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-3 ${
                    isActive(link.href)
                      ? 'bg-primary/10 font-semibold text-primary'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/track"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-slate-700 hover:bg-slate-50"
              >
                Track Order
              </Link>
              {!user && (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary mx-4 mt-2 text-center"
                >
                  Login / Register
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
