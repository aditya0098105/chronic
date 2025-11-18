'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DarkModeToggle from './DarkModeToggle';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About CIU' },
  { href: '/symptoms', label: 'Symptoms & Diagnosis' },
  { href: '/treatment', label: 'Treatment' },
  { href: '/diary', label: 'Patient Diary' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur bg-slate-50/80 dark:bg-slate-900/70 border-b border-white/20 shadow-glow">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-16 py-4">
        <Link href="/" className="font-display font-semibold text-xl text-primary">
          CIU Care Center
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-purple transition-colors ${pathname === link.href ? 'text-purple' : 'text-slate-600 dark:text-slate-300'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <DarkModeToggle />
          <button
            className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-0.5 bg-slate-900 dark:bg-slate-100 mb-1" />
            <span className="block w-5 h-0.5 bg-slate-900 dark:bg-slate-100 mb-1" />
            <span className="block w-5 h-0.5 bg-slate-900 dark:bg-slate-100" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`py-2 px-3 rounded-lg ${pathname === link.href ? 'bg-primary/10 text-primary' : 'text-slate-700 dark:text-slate-200'}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
