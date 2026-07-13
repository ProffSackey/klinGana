export default function SupportPage() {
  return (
    <div className="min-h-[80vh] py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-green-600">Support</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Need help? We’re here for you
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto leading-8" style={{ color: 'var(--text-secondary)' }}>
            Browse support resources or contact our team to resolve issues with your KlinGhana experience.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 text-slate-300">
          <div className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              Help Center
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              Find answers to common questions about our platform, billing, and service access.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              Contact support
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              Email our support team at sackeyabednego8@gmail.com for personalized assistance.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              Business hours
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              Support is available Monday through Friday, 9:00 AM to 5:30 PM local time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
