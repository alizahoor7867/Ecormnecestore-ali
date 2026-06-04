'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProducts, deleteProduct } from '@/services/productService';
import { formatPrice, getDisplayPrice } from '@/lib/format';
import { getProductImage } from '@/lib/productImage';
import toast from 'react-hot-toast';

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);

  const load = () => {
    getProducts({ all: 'true', limit: 100 }).then((r) => setProducts(r.data || []));
  };

  useEffect(() => load(), []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link
          href="/admin/products/add"
          className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white"
        >
          Add Product
        </Link>
      </div>
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Stock</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t">
                <td className="p-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-slate-100">
                    <Image
                      src={getProductImage(p)}
                      alt={p.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                </td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">{formatPrice(getDisplayPrice(p))}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3 capitalize">{p.status}</td>
                <td className="p-3 flex gap-2">
                  <Link
                    href={`/admin/products/${p._id}`}
                    className="text-primary hover:underline"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
