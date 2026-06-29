"use client";

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 transition-all duration-500" style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
      {/* Soft background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.25),transparent_55%)] transition-opacity duration-500" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(59,130,246,0.18),transparent_55%)] transition-opacity duration-500" />

      <div className="relative max-w-6xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="max-w-xl animate-fade-in-up">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl transition-colors duration-300" style={{ color: 'var(--text-primary)' }}>
              Intelligent waste collection<br />
              <span className="text-green-400 transition-colors duration-300">that scales with your city.</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed transition-colors duration-300" style={{ color: 'var(--text-secondary)' }}>
              KlinGhana delivers a unified platform for real-time bin tracking, route optimization, and predictive maintenance, empowering municipalities to enhance efficiency, reduce costs, and foster sustainable urban environments.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-3">
              <Link
                href="/features"
                className="group inline-flex items-center justify-center rounded-xl bg-green-500 px-8 py-4 text-base font-semibold text-slate-950 shadow-lg shadow-green-500/30 transition-all duration-300 hover:bg-green-400 hover:shadow-green-500/50 hover-lift transform hover:scale-105"
              >
                <span className="relative z-10">Explore features</span>
                <svg className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center rounded-xl transition-all duration-300 hover-lift px-8 py-4 text-base font-semibold" style={{ borderColor: 'var(--card-border)', backgroundColor: 'var(--card-bg)', color: 'var(--text-primary)' }}
              >
                <span className="relative z-10">Contact us</span>
                <svg className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center animate-slide-in-right">
            {/* Outer glow container */}
            <div className="relative w-full max-w-md group">
              {/* Animated gradient border effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500/30 via-blue-500/20 to-green-500/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
              
              {/* Main image container with professional styling */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl backdrop-blur border border-white/10 hover:border-white/20 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-green-500/20">
                {/* Professional gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/10 dark:from-white/3 dark:via-transparent dark:to-black/20 pointer-events-none z-10 rounded-3xl" />
                
                {/* Background gradient glow */}
                <div className="absolute -inset-2 bg-gradient-to-br from-green-500/20 via-blue-500/10 to-transparent blur-3xl opacity-50 dark:opacity-30 -z-10" />
                
                {/* Image */}
                <Image
                  src="/wast.jpeg"
                  alt="Smart waste bin management overview"
                  width={1200}
                  height={900}
                  className="h-[400px] w-full object-cover transition-all duration-500 group-hover:scale-110 brightness-100 hover:brightness-110"
                  priority
                />
                
                {/* Bottom fade overlay */}
                <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
