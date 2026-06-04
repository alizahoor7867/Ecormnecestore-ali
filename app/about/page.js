import Image from 'next/image';
import Link from 'next/link';
import PageBanner from '@/components/layout/PageBanner';
import { FiAward, FiHeart, FiTarget, FiUsers } from 'react-icons/fi';

export const metadata = {
  title: 'About Us | MobileMart',
  description: 'Learn about MobileMart — Pakistan trusted mobile accessories store.',
};

const values = [
  {
    icon: FiTarget,
    title: 'Our Mission',
    text: 'To make premium mobile accessories affordable and accessible to every Pakistani, with honest pricing and reliable service.',
  },
  {
    icon: FiHeart,
    title: 'Customer First',
    text: 'Every order matters. We focus on quality products, clear communication, and support that actually helps.',
  },
  {
    icon: FiAward,
    title: 'Quality Promise',
    text: 'We source genuine accessories — from durable covers to pro-grade gimbals and microphones.',
  },
  {
    icon: FiUsers,
    title: 'Growing Community',
    text: 'Content creators, students, and everyday users trust us for their mobile gear needs.',
  },
];

const stats = [
  { value: '500+', label: 'Happy Customers' },
  { value: '100+', label: 'Products' },
  { value: '5', label: 'Categories' },
  { value: '24/7', label: 'Support' },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About MobileMart"
        subtitle="Your trusted partner for mobile accessories across Pakistan since 2024"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="section-padding">
        <div className="container-main">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
                alt="Our team at MobileMart"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Who We Are
              </span>
              <h2 className="mt-2 text-3xl font-bold text-secondary">
                Pakistan&apos;s Home for Mobile Accessories
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                MobileMart started with a simple idea: everyone deserves access to
                quality mobile gear — phone covers, selfie sticks, gimbals,
                microphones, and cables — without overpaying or waiting weeks for
                delivery.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                Today we serve customers from Lahore to Karachi and beyond, with
                cash on delivery, order tracking, and a team that cares about your
                experience from click to doorstep.
              </p>
              <Link href="/products" className="btn-primary mt-8">
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-12">
        <div className="container-main">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-6 text-center">
                <p className="text-3xl font-bold text-primary">{s.value}</p>
                <p className="mt-1 text-sm text-slate-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="text-center">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle mx-auto">
              What drives everything we do at MobileMart
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card p-6 text-center hover:shadow-card-hover">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <v.icon size={26} />
                </div>
                <h3 className="mt-4 font-semibold text-secondary">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="container-main text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Have questions? We&apos;d love to hear from you.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-400">
            Reach out anytime — our team is ready to help with orders, products, or partnerships.
          </p>
          <Link href="/contact" className="btn-primary mt-8">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
