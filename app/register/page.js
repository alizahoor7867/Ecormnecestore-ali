'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiLock,
  FiArrowRight,
  FiCheck,
} from 'react-icons/fi';
import AuthLayout from '@/components/auth/AuthLayout';
import AuthField from '@/components/auth/AuthField';
import { register } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    city: '',
  });
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      toast.error('Please accept the terms to continue');
      return;
    }
    setLoading(true);
    try {
      const res = await register(form);
      const { token, ...user } = res.data;
      setAuth(user, token);
      toast.success('Welcome to MobileMart!');
      router.push('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const passwordOk = form.password.length >= 6;

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Register free — shop covers, gimbals, mics & more with COD delivery."
      footer={
        <p className="text-center text-sm text-slate-500">
          Already registered?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Sign in here
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label="Full name"
          name="name"
          icon={FiUser}
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          autoComplete="name"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField
            label="Email"
            name="email"
            type="email"
            icon={FiMail}
            value={form.email}
            onChange={handleChange}
            placeholder="you@email.com"
            autoComplete="email"
          />
          <AuthField
            label="Phone"
            name="phone"
            type="tel"
            icon={FiPhone}
            value={form.phone}
            onChange={handleChange}
            placeholder="03XX XXXXXXX"
            autoComplete="tel"
          />
        </div>

        <AuthField
          label="City"
          name="city"
          icon={FiMapPin}
          value={form.city}
          onChange={handleChange}
          placeholder="Lahore, Karachi..."
          required={false}
          autoComplete="address-level2"
        />

        <div>
          <AuthField
            label="Password"
            name="password"
            type="password"
            icon={FiLock}
            value={form.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
            minLength={6}
            autoComplete="new-password"
          />
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  form.password.length >= i * 1.5
                    ? passwordOk
                      ? 'bg-green-500'
                      : 'bg-primary'
                    : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
          {form.password.length > 0 && (
            <p
              className={`mt-1.5 flex items-center gap-1 text-xs ${
                passwordOk ? 'text-green-600' : 'text-slate-500'
              }`}
            >
              {passwordOk && <FiCheck size={14} />}
              {passwordOk ? 'Strong enough' : 'At least 6 characters required'}
            </p>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-gradient-to-r from-slate-50 to-orange-50/50 p-4 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
          />
          <span>
            I agree to the{' '}
            <Link href="/about" className="font-semibold text-primary hover:underline">
              Terms
            </Link>{' '}
            and{' '}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              Privacy Policy
            </Link>
          </span>
        </label>

        <button
          type="submit"
          disabled={loading || !agreed}
          className="btn-primary w-full gap-2 py-4 text-base disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Creating account...
            </span>
          ) : (
            <>
              Create account
              <FiArrowRight size={20} />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-[11px] font-medium text-slate-600">
        {['Free signup', 'COD', 'Fast delivery'].map((t) => (
          <span key={t} className="flex flex-col items-center gap-1">
            <FiCheck className="text-primary" size={16} />
            {t}
          </span>
        ))}
      </div>
    </AuthLayout>
  );
}
