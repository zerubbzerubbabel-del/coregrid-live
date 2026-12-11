'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookmarkCheck,
  Calculator,
  Compass,
  Grid2x2,
  Layers,
  Menu,
  Moon,
  ShieldAlert,
  Sun,
  X,
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { ACTION_PLAN_EVENT, loadActionPlan } from '@/lib/actionPlanStorage';

interface NavLinkItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_LINKS: NavLinkItem[] = [
  { href: '/solutions', label: 'Solutions', icon: <Layers className="h-4 w-4" /> },
  { href: '/diagnostic', label: 'Diagnostic', icon: <ShieldAlert className="h-4 w-4" /> },
  { href: '/calculator', label: 'ROI Calculator', icon: <Calculator className="h-4 w-4" /> },
  { href: '/action-plan', label: 'Action Plan', icon: <BookmarkCheck className="h-4 w-4" /> },
  { href: '/methodology', label: 'Methodology', icon: <Compass className="h-4 w-4" /> },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [savedCount, setSavedCount] = useState(0);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const syncCount = () => {
      setSavedCount(loadActionPlan().items.length);
    };
    syncCount();

    window.addEventListener(ACTION_PLAN_EVENT, syncCount);
    window.addEventListener('storage', syncCount);
    return () => {
      window.removeEventListener(ACTION_PLAN_EVENT, syncCount);
      window.removeEventListener('storage', syncCount);
    };
  }, []);

  const isActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-[#0B0F19]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="CoreGrid Home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 transition-transform group-hover:scale-105 dark:text-indigo-400">
            <Grid2x2 className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              CoreGrid
            </span>
            <span className="text-[11px] font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Enterprise IT Advisory
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            const showBadge = item.href === '/action-plan' && savedCount > 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {showBadge && (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {savedCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/diagnostic"
            className="hidden rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 sm:inline-flex"
          >
            Run Diagnostic
          </Link>

          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0B0F19]">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              const showBadge = item.href === '/action-plan' && savedCount > 0;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPath(null)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {showBadge && (
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {savedCount}
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/diagnostic"
              onClick={() => setOpenForPath(null)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              Run IT Diagnostic
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
