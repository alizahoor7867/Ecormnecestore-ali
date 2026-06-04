import Link from 'next/link';
import ProductCard from '@/components/products/ProductCard';
import HeroSection from '@/components/home/HeroSection';
import FeaturesBar from '@/components/home/FeaturesBar';
import CategoryGrid from '@/components/home/CategoryGrid';
import PromoBanner from '@/components/home/PromoBanner';
import Testimonials from '@/components/home/Testimonials';
import SectionHeader from '@/components/ui/SectionHeader';
import { getFeaturedProducts, getLatestProducts } from '@/services/productService';
import { getCategories } from '@/services/categoryService';
import {
  staticCategories,
  staticFeatured,
  staticLatest,
} from '@/lib/staticCatalog';

export default async function HomePage() {
  let featured = [];
  let latest = [];
  let categories = [];

  try {
    const [f, l, c] = await Promise.all([
      getFeaturedProducts(),
      getLatestProducts(),
      getCategories(),
    ]);
    featured = f.data?.length ? f.data : [];
    latest = l.data?.length ? l.data : [];
    categories = c.data?.length ? c.data : [];
  } catch {
    // API offline — use static catalog with local images
  }

  if (!categories.length) categories = staticCategories;
  if (!featured.length) featured = staticFeatured;
  if (!latest.length) latest = staticLatest;

  return (
    <>
      <HeroSection />
      <FeaturesBar />
      <CategoryGrid categories={categories} />

      {featured.length > 0 && (
        <section className="section-padding bg-slate-50">
          <div className="container-main">
            <SectionHeader
              title="Featured Products"
              subtitle="Hand-picked bestsellers loved by our customers"
              linkHref="/products"
            />
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <PromoBanner />

      {latest.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-main">
            <SectionHeader
              title="Latest Arrivals"
              subtitle="Fresh stock just landed — grab yours before they sell out"
              linkHref="/products"
            />
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {latest.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Testimonials />

      <section className="section-padding bg-secondary">
        <div className="container-main text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Ready to upgrade your mobile gear?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Join thousands of happy customers. Free support, fast shipping, and
            secure checkout.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn-primary">
              Start Shopping
            </Link>
            <Link href="/contact" className="btn-outline border-slate-500 text-white hover:border-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
