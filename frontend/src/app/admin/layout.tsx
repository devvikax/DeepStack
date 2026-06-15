'use client';

import React, { useState, useEffect, useTransition } from 'react';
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
  ExternalLink,
  Calendar,
  Sun,
  Moon
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Read theme on load
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  // Theme toggle handler
  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // If we are on the login page, we don't want to show the sidebar/topbar
  if (pathname?.startsWith('/admin/login')) {
    return <>{children}</>;
  }

  const navItems = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Leads Inbox', href: '/admin/leads', icon: Inbox },
    { name: 'Consultations', href: '/admin/consultations', icon: Calendar },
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
    <div className="min-h-screen bg-bg text-text-primary flex flex-col font-sans transition-colors duration-200">
      {/* Grid background matching front page */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-surface border-b-[3.5px] border-black px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg border-[2px] border-black text-text-primary bg-surface-muted hover:bg-accent-secondary hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] transition-all md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-xl tracking-tight text-text-primary">
              DeepStack<span className="text-accent">.</span>
            </span>
            <span className="px-2 py-0.5 rounded-lg border-[1.5px] border-black bg-accent-secondary text-black text-[9px] font-mono uppercase tracking-wider font-extrabold shadow-[1.5px_1.5px_0px_0px_#000000]">
              Admin
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Theme switcher */}
          <button
            onClick={handleToggleTheme}
            className="p-2 border-[2px] border-black rounded-xl bg-surface hover:bg-surface-muted shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] transition-all cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-accent-secondary" /> : <Moon className="w-4 h-4 text-accent" />}
          </button>

          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-black text-text-primary py-2 px-3 rounded-xl border-[2px] border-black bg-surface hover:bg-accent-secondary hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all"
          >
            <span>View Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <div className="h-6 w-[2.5px] bg-black hidden sm:block" />
          <button
            onClick={handleLogout}
            disabled={isPending}
            className="flex items-center gap-1.5 text-xs font-mono font-black text-white py-2 px-3 rounded-xl border-[2px] border-black bg-red-500 hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all cursor-pointer disabled:opacity-50"
          >
            <LogOut className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Left Sidebar (Desktop) */}
        <aside className="hidden md:flex flex-col w-64 bg-surface border-r-[3.5px] border-black p-4 shrink-0">
          <nav className="space-y-2.5 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-mono font-bold transition-all duration-150 border-[2.5px] ${
                    isActive
                      ? 'bg-accent-secondary text-black border-black shadow-[3px_3px_0px_0px_#000000] translate-x-[-1px] translate-y-[-1px]'
                      : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-surface-muted hover:border-black hover:shadow-[2px_2px_0px_0px_#000000]'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
          <div className="border-t-[2.5px] border-black pt-4 text-center">
            <p className="text-[10px] text-text-muted font-mono font-bold uppercase tracking-wider">
              DeepStack Engine v2026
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
            <nav className="relative w-64 bg-surface border-r-[3.5px] border-black p-4 flex flex-col justify-between z-10">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b-[2.5px] border-black pb-4">
                  <span className="font-display font-black text-lg text-text-primary">DeepStack</span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg border-[2px] border-black text-text-primary bg-surface-muted hover:bg-accent-secondary cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2.5">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-mono font-bold transition-all duration-150 border-[2.5px] ${
                          isActive
                            ? 'bg-accent-secondary text-black border-black shadow-[3px_3px_0px_0px_#000000] translate-x-[-1px] translate-y-[-1px]'
                            : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-surface-muted hover:border-black hover:shadow-[2px_2px_0px_0px_#000000]'
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              <div className="border-t-[2.5px] border-black pt-4">
                <button
                  onClick={handleLogout}
                  disabled={isPending}
                  className="w-full flex items-center justify-center gap-2 text-xs font-mono font-black text-white py-2.5 rounded-xl border-[2px] border-black bg-red-500 hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-white" />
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
