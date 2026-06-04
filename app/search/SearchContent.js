'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import { getProducts } from '@/services/productService';
import { staticAllProducts } from '@/lib/staticCatalog';

export default function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!q) {
      setProducts([]);
      return;
    }
    const qLower = q.toLowerCase();
    const local = staticAllProducts.filter((p) =>
      p.name.toLowerCase().includes(qLower)
    );
    setProducts(local);
    getProducts({ search: q })
      .then((r) => {
        if (r.data?.length) setProducts(r.data);
      })
      .catch(() => {});
  }, [q]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">
        Search results for &quot;{q}&quot;
      </h1>
      {products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
