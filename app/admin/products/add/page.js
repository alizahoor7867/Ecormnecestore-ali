'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { createProduct } from '@/services/productService';
import { getCategories } from '@/services/categoryService';
import { uploadImage } from '@/services/adminService';

export default function AddProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '',
    category: '',
    brand: '',
    price: '',
    discountPrice: '',
    description: '',
    stock: '',
    isFeatured: false,
    images: [],
  });

  useEffect(() => {
    getCategories(true).then((r) => setCategories(r.data || []));
  }, []);

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await uploadImage(file);
      setForm((f) => ({ ...f, images: [...f.images, res.data.url] }));
      toast.success('Image uploaded');
    } catch {
      toast.error('Upload failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProduct({
        ...form,
        price: Number(form.price),
        discountPrice: Number(form.discountPrice) || 0,
        stock: Number(form.stock),
      });
      toast.success('Product created');
      router.push('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Add Product</h1>
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-lg border bg-white p-6">
        <input
          placeholder="Product Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded border px-3 py-2"
        />
        <select
          required
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full rounded border px-3 py-2"
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          placeholder="Brand"
          value={form.brand}
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
          className="w-full rounded border px-3 py-2"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Price"
            required
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="rounded border px-3 py-2"
          />
          <input
            type="number"
            placeholder="Discount Price"
            value={form.discountPrice}
            onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
            className="rounded border px-3 py-2"
          />
        </div>
        <input
          type="number"
          placeholder="Stock"
          required
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          className="w-full rounded border px-3 py-2"
        />
        <textarea
          placeholder="Description"
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded border px-3 py-2"
        />
        <input type="file" accept="image/*" onChange={handleImage} />
        {form.images.length > 0 && (
          <p className="text-sm text-green-600">{form.images.length} image(s) added</p>
        )}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
          />
          Featured Product
        </label>
        <button type="submit" className="w-full rounded-md bg-primary py-2 text-white font-semibold">
          Create Product
        </button>
      </form>
    </div>
  );
}
