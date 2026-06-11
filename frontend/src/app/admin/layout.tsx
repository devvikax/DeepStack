'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logoutAdmin } from '@/app/actions/auth';
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  Users,
  Wrench,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If we are on the login page, we don't want to show the sidebar/topbar
  if (pathname?.startsWith('/admin/login')) {
    return <>{children}</>;
  }

  const navItems = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Leads Inbox', href: '/admin/leads', icon: Inbox },
    { name: 'Projects CMS', href: '/admin/projects', icon: Briefcase },
    { name: 'Founders CMS', href: '/admin/founders', icon: Users },
    { name: 'Services CMS', href: '/admin/services', icon: Wrench },
    { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
    { name: 'Site Settings', href: '/admin/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    startTransition(async () => {
      await logoutAdmin();
      router.push('/admin/login');
      router.refresh();
    });
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 flex flex-col font-sans">
      {/* Background gradients for consistent premium feel */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0d1527]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 md:hidden"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white tracking-tight">
              Deep<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">Stack</span>
            </span>
            <span className="px-2 py-0.5 rounded border border-violet-500/20 bg-violet-500/10 text-violet-400 text-[10px] font-mono uppercase tracking-wider font-semibold">
              Admin
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors py-1.5 px-3 rounded-lg border border-white/5 bg-white/5"
          >
            <span>View Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <div className="h-5 w-px bg-white/10 hidden sm:block" />
          <button
            onClick={handleLogout}
            disabled={isPending}
            className="flex items-center gap-2 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors py-1.5 px-3 rounded-lg border border-red-500/10 hover:bg-red-500/5 cursor-pointer disabled:opacity-50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Left Sidebar (Desktop) */}
        <aside className="hidden md:flex flex-col w-64 bg-[#070b16]/60 border-r border-white/5 p-4 shrink-0">
          <nav className="space-y-1 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border-l-2 border-violet-500 text-white shadow-inner shadow-violet-500/5'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-violet-400' : 'text-gray-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-white/5 pt-4 text-center">
            <p className="text-[10px] text-gray-500 font-mono">
              DeepStack Engine v2026.1
            </p>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-30 md:hidden flex">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            {/* Drawer */}
            <nav className="relative w-64 bg-[#070b16] border-r border-white/5 p-4 flex flex-col justify-between z-10">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-white">DeepStack</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded border border-white/10 text-gray-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border-l-2 border-violet-500 text-white shadow-inner shadow-violet-500/5'
                            : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-violet-400' : 'text-gray-400'}`} />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              <div className="border-t border-white/5 pt-4">
                <button
                  onClick={handleLogout}
                  disabled={isPending}
                  className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-red-400 hover:text-red-300 py-2.5 rounded-lg border border-red-500/10 bg-red-500/5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout Admin</span>
                </button>
              </div>
            </nav>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
