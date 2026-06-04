'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { FiLock, FiMail, FiArrowRight } from 'react-icons/fi';
import AuthLayout from '@/components/auth/AuthLayout';
import AuthField from '@/components/auth/AuthField';
import { login } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(form);
      const { token, ...user } = res.data;
      setAuth(user, token);
      toast.success('Welcome back!');
      router.push('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in to your account"
      subtitle="Access your orders, wishlist, and faster checkout."
      footer={
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500">
          <Link href="/admin/login" className="hover:text-primary">
            Admin
          </Link>
          <span className="text-slate-300">·</span>
          <Link href="/rider/login" className="hover:text-primary">
            Rider
          </Link>
          <span className="text-slate-300">·</span>
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField
          label="Email address"
          name="email"
          type="email"
          icon={FiMail}
          value={form.email}
          onChange={handleChange}
          placeholder="name@email.com"
          autoComplete="email"
        />
        <AuthField
          label="Password"
          name="password"
          type="password"
          icon={FiLock}
          value={form.password}
          onChange={handleChange}
          placeholder="••••••••"
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2.5 text-slate-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
            />
            Remember me
          </label>
          <Link href="/contact" className="font-semibold text-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full gap-2 py-4 text-base disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Signing in...
            </span>
          ) : (
            <>
              Sign in
              <FiArrowRight size={20} />
            </>
          )}
        </button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-3 text-slate-400">New customer?</span>
        </div>
      </div>

      <Link
        href="/register"
        className="flex w-full items-center justify-center rounded-xl border-2 border-slate-200 bg-slate-50 py-3.5 text-sm font-semibold text-secondary transition hover:border-primary hover:bg-primary/5 hover:text-primary"
      >
        Create a free account
      </Link>
    </AuthLayout>
  );
}
