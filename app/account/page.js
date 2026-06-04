'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { getProfile, updateProfile } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

export default function AccountPage() {
  const router = useRouter();
  const { token } = useAuthStore();
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }
    getProfile().then((r) => {
      const u = r.data;
      setForm({
        name: u.name || '',
        phone: u.phone || '',
        address: u.address || '',
        city: u.city || '',
      });
    });
  }, [token, router]);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(form);
      toast.success('Profile updated');
    } catch {
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">My Profile</h1>
      <nav className="mb-6 flex gap-4 text-sm">
        <Link href="/account/orders" className="text-primary hover:underline">
          My Orders
        </Link>
      </nav>
      <form onSubmit={handleSave} className="space-y-4 rounded-lg border bg-white p-6">
        {Object.keys(form).map((field) => (
          <input
            key={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            className="w-full rounded border px-3 py-2"
          />
        ))}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-primary py-2 text-white"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
