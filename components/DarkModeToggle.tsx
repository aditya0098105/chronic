'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition"
      aria-label="Toggle dark mode"
    >
      {isDark ? '🌙' : '🌞'}
    </button>
  );
}
