'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import { getProducts } from '@/services/productService';
import { getCategories } from '@/services/categoryService';
import { staticAllProducts, staticCategories } from '@/lib/staticCatalog';

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    sort: '',
    search: searchParams.get('search') || '',
  });

  const filterStatic = (list, params) => {
    let out = [...list];
    if (params.category) {
      out = out.filter(
        (p) => p.category?.slug === params.category || p.category === params.category
      );
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      out = out.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (params.minPrice) {
      out = out.filter((p) => (p.discountPrice || p.price) >= Number(params.minPrice));
    }
    if (params.maxPrice) {
      out = out.filter((p) => (p.discountPrice || p.price) <= Number(params.maxPrice));
    }
    return out;
  };

  useEffect(() => {
    getCategories()
      .then((r) => setCategories(r.data?.length ? r.data : staticCategories))
      .catch(() => setCategories(staticCategories));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v)
    );
    getProducts(params)
      .then((r) => {
        const list = r.data?.length ? r.data : staticAllProducts;
        setProducts(filterStatic(list, params));
      })
      .catch(() => setProducts(filterStatic(staticAllProducts, params)))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <>
      <div className="border-b border-slate-200 bg-white py-8">
        <div className="container-main">
          <h1 className="text-2xl font-bold text-secondary md:text-3xl">Shop All Products</h1>
          <p className="mt-1 text-slate-600">Browse our full collection of mobile accessories</p>
        </div>
      </div>
    <div className="container-main flex gap-6 py-8">
      <aside className="hidden w-56 shrink-0 md:block">
        <div className="card p-4">
          <h3 className="mb-4 font-bold text-secondary">Filters</h3>
          <label className="mb-2 block text-sm font-medium">Category</label>
          <select
            className="mb-4 w-full rounded border px-2 py-1 text-sm"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          <label className="mb-2 block text-sm font-medium">Min Price</label>
          <input
            type="number"
            className="mb-3 w-full rounded border px-2 py-1 text-sm"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          />
          <label className="mb-2 block text-sm font-medium">Max Price</label>
          <input
            type="number"
            className="mb-3 w-full rounded border px-2 py-1 text-sm"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          />
          <label className="mb-2 block text-sm font-medium">Sort</label>
          <select
            className="w-full rounded border px-2 py-1 text-sm"
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
          >
            <option value="">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </aside>

      <div className="flex-1">
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
    </>
  );
}
