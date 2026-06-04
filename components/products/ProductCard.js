'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { formatPrice, getDisplayPrice } from '@/lib/format';
import { getProductImage } from '@/lib/productImage';

export default function ProductCard({ product }) {
  const price = getDisplayPrice(product);
  const hasDiscount =
    product.discountPrice > 0 && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group card flex flex-col overflow-hidden hover:shadow-card-hover"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <Image
          src={getProductImage(product)}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width:768px) 50vw, 25vw"
        />
        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded-lg bg-primary px-2.5 py-1 text-xs font-bold text-white shadow">
            -{discountPercent}%
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/60 to-transparent p-4 transition group-hover:translate-y-0">
          <span className="flex items-center justify-center gap-2 rounded-lg bg-white py-2 text-sm font-semibold text-secondary">
            <FiShoppingCart size={16} />
            View Product
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        {product.brand && (
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {product.brand}
          </span>
        )}
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-secondary transition group-hover:text-primary">
          {product.name}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">{formatPrice(price)}</span>
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          {product.rating > 0 && (
            <span className="flex items-center gap-0.5 text-xs font-medium text-amber-500">
              <FiStar className="fill-current" size={12} />
              {product.rating}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
