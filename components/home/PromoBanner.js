import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function PromoBanner() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary-light p-8 md:p-12">
          <div className="absolute right-0 top-0 h-full w-1/3 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.08\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
          <div className="relative max-w-xl">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Summer Sale — Up to 30% Off
            </h2>
            <p className="mt-3 text-white/90">
              Limited time offers on gimbals, mics and mobile covers. Order today!
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-primary shadow-lg transition hover:bg-slate-50"
            >
              Grab Deals
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
