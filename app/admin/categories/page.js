'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  getCategories,
  createCategory,
  deleteCategory,
} from '@/services/categoryService';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');

  const load = () => getCategories(true).then((r) => setCategories(r.data || []));

  useEffect(() => load(), []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await createCategory({ name });
      setName('');
      toast.success('Category added');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete category?')) return;
    await deleteCategory(id);
    load();
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Categories</h1>
      <form onSubmit={handleAdd} className="mb-6 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name"
          className="rounded border px-3 py-2"
          required
        />
        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-white">
          Add
        </button>
      </form>
      <ul className="rounded-lg border bg-white divide-y">
        {categories.map((c) => (
          <li key={c._id} className="flex items-center justify-between p-4">
            <span>{c.name}</span>
            <button
              onClick={() => handleDelete(c._id)}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
