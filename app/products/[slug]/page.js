'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getProductBySlug } from '@/services/productService';
import { getStaticProductBySlug } from '@/lib/staticCatalog';
import { addToCart } from '@/services/cartService';
import { formatPrice, getDisplayPrice } from '@/lib/format';
import { getProductImages } from '@/lib/productImage';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { token } = useAuthStore();
  const { setCart } = useCartStore();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductBySlug(slug)
      .then((r) => {
        setProduct(r.data);
        setActiveImage(0);
      })
      .catch(() => {
        const fallback = getStaticProductBySlug(slug);
        if (fallback) setProduct(fallback);
        else toast.error('Product not found');
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async (buyNow = false) => {
    if (!token) {
      router.push('/login');
      return;
    }
    try {
      const res = await addToCart(product._id, qty);
      setCart(res.data);
      toast.success('Added to cart');
      if (buyNow) router.push('/checkout');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    }
  };

  if (loading) return <div className="container-main py-16">Loading...</div>;
  if (!product) return <div className="container-main py-16">Product not found</div>;

  const price = getDisplayPrice(product);
  const images = getProductImages(product);

  return (
    <div className="container-main py-8 md:py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100 shadow-card">
            <Image
              src={images[activeImage]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              priority
            />
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    activeImage === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {product.brand}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-secondary md:text-3xl">
            {product.name}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">{formatPrice(price)}</span>
            {product.discountPrice > 0 && (
              <span className="text-lg text-slate-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          <p className="mt-6 leading-relaxed text-slate-600">{product.description}</p>
          <p className="mt-3 text-sm">
            <span className="font-medium text-secondary">In stock:</span>{' '}
            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
              {product.stock} units
            </span>
          </p>

          <div className="mt-6 flex items-center gap-4">
            <label className="text-sm font-medium">Quantity</label>
            <input
              type="number"
              min={1}
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="input-field w-24 py-2"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => handleAddToCart(false)} className="btn-primary">
              Add to Cart
            </button>
            <button onClick={() => handleAddToCart(true)} className="btn-outline">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
