export default function FeaturesPage() {
  return (
    <div className="min-h-[80vh] py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-green-600">Features</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Powerful tools for smarter waste management
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto leading-8" style={{ color: 'var(--text-secondary)' }}>
            Discover how KlinGhana helps cities optimize bin collection, reduce costs, and improve sanitation with real-time monitoring and intelligent routing.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Real-time monitoring
            </h2>
            <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>
              Track fill levels, bin status, and collection progress instantly so teams can respond faster and avoid overflow.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Route optimization
            </h2>
            <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>
              Reduce fuel use and labor costs with optimized collection routes that adapt to real-time demand.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Analytics dashboard
            </h2>
            <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>
              Monitor performance, identify inefficiencies, and make data-backed decisions with intuitive analytics.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Smarter maintenance
            </h2>
            <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>
              Predict and prevent costly issues with alerts and maintenance scheduling for IoT-enabled waste bins.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
