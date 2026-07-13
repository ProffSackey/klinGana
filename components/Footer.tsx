import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 hover-lift transition-all duration-300">
              <span className="text-2xl font-semibold transition-colors duration-300">KlinGhana</span>
            </Link>
            <p className="text-sm text-slate-300 max-w-sm transition-colors duration-300">
              KlinGhana helps cities manage waste efficiently using IoT-enabled bins and data-driven collection reducing cost and environmental impact.
            </p>
            <div className="flex items-center gap-3">
              <a aria-label="Twitter" href="#" className="p-2 rounded-md bg-slate-800/50 hover:bg-slate-700/50 transition-all duration-300 hover-lift">
                <svg className="w-5 h-5 text-slate-300 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M8 19c7 0 11-6 11-11v-.5A7.9 7.9 0 0 0 20 6a5.7 5.7 0 0 1-1.6.4A3.1 3.1 0 0 0 19 4a6.2 6.2 0 0 1-2 .8A3.1 3.1 0 0 0 9 7.8a8.8 8.8 0 0 1-6.4-3.2 3 3 0 0 0 .9 4.1A3 3 0 0 1 2 8.5v.1A3.1 3.1 0 0 0 4 11a3 3 0 0 1-1.4.1 3.1 3.1 0 0 0 2.8 2.1A6.3 6.3 0 0 1 2 15.6a8.9 8.9 0 0 0 7 2" />
                </svg>
              </a>
              <a aria-label="Facebook" href="#" className="p-2 rounded-md bg-slate-800/50 hover:bg-slate-700/50 transition-all duration-300 hover-lift">
                <svg className="w-5 h-5 text-slate-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.2V12h2.2V9.6c0-2.1 1.3-3.3 3.2-3.3.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 2.9h-1.9v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>
              <a aria-label="LinkedIn" href="#" className="p-2 rounded-md bg-slate-800/50 hover:bg-slate-700/50 transition-all duration-300 hover-lift">
                <svg className="w-5 h-5 text-slate-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 .02 0zM3 8.98h4v12H3zM9 8.98h3.8v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.9 0 4.6 2.6 4.6 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8-1.7 0-2 1.3-2 2.7V21H9z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-8">
            <div>
              <h5 className="text-sm font-semibold text-slate-100 mb-4 transition-colors duration-300">Product</h5>
              <ul className="space-y-3 text-slate-300">
                <li>
                  <Link href="/" className="hover:underline transition-all duration-300 hover-lift">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="/features" className="hover:underline transition-all duration-300 hover-lift">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:underline transition-all duration-300 hover-lift">
                    Integrations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-slate-100 mb-4 transition-colors duration-300">Company</h5>
              <ul className="space-y-3 text-slate-300">
                <li>
                  <Link href="/" className="hover:underline transition-all duration-300 hover-lift">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline transition-all duration-300 hover-lift">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700/40 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400 transition-colors duration-300">© {new Date().getFullYear()} KlinGhana. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-sm text-slate-300 hover:underline transition-all duration-300 hover-lift">Privacy</Link>
            <Link href="/terms" className="text-sm text-slate-300 hover:underline transition-all duration-300 hover-lift">Terms</Link>
            <Link href="/support" className="text-sm text-slate-300 hover:underline transition-all duration-300 hover-lift">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
