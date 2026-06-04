'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import api from '@/lib/api';
import { updateProduct } from '@/services/productService';
import { getCategories } from '@/services/categoryService';

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null);

  useEffect(() => {
    getCategories(true).then((r) => setCategories(r.data || []));
    api.get('/products', { params: { all: 'true', limit: 200 } }).then((res) => {
      const product = res.data.data.find((p) => p._id === id);
      if (product) {
        setForm({
          name: product.name,
          category: product.category?._id || product.category,
          brand: product.brand,
          price: product.price,
          discountPrice: product.discountPrice,
          description: product.description,
          stock: product.stock,
          status: product.status,
          isFeatured: product.isFeatured,
        });
      }
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProduct(id, {
        ...form,
        price: Number(form.price),
        discountPrice: Number(form.discountPrice),
        stock: Number(form.stock),
      });
      toast.success('Updated');
      router.push('/admin/products');
    } catch {
      toast.error('Update failed');
    }
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit Product</h1>
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-lg border bg-white p-6">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded border px-3 py-2"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full rounded border px-3 py-2"
        >
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="w-full rounded border px-3 py-2"
        />
        <input
          type="number"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          className="w-full rounded border px-3 py-2"
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="w-full rounded border px-3 py-2"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="out_of_stock">Out of Stock</option>
        </select>
        <button type="submit" className="w-full rounded-md bg-primary py-2 text-white">
          Save
        </button>
      </form>
    </div>
  );
}
