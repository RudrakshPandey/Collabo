"use strict";
'use client';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = LoginPage;
const react_1 = require("react");
const react_2 = require("next-auth/react");
const navigation_1 = require("next/navigation");
const link_1 = __importDefault(require("next/link"));
function LoginPage() {
    const router = (0, navigation_1.useRouter)();
    const [email, setEmail] = (0, react_1.useState)('');
    const [password, setPassword] = (0, react_1.useState)('');
    const [error, setError] = (0, react_1.useState)('');
    const [loading, setLoading] = (0, react_1.useState)(false);
    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError('');
        const result = await (0, react_2.signIn)('credentials', {
            email,
            password,
            redirect: false,
        });
        setLoading(false);
        if (result?.error) {
            setError('Invalid email or password');
        }
        else {
            router.push('/dashboard');
        }
    }
    return (<div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-sm px-6">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-xl font-semibold text-text-primary tracking-tight">Collabo</h1>
          <p className="text-sm text-text-secondary mt-1">Sign in to your workspace</p>
        </div>

        {/* Google OAuth */}
        <button onClick={() => (0, react_2.signIn)('google', { callbackUrl: '/dashboard' })} className="w-full flex items-center justify-center gap-2 h-9 px-4 rounded border border-border
                     text-sm text-text-primary bg-background hover:bg-hover transition-colors duration-[150ms]">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-border"/>
          <span className="text-xs text-text-tertiary">or</span>
          <div className="flex-1 h-px bg-border"/>
        </div>

        {/* Email/password form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {error && (<div className="text-xs text-red bg-red-bg px-3 py-2 rounded">
              {error}
            </div>)}
          <div>
            <label className="block text-xs text-text-secondary mb-1" htmlFor="email">
              Email
            </label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" className="w-full h-8 px-2 text-sm rounded border border-border bg-background
                         text-text-primary placeholder:text-text-tertiary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue/[0.28]
                         transition-shadow"/>
          </div>
          <div>
            <label className="block text-xs text-text-secondary mb-1" htmlFor="password">
              Password
            </label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" className="w-full h-8 px-2 text-sm rounded border border-border bg-background
                         text-text-primary placeholder:text-text-tertiary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue/[0.28]
                         transition-shadow"/>
          </div>
          <button type="submit" disabled={loading} className="w-full h-9 rounded bg-accent-blue text-white text-sm font-medium
                       hover:opacity-90 disabled:opacity-50 transition-opacity">
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-xs text-text-secondary mt-6">
          Don&apos;t have an account?{' '}
          <link_1.default href="/register" className="text-accent-blue hover:underline">
            Sign up
          </link_1.default>
        </p>
      </div>
    </div>);
}
//# sourceMappingURL=page.js.map