import Image from 'next/image';
import Link from 'next/link';
import { FiShoppingBag, FiTruck, FiShield, FiAward } from 'react-icons/fi';
import AuthTabs from './AuthTabs';

const perks = [
  { icon: FiShoppingBag, text: 'Member-only deals & offers' },
  { icon: FiTruck, text: 'Live order tracking' },
  { icon: FiShield, text: 'Safe COD & secure checkout' },
  { icon: FiAward, text: '500+ happy customers' },
];

export default function AuthLayout({ title, subtitle, children, footer, showTabs = true }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-orange-50">
      {/* Minimal top bar */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="container-main flex h-16 items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white shadow-md">
              M
            </span>
            <span className="text-lg font-bold text-secondary">
              Mobile<span className="text-primary">Mart</span>
            </span>
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-slate-600 transition hover:text-primary"
          >
            Continue shopping →
          </Link>
        </div>
      </header>

      <div className="container-main py-8 md:py-12 lg:py-16">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] lg:grid lg:min-h-[680px] lg:grid-cols-[1.05fr_1fr]">
          {/* Brand panel */}
          <div className="relative hidden overflow-hidden bg-secondary lg:flex lg:flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-secondary" />
            <div className="absolute -left-10 top-20 h-40 w-40 rounded-full bg-primary/40 blur-3xl" />
            <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-orange-400/20 blur-3xl" />

            <div className="relative flex flex-1 flex-col justify-between p-10 xl:p-12">
              <div>
                <span className="inline-block rounded-full bg-primary/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-light">
                  Welcome to MobileMart
                </span>
                <h2 className="mt-6 text-3xl font-bold leading-tight text-white xl:text-4xl">
                  Shop smarter.
                  <span className="block text-primary">Delivered faster.</span>
                </h2>
                <p className="mt-4 max-w-md text-slate-300 leading-relaxed">
                  Mobile covers, gimbals, microphones & accessories — best prices
                  with cash on delivery across Pakistan.
                </p>
              </div>

              <ul className="my-8 space-y-3">
                {perks.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-200 backdrop-blur-sm"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                      <item.icon size={18} />
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>

              <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <div className="relative aspect-[2/1]">
                  <Image
                    src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80"
                    alt="Mobile accessories"
                    fill
                    className="object-cover"
                    sizes="40vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-sm font-semibold text-white">Free delivery</p>
                    <p className="text-xs text-slate-300">On orders above Rs. 2,000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form panel */}
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:px-12 lg:px-14 xl:px-16">
            {showTabs && <AuthTabs />}

            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-secondary sm:text-3xl">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="max-w-md">{children}</div>

            {footer && (
              <div className="mt-8 max-w-md border-t border-slate-100 pt-6">{footer}</div>
            )}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} MobileMart ·{' '}
          <Link href="/contact" className="hover:text-primary">
            Help Center
          </Link>
        </p>
      </div>
    </div>
  );
}
