'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import { getProducts } from '@/services/productService';
import { getCategories } from '@/services/categoryService';

export default function CategoryPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    getCategories().then((res) => {
      const cat = res.data?.find((c) => c.slug === slug);
      if (cat) {
        setCategoryName(cat.name);
        getProducts({ category: cat._id }).then((r) => setProducts(r.data || []));
      }
    });
  }, [slug]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">{categoryName || slug}</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
