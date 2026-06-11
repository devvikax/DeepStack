'use client';

import React, { useActionState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { loginAdmin } from '@/app/actions/auth';
import { Terminal, Shield, ArrowRight } from 'lucide-react';

function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/admin';

  // React 19 useActionState hook bound directly to Server Action
  const [state, formAction, isPending] = useActionState(loginAdmin, null);

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl blur-md opacity-25 group-hover:opacity-40 transition duration-1000" />
      <div className="relative bg-[#0d1527]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl">
        <form action={formAction} className="space-y-6">
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
          {state?.error && (
            <div className="flex items-start gap-2.5 p-3 rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 text-sm font-sans">
              <Terminal className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{state.error}</span>
            </div>
          )}

          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-xs font-semibold text-gray-300 uppercase tracking-wider font-sans"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              placeholder="admin"
              className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-500 font-sans focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-gray-300 uppercase tracking-wider font-sans"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••••••"
              className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-500 font-sans focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full relative group/btn overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isPending ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Decrypt & Enter</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center relative overflow-hidden px-4">
      {/* Background gradients for ambient premium glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md">
        {/* Branding header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-400 text-xs font-mono mb-4">
            <Shield className="w-3.5 h-3.5" />
            <span>Secure Terminal Access</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 font-sans">
            Deep<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">Stack</span>
          </h1>
          <p className="text-gray-400 text-sm font-sans">
            Control center for DeepStack Technologies platform
          </p>
        </div>

        {/* Glassmorphic Form Card wrapped in Suspense */}
        <Suspense fallback={
          <div className="bg-[#0d1527]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl flex flex-col items-center justify-center min-h-[300px]">
            <span className="w-8 h-8 rounded-full border-2 border-violet-500/20 border-t-violet-500 animate-spin mb-4" />
            <span className="text-gray-400 text-sm font-mono animate-pulse">Initializing Security Decryption...</span>
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
