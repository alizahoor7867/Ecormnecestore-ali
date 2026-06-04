'use client';

import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

export default function AuthField({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = true,
  icon: Icon,
  minLength,
  autoComplete,
  error,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <div
        className={`relative rounded-xl border bg-white transition-all ${
          error
            ? 'border-red-300 ring-2 ring-red-100'
            : focused
              ? 'border-primary ring-2 ring-primary/15 shadow-sm'
              : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        {Icon && (
          <span
            className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
              focused ? 'text-primary' : 'text-slate-400'
            }`}
          >
            <Icon size={18} />
          </span>
        )}
        <input
          id={name}
          name={name}
          type={inputType}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          minLength={minLength}
          autoComplete={autoComplete}
          className={`w-full rounded-xl bg-transparent py-3.5 text-secondary outline-none placeholder:text-slate-400 ${
            Icon ? 'pl-12' : 'px-4'
          } ${isPassword ? 'pr-12' : 'pr-4'}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-primary"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
