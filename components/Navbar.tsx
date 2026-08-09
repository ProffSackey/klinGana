"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');
  const isProtectedArea =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/complaints') ||
    (pathname.startsWith('/admin') && pathname !== '/admin/login');
  const loginHref = pathname.startsWith('/admin') ? '/admin/login' : '/login';
  const showLogout = Boolean(session?.user && isProtectedArea);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Initialize theme on mount
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    // Listen for theme changes from other components
    const handleThemeChange = (event: Event) => {
      const themeEvent = event as CustomEvent;
      const newTheme = themeEvent.detail.theme;
      setTheme(newTheme);
    };

    window.addEventListener('themechange', handleThemeChange);
    return () => window.removeEventListener('themechange', handleThemeChange);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update DOM for Tailwind dark mode
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: newTheme } }));
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        theme === 'light'
          ? scrolled
            ? 'bg-white/90 border-slate-200 shadow-lg'
            : 'bg-white/60 border-slate-100'
          : scrolled
          ? 'bg-slate-950/80 border-white/15 shadow-lg'
          : 'bg-slate-950/30 border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className={`text-xl font-bold transition-colors duration-300 flex-shrink-0 ${
            theme === 'light' ? 'text-slate-950' : 'text-white/90'
          }`}>
            KlinGhana
          </Link>

          {/* Desktop nav links - Centered */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            <Link
              href="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                theme === 'light'
                  ? 'text-slate-700 hover:text-slate-950'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/features"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                theme === 'light'
                  ? 'text-slate-700 hover:text-slate-950'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Features
            </Link>
            <Link
              href="/contact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                theme === 'light'
                  ? 'text-slate-700 hover:text-slate-950'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3 flex-nowrap">
            <button
              onClick={toggleTheme}
              className={`group relative p-2 rounded-full transition-all duration-300 ${
                theme === 'light'
                  ? 'bg-slate-100 border border-slate-200 hover:bg-slate-200'
                  : 'bg-white/10 border border-white/20 hover:bg-white/20'
              }`}
              aria-label="Toggle theme"
            >
              <div className="relative w-5 h-5">
                {/* Sun Icon */}
                <svg
                  className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${
                    theme === 'dark' ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                  } ${theme === 'light' ? 'text-amber-500' : 'text-yellow-400'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                {/* Moon Icon */}
                <svg
                  className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${
                    theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                  } ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
            </button>
            {showLogout ? (
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 hover-lift flex-shrink-0"
              >
                Logout
              </button>
            ) : (
              <Link
                href={loginHref}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 hover-lift flex-shrink-0"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile actions */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${
                theme === 'light'
                  ? 'bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700'
                  : 'text-white/80 hover:text-white p-2'
              }`}
              aria-label="Toggle theme"
            >
              <div className="relative w-5 h-5">
                {/* Sun Icon */}
                <svg
                  className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${
                    theme === 'dark' ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                  } ${theme === 'light' ? 'text-amber-500' : 'text-yellow-400'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                {/* Moon Icon */}
                <svg
                  className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${
                    theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                  } ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
            </button>
            <button
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className={`p-2 transition-colors duration-300 ${
                theme === 'light'
                  ? 'text-slate-700 hover:text-slate-950'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className={`md:hidden border-t transition-colors duration-300 animate-fade-in-down ${
          theme === 'light'
            ? 'border-slate-200 bg-white/95 backdrop-blur'
            : 'border-white/10 bg-slate-950/90 backdrop-blur'
        }`}>
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3 sm:px-6">
            <Link
              href="/"
              className={`block rounded-md px-3 py-2 text-base font-medium transition-all duration-300 ${
                theme === 'light'
                  ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/features"
              className={`block rounded-md px-3 py-2 text-base font-medium transition-all duration-300 ${
                theme === 'light'
                  ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={() => setOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/contact"
              className={`block rounded-md px-3 py-2 text-base font-medium transition-all duration-300 ${
                theme === 'light'
                  ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
            {showLogout ? (
              <button
                onClick={() => {
                  setOpen(false);
                  signOut({ callbackUrl: '/' });
                }}
                className="w-full text-left block rounded-md bg-red-500 px-3 py-2 text-base font-medium text-white hover:bg-red-600 transition-all duration-300 hover-lift"
              >
                Logout
              </button>
            ) : (
              <Link
                href={loginHref}
                className="block rounded-md bg-green-600 px-3 py-2 text-base font-medium text-white hover:bg-green-700 transition-all duration-300 hover-lift"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
