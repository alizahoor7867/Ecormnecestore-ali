'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FiFacebook,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTwitter,
} from 'react-icons/fi';
import { isAuthPage } from '@/lib/authPaths';

const shopLinks = [
  { href: '/products', label: 'All Products' },
  { href: '/category/mobile-covers', label: 'Mobile Covers' },
  { href: '/category/gimbals', label: 'Gimbals' },
  { href: '/category/microphones', label: 'Microphones' },
];

const companyLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/track', label: 'Track Order' },
  { href: '/login', label: 'My Account' },
];

export default function Footer() {
  const pathname = usePathname();

  if (isAuthPage(pathname)) return null;

  return (
    <footer className="mt-auto bg-secondary text-white">
      <div className="container-main section-padding pb-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-lg font-bold">
                M
              </span>
              <div>
                <span className="text-lg font-bold">Mobile</span>
                <span className="text-lg font-bold text-primary">Mart</span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Pakistan&apos;s trusted store for premium mobile accessories —
              covers, gimbals, mics, selfie sticks and more at honest prices.
            </p>
            <div className="mt-5 flex gap-3">
              {[FiFacebook, FiInstagram, FiTwitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-slate-300 transition hover:bg-primary hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <FiMapPin className="mt-0.5 shrink-0 text-primary" size={18} />
                Main Boulevard, Gulberg III, Lahore, Pakistan
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-primary" size={18} />
                +92 300 1234567
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="shrink-0 text-primary" size={18} />
                support@mobilemart.pk
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-main flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} MobileMart. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
