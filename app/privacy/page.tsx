export default function PrivacyPage() {
  return (
    <div className="min-h-[80vh] py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-green-600">Privacy Policy</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Protecting your privacy is our priority
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto leading-8" style={{ color: 'var(--text-secondary)' }}>
            Learn how KlinGhana collects, uses, and secures your information while delivering a better waste management experience.
          </p>
        </div>

        <div className="space-y-10 text-slate-300">
          <section className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Information we collect
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              We may collect personal details, usage information, and device data to improve service reliability, performance, and user experience.
            </p>
          </section>

          <section className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              How we use data
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              Your data helps us provide support, communicate updates, optimize routes, and build better waste management solutions.
            </p>
          </section>

          <section className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Security and sharing
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              We protect your information with strong controls and only share it when required for legal or service-related purposes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
