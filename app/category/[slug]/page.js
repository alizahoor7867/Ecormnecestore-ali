'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import { getProducts } from '@/services/productService';
import { staticAllProducts, staticCategories } from '@/lib/staticCatalog';

export default function CategoryPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    const cat = staticCategories.find((c) => c.slug === slug);
    if (cat) setCategoryName(cat.name);

    const staticFiltered = staticAllProducts.filter(
      (p) => p.category?.slug === slug
    );
    setProducts(staticFiltered);

    import('@/services/categoryService').then(({ getCategories }) => {
      getCategories()
        .then((res) => {
          const fromApi = res.data?.find((c) => c.slug === slug);
          if (fromApi) {
            setCategoryName(fromApi.name);
            getProducts({ category: fromApi._id })
              .then((r) => {
                if (r.data?.length) setProducts(r.data);
              })
              .catch(() => {});
          }
        })
        .catch(() => {});
    });
  }, [slug]);

  return (
    <div className="container-main py-8">
      <h1 className="mb-2 text-2xl font-bold text-secondary md:text-3xl">
        {categoryName || slug}
      </h1>
      <p className="mb-6 text-slate-600">
        {products.length} product{products.length !== 1 ? 's' : ''}
      </p>
      {products.length === 0 ? (
        <p className="text-slate-500">No products in this category yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
