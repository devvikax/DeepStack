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
      {/* Brutalist opaque offset shadow */}
      <div className="absolute inset-0 bg-black border-[3px] border-black rounded-2xl translate-x-3 translate-y-3 dark:bg-accent -z-10 animate-float-1" />
      <div className="relative bg-surface border-[3px] border-black rounded-2xl p-8 shadow-sm">
        <form action={formAction} className="space-y-6">
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
          {state?.error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl border-[2.5px] border-black bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-mono font-bold shadow-[2px_2px_0px_0px_#000000]">
              <Terminal className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{state.error}</span>
            </div>
          )}

          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-xs font-bold text-text-primary uppercase tracking-wider font-sans"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              placeholder="admin"
              suppressHydrationWarning
              className="w-full px-4 py-3 bg-surface-muted border-[2.5px] border-black rounded-xl text-text-primary placeholder-text-muted font-sans font-semibold focus:outline-none focus:bg-surface focus:shadow-[3px_3px_0px_0px_var(--accent)] transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs font-bold text-text-primary uppercase tracking-wider font-sans"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••••••"
              suppressHydrationWarning
              className="w-full px-4 py-3 bg-surface-muted border-[2.5px] border-black rounded-xl text-text-primary placeholder-text-muted font-sans font-semibold focus:outline-none focus:bg-surface focus:shadow-[3px_3px_0px_0px_var(--accent)] transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            suppressHydrationWarning
            className="w-full relative overflow-hidden rounded-xl border-[2.5px] border-black bg-accent px-4 py-3.5 text-sm font-mono font-black text-white shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isPending ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Decrypt & Enter</span>
                <ArrowRight className="w-4 h-4 text-white" />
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
    <div className="min-h-screen bg-bg flex items-center justify-center relative overflow-hidden px-4">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none -z-10" />

      {/* Background gradients for ambient premium glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md">
        {/* Branding header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border-[2.5px] border-black bg-accent-secondary text-black text-xs font-mono font-extrabold rounded-lg shadow-[2.5px_2.5px_0px_0px_#000000] mb-5">
            <Shield className="w-4 h-4" />
            <span>Secure Terminal Access</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-text-primary mb-2 font-display">
            DeepStack<span className="text-accent">.</span>
          </h1>
          <p className="text-text-secondary font-semibold text-sm font-sans">
            Control center for DeepStack Technologies platform
          </p>
        </div>

        {/* Form Card wrapped in Suspense */}
        <Suspense fallback={
          <div className="bg-surface border-[3px] border-black rounded-2xl p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-center min-h-[300px]">
            <span className="w-8 h-8 rounded-full border-2 border-accent/20 border-t-accent animate-spin mb-4" />
            <span className="text-text-secondary text-sm font-mono font-bold animate-pulse">Initializing Security Decryption...</span>
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
