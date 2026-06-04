import Image from 'next/image';
import Link from 'next/link';
import { getCategoryImage } from '@/lib/productImage';

export default function CategoryGrid({ categories }) {
  if (!categories?.length) return null;

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="text-center">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle mx-auto">
            Find exactly what you need for your mobile setup
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => {
            const src = getCategoryImage(cat);

            return (
              <Link
                key={cat._id}
                href={`/category/${cat.slug}`}
                className="group card overflow-hidden hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={src}
                    alt={cat.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                    sizes="20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <h3 className="absolute bottom-3 left-3 right-3 text-center text-sm font-bold text-white">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
