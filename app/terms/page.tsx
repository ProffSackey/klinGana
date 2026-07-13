export default function TermsPage() {
  return (
    <div className="min-h-[80vh] py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-green-600">Terms & Conditions</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Terms of use for KlinGhana
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto leading-8" style={{ color: 'var(--text-secondary)' }}>
            Read the rules and expectations that apply when using our waste management services and digital platform.
          </p>
        </div>

        <div className="space-y-10 text-slate-300">
          <section className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              User responsibilities
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              Users agree to provide accurate information and use KlinGhana services in compliance with applicable laws and community standards.
            </p>
          </section>

          <section className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Service limitations
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              KlinGhana is provided as-is, and we are not liable for indirect damages or interruptions outside our control.
            </p>
          </section>

          <section className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Updates and acceptance
            </h2>
            <p className="leading-7" style={{ color: 'var(--text-secondary)' }}>
              We may update terms as needed; continued use of KlinGhana means you accept the revised terms.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
