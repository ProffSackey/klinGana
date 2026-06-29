import Hero from '../components/Hero';

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Environmental Crisis Section */}
      <section className="py-20 transition-colors duration-300" style={{ backgroundColor: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              The Environmental Crisis
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Our planet faces unprecedented challenges from poor waste management and environmental degradation
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.1s' }}>
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Waste Pollution</h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Improper waste disposal contributes to 8% of global greenhouse gas emissions. Plastic waste alone kills over 1 million marine animals annually.
              </p>
            </div>

            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Health Impacts</h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Poor sanitation causes 2.2 million deaths annually, including 1.5 million children under 5. Contaminated water spreads diseases like cholera and dysentery.
              </p>
            </div>

            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Economic Burden</h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Poor waste management costs cities billions annually in healthcare, cleanup, and lost productivity. In developing countries, it represents up to 7% of GDP.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Good Sanitation Section */}
      <section className="py-20 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
              The Power of Good Sanitation
            </h2>
            <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Proper sanitation is the foundation of healthy communities. It prevents disease, protects the environment, and improves quality of life for everyone.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto">
            <div className="scroll-reveal flex flex-col items-center text-center hover-lift transition-all duration-300" style={{ animationDelay: '0.1s' }}>
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Disease Prevention</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Clean water and proper waste disposal prevent waterborne diseases affecting millions worldwide.</p>
            </div>

            <div className="scroll-reveal flex flex-col items-center text-center hover-lift transition-all duration-300" style={{animationDelay: '0.2s'}}>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Environmental Protection</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Proper sanitation prevents pollution of rivers, lakes, and oceans, protecting wildlife and ecosystems.</p>
            </div>

            <div className="scroll-reveal flex flex-col items-center text-center hover-lift transition-all duration-300" style={{ animationDelay: '0.2s' }}>
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Community Health</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Clean environments reduce stress, improve mental health, and create safer spaces for families.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Healthy Living Section */}
      <section className="py-20 transition-colors duration-300" style={{ backgroundColor: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Healthy Living Starts with Clean Environments
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              The connection between environmental health and personal well-being is undeniable
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center scroll-reveal hover-lift transition-all duration-300" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 hover-glow transition-all duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Physical Health</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Clean air, water, and surroundings reduce respiratory issues, allergies, and chronic diseases.
              </p>
            </div>

            <div className="text-center scroll-reveal hover-lift transition-all duration-300" style={{animationDelay: '0.2s'}}>
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 hover-glow transition-all duration-300">
                <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Mental Well-being</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Green spaces and clean environments reduce stress and improve mental health outcomes.
              </p>
            </div>

            <div className="text-center scroll-reveal hover-lift transition-all duration-300" style={{animationDelay: '0.3s'}}>
              <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 hover-glow transition-all duration-300">
                <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Community Benefits</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Clean neighborhoods foster social connections and community pride.
              </p>
            </div>

            <div className="text-center scroll-reveal hover-lift transition-all duration-300" style={{animationDelay: '0.4s'}}>
              <div className="w-16 h-16 bg-teal-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 hover-glow transition-all duration-300">
                <svg className="w-8 h-8 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Economic Savings</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Preventive healthcare through clean environments saves billions in medical costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Statistics Section */}
      <section className="py-20 transition-colors duration-300" style={{ backgroundColor: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Global Waste Management Facts
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Understanding the scale and impact of waste management challenges worldwide
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.1s' }}>
              <div className="text-4xl font-bold mb-3" style={{ color: 'var(--accent)' }}>2.3B</div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>People Without Access</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Over 2.3 billion people lack access to proper sanitation facilities, impacting health and development.
              </p>
            </div>

            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.2s' }}>
              <div className="text-4xl font-bold mb-3" style={{ color: 'var(--accent)' }}>2.01B</div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Annual Waste</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                The world generates approximately 2.01 billion tonnes of solid waste annually, with only 5-6% being recycled.
              </p>
            </div>

            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.3s' }}>
              <div className="text-4xl font-bold mb-3" style={{ color: 'var(--accent)' }}>$375B</div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Economic Cost</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                The global economic cost of poor sanitation reaches $375 billion annually in lost productivity and healthcare.
              </p>
            </div>

            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.4s' }}>
              <div className="text-4xl font-bold mb-3" style={{ color: 'var(--accent)' }}>1.5M</div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Child Deaths</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Nearly 1.5 million children under five die annually from water, sanitation, and hygiene-related illnesses.
              </p>
            </div>

            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.5s' }}>
              <div className="text-4xl font-bold mb-3" style={{ color: 'var(--accent)' }}>91%</div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Untreated Wastewater</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Approximately 91% of wastewater is released into the environment untreated, contaminating ecosystems.
              </p>
            </div>

            <div className="scroll-reveal rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', animationDelay: '0.6s' }}>
              <div className="text-4xl font-bold mb-3" style={{ color: 'var(--accent)' }}>8%</div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>GHG Emissions</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Poor waste management contributes 8% of global greenhouse gas emissions, aggravating climate change.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500/10 via-blue-500/10 to-green-500/10 rounded-2xl p-8 border" style={{ borderColor: 'var(--card-border)' }}>
            <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Did You Know?</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)' }}>Every 1% increase in recycling can create 4-6 jobs while reducing waste in landfills</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)' }}>Proper waste segregation at source can reduce landfill burden by 40-60%</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)' }}>IoT-enabled waste management can reduce collection costs by 25-30% through optimized routes</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)' }}>Smart bins with real-time monitoring prevent overflow incidents and service delays</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KlinGhana Solution Section */}
      <section className="py-20 transition-colors duration-300" style={{ backgroundColor: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              How KlinGhana Makes a Difference
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Our IoT-powered smart waste management system addresses these challenges head-on
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Real-time Monitoring</h3>
              <p className="leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                IoT sensors track fill levels, preventing overflow and optimizing collection routes.
              </p>
              <div className="text-sm text-green-400 font-medium">Reduces collection costs by 30%</div>
            </div>

            <div className="rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Predictive Maintenance</h3>
              <p className="leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                AI-powered alerts prevent equipment failures and ensure reliable service.
              </p>
              <div className="text-sm text-blue-400 font-medium">Improves system uptime by 95%</div>
            </div>

            <div className="rounded-2xl p-8 border hover-glow transition-all duration-300 hover-lift" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Data-Driven Decisions</h3>
              <p className="leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                Comprehensive analytics help cities plan better waste management strategies.
              </p>
              <div className="text-sm text-purple-400 font-medium">Reduces environmental impact by 40%</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
