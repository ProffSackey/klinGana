"use client";

import { useEffect } from 'react';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize theme on mount
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const htmlElement = document.documentElement;
    
    // Remove both classes first
    htmlElement.classList.remove('light', 'dark');
    
    // Add the appropriate class
    htmlElement.classList.add(savedTheme);
    
    // Also set the data-theme attribute for CSS custom properties
    htmlElement.setAttribute('data-theme', savedTheme);

    // Listen for storage changes (theme changes in other tabs)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'theme' && e.newValue) {
        htmlElement.classList.remove('light', 'dark');
        htmlElement.classList.add(e.newValue);
        htmlElement.setAttribute('data-theme', e.newValue);
      }
    };

    // Listen for custom theme change events from other components
    const handleThemeChange = (event: Event) => {
      const themeEvent = event as CustomEvent;
      const newTheme = themeEvent.detail.theme;
      htmlElement.classList.remove('light', 'dark');
      htmlElement.classList.add(newTheme);
      htmlElement.setAttribute('data-theme', newTheme);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('themechange', handleThemeChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('themechange', handleThemeChange);
    };
  }, []);

  // Initialize scroll reveal animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all elements with scroll-reveal class
    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach((el) => observer.observe(el));

    // Watch for new scroll-reveal elements added dynamically
    const mutationObserver = new MutationObserver(() => {
      const newElements = document.querySelectorAll('.scroll-reveal:not(.animate-in)');
      newElements.forEach((el) => {
        observer.observe(el);
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return <>{children}</>;
}
