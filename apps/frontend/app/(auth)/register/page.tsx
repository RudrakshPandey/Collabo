'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', { name, email, password });
      await signIn('credentials', { email, password, redirect: false });
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message;
      setError(typeof msg === 'string' ? msg : 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-sm px-6">
        <div className="text-center mb-8">
          <h1 className="text-xl font-semibold text-text-primary tracking-tight">Collabo</h1>
          <p className="text-sm text-text-secondary mt-1">Create your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {error && (
            <div className="text-xs text-red bg-red-bg px-3 py-2 rounded">{error}</div>
          )}
          <div>
            <label className="block text-xs text-text-secondary mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Your name"
              className="w-full h-8 px-2 text-sm rounded border border-border bg-background
                         text-text-primary placeholder:text-text-tertiary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue/[0.28]"
            />
          </div>
          <div>
            <label className="block text-xs text-text-secondary mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full h-8 px-2 text-sm rounded border border-border bg-background
                         text-text-primary placeholder:text-text-tertiary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue/[0.28]"
            />
          </div>
          <div>
            <label className="block text-xs text-text-secondary mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder="At least 8 characters"
              className="w-full h-8 px-2 text-sm rounded border border-border bg-background
                         text-text-primary placeholder:text-text-tertiary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue/[0.28]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-9 rounded bg-accent-blue text-white text-sm font-medium
                       hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-xs text-text-secondary mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-accent-blue hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
