'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Dashboard', icon: '⚡' },
  { href: '/learn', label: 'Learn', icon: '📚' },
  { href: '/challenges', label: 'Challenges', icon: '🧩' },
  { href: '/projects', label: 'Projects', icon: '🏗️' },
  { href: '/games', label: 'Games', icon: '🎮' },
  { href: '/resources', label: 'Resources', icon: '🔗' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const links = (
    <>
      {navItems.map(item => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)} // don't leave the drawer covering the new page
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-sm font-medium transition-colors ${
              active
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </>
  );

  return (
    <>
      {/* ── Mobile top bar ─────────────────────────────────────────────── */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-4 z-50">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl">{'</>'}</span>
          <span className="text-white font-bold text-sm">CodeQuest</span>
        </Link>
        <button
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="text-zinc-300 hover:text-white p-2 -mr-2 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <span className="text-xl leading-none">{open ? '✕' : '☰'}</span>
        </button>
      </header>

      {/* Backdrop, mobile only */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 z-40"
          aria-hidden="true"
        />
      )}

      {/* ── Drawer (mobile) / fixed sidebar (desktop) ───────────────────── */}
      <nav
        className={`fixed left-0 w-56 bg-zinc-900 border-r border-zinc-800 flex flex-col z-50 transition-transform duration-200
          top-14 h-[calc(100%-3.5rem)] ${open ? 'translate-x-0' : '-translate-x-full'}
          md:top-0 md:h-full md:translate-x-0`}
      >
        {/* Desktop-only header — mobile already has the top bar */}
        <div className="hidden md:block p-5 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{'</>'}</span>
            <div>
              <div className="text-white font-bold text-sm leading-none">CodeQuest</div>
              <div className="text-zinc-500 text-xs mt-0.5">Learn. Build. Ship.</div>
            </div>
          </div>
        </div>

        <div className="flex-1 py-4 px-3 overflow-y-auto">{links}</div>

        <div className="p-4 border-t border-zinc-800">
          <div className="text-xs text-zinc-600 text-center">20 topics · 117 lessons</div>
        </div>
      </nav>
    </>
  );
}
