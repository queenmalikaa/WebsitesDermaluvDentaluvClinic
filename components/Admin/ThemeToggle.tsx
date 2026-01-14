
import React, { useState, useEffect } from 'react';

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      if (localStorage.theme === 'dark') return 'dark';
      if (localStorage.theme === 'light') return 'light';
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const SunIcon = () => (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M10 3c-.276 0-.5.224-.5.5v1c0 .276.224.5.5.5s.5-.224.5-.5v-1c0-.276-.224-.5-.5-.5zM15.95 4.05a.5.5 0 00-.354.146l-.707.707a.5.5 0 00.707.707l.707-.707a.5.5 0 00-.353-.853zM4.05 15.95a.5.5 0 00-.354.146l-.707.707a.5.5 0 00.707.707l.707-.707a.5.5 0 00-.353-.853zM17 10c0 .276-.224.5-.5.5h-1c-.276 0-.5-.224-.5-.5s.224-.5.5-.5h1c.276 0 .5.224.5.5zM3 10c0 .276-.224.5-.5.5h-1c-.276 0-.5-.224-.5-.5s.224-.5.5-.5h1c.276 0 .5.224.5.5zM15.95 15.95a.5.5 0 00.353-.146l.707-.707a.5.5 0 00-.707-.707l-.707.707a.5.5 0 00.354.853zM4.05 4.05a.5.5 0 00.353-.146l.707-.707a.5.5 0 00-.707-.707L4.05 3.343a.5.5 0 00-.353.853zM10 6c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4z"/></svg>
  );

  const MoonIcon = () => (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M10.219 1.188a8.812 8.812 0 00-8.813 8.812c0 4.868 3.945 8.813 8.813 8.813a8.812 8.812 0 006.23-2.583 1 1 0 011.23.187 1 1 0 01.188 1.23A10.812 10.812 0 0110.22 20C4.582 20 0 15.418 0 10S4.582 0 10.22 0c.556 0 1.094.045 1.624.13a1 1 0 01.764 1.153 1 1 0 01-1.153.764A8.823 8.823 0 0010.22 1.188z"/></svg>
  );

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-500 dark:text-slate-500 dark:hover:text-slate-400 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600/80 transition-colors"
      aria-label="Toggle theme"
    >
      <span className="sr-only">Switch to {theme === 'light' ? 'dark' : 'light'} mode</span>
      {theme === 'light' ? <MoonIcon /> : <SunIcon />}
    </button>
  );
};
export default ThemeToggle;
