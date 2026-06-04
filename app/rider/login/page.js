'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { riderLogin } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

export default function RiderLoginPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await riderLogin(form);
      const { token, ...user } = res.data;
      setAuth(user, token);
      toast.success('Rider logged in');
      router.push('/rider');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border bg-white p-8">
        <h1 className="mb-6 text-2xl font-bold">Rider Login</h1>
        <input
          type="email"
          placeholder="rider@shop.com"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mb-4 w-full rounded border px-3 py-2"
        />
        <input
          type="password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="mb-6 w-full rounded border px-3 py-2"
        />
        <button type="submit" className="w-full rounded-md bg-primary py-3 text-white font-semibold">
          Login
        </button>
      </form>
    </div>
  );
}
