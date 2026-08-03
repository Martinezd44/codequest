'use client';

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

  return (
    <nav className="fixed left-0 top-0 h-full w-56 bg-zinc-900 border-r border-zinc-800 flex flex-col z-50">
      <div className="p-5 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{'</>'}</span>
          <div>
            <div className="text-white font-bold text-sm leading-none">CodeQuest</div>
            <div className="text-zinc-500 text-xs mt-0.5">Learn. Build. Ship.</div>
          </div>
        </div>
      </div>

      <div className="flex-1 py-4 px-3">
        {navItems.map(item => {
          const active = item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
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
      </div>

      <div className="p-4 border-t border-zinc-800">
        <div className="text-xs text-zinc-600 text-center">20 topics · 98+ lessons</div>
      </div>
    </nav>
  );
}
