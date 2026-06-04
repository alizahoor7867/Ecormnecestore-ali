import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiShield, FiTruck } from 'react-icons/fi';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      <div className="container-main relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-24 lg:py-28">
        <div className="animate-fade-in text-white">
          <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-light">
            New Collection 2026
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Premium Mobile
            <span className="block text-primary">Accessories</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-slate-300">
            Covers, gimbals, microphones & selfie gear — authentic products,
            fast delivery across Pakistan. Cash on delivery available.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/products" className="btn-primary gap-2">
              Shop Now
              <FiArrowRight />
            </Link>
            <Link href="/about" className="btn-outline border-white/30 text-white hover:border-primary hover:bg-primary hover:text-white">
              Learn More
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <FiTruck className="text-primary" size={20} />
              Nationwide Delivery
            </span>
            <span className="flex items-center gap-2">
              <FiShield className="text-primary" size={20} />
              Genuine Products
            </span>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative aspect-square max-w-lg mx-auto">
            <div className="absolute -inset-4 rounded-3xl bg-primary/30 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
                alt="Mobile accessories"
                width={600}
                height={600}
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-card">
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-sm text-slate-600">Happy Customers</p>
            </div>
            <div className="absolute -right-2 top-8 rounded-2xl bg-primary px-4 py-3 text-white shadow-lg">
              <p className="text-sm font-bold">Up to 30% OFF</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
