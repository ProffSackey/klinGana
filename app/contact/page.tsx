export default function ContactPage() {
  return (
    <div className="min-h-[80vh] py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-green-600">Contact Us</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Get in Touch with KlinGhana
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto leading-8" style={{ color: 'var(--text-secondary)' }}>
            Have questions about waste management, sanitation services, or partnership opportunities? Fill out the form below and our team will get back to you shortly.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8 shadow-2xl shadow-slate-950/10 backdrop-blur-md transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)' }}>
            <form className="space-y-6" action="#">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Proff Nana"
                  className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="proffnana@gmail.com"
                  className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="How can we help you?"
                  className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-green-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500/30"
              >
                Send Message
              </button>
            </form>
          </section>

          <aside className="space-y-8 rounded-3xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-8 shadow-2xl shadow-slate-950/10 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)' }}>
            <div>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                Reach Us Directly
              </h2>
              <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>
                Whether you want to ask about our platform, request support, or explore collaboration, we are here to help.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200/10 bg-white/5 p-5">
                <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Email
                </p>
                <a href="mailto:sackeyabednego8@gmail.com" className="text-sm text-green-500 hover:underline">
                  sackeyabednego8@gmail.com
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200/10 bg-white/5 p-5">
                <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Phone
                </p>
                <a href="tel:+233552233394" className="text-sm text-green-500 hover:underline">
                  055 223 3394
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200/10 bg-white/5 p-5">
                <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Office Hours
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Mon – Fri: 9:00 AM – 5:30 PM
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
