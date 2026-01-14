import React from 'react';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const NotificationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="sticky top-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 z-30">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 -mb-px">
          {/* Header: Left side */}
          <div className="flex">
            {/* Hamburger button */}
            <button
              className="text-gray-500 dark:text-slate-400 hover:text-gray-600 dark:hover:text-slate-300 lg:hidden"
              aria-controls="sidebar"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <span className="sr-only">Open sidebar</span>
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="5" width="16" height="2" />
                <rect x="4" y="11" width="16" height="2" />
                <rect x="4" y="17" width="16" height="2" />
              </svg>
            </button>
          </div>

          {/* Header: Right side */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <button className="text-gray-400 dark:text-slate-400 hover:text-brand-primary dark:hover:text-slate-300 transition-colors relative">
                <NotificationIcon />
                <span className="absolute top-0 right-0 h-2 w-2 bg-rose-500 rounded-full"></span>
            </button>
            <hr className="w-px h-6 bg-gray-200 dark:bg-slate-700" />
            <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=400&auto-format-fit-crop" alt="Admin Avatar" className="h-full w-full object-cover" />
                </div>
                <div className="ml-3">
                    <span className="text-sm font-semibold text-brand-dark dark:text-slate-200">Admin D&D</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;