import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Homepage7() {
  const services = [
    {
      title: 'Gardening & Grounds',
      path: '/gardening-maintenance',
      desc: 'Professional horticultural maintenance for residential estates and communal gardens.',
      metric: '500+ estates maintained'
    },
    {
      title: 'Cleaning Services',
      path: '/cleaning',
      desc: 'Comprehensive cleaning solutions for communal areas and residential properties.',
      metric: '10,000+ hours annually'
    },
    {
      title: 'Tree Surgery',
      path: '/tree-surgery',
      desc: 'Certified arborist services with full safety compliance and insurance.',
      metric: 'ISO certified operations'
    },
    {
      title: 'Carpet Cleaning',
      path: '/carpet-cleaning',
      desc: 'Advanced deep-cleaning techniques for high-traffic residential spaces.',
      metric: '98% satisfaction rate'
    }
  ]

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

        * {
          font-family: 'Inter', sans-serif;
        }

        .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }

        /* Scan line effect */
        .scan-lines {
          position: relative;
        }

        .scan-lines::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 198, 255, 0.03) 2px,
            rgba(0, 198, 255, 0.03) 4px
          );
          pointer-events: none;
          z-index: 1;
        }

        /* Gradient mesh background */
        .gradient-mesh {
          background:
            radial-gradient(circle at 20% 20%, rgba(0, 198, 255, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(0, 140, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 60%, rgba(0, 100, 200, 0.08) 0%, transparent 50%);
        }

        /* Data grid pattern */
        .data-grid {
          background-image:
            linear-gradient(rgba(0, 198, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 198, 255, 0.05) 1px, transparent 1px);
          background-size: 30px 30px;
        }

        /* Glowing line accent */
        .glow-line {
          box-shadow: 0 0 20px rgba(0, 198, 255, 0.5), 0 0 40px rgba(0, 198, 255, 0.2);
        }

        /* Card hover effect */
        .service-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(0, 198, 255, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .service-card:hover::before {
          left: 100%;
        }

        .service-card:hover {
          border-color: rgba(0, 198, 255, 0.4);
          transform: translateX(8px);
          background: linear-gradient(135deg, rgba(0, 198, 255, 0.08) 0%, rgba(0, 140, 255, 0.04) 100%);
        }

        /* Stats number animation */
        .stat-number {
          background: linear-gradient(135deg, #00c6ff 0%, #0088ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-feature-settings: 'tnum';
        }

        /* Animated underline */
        .animated-link {
          position: relative;
          display: inline-block;
        }

        .animated-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #00c6ff, #0088ff);
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animated-link:hover::after {
          width: 100%;
        }

        /* Precision border */
        .precision-border {
          position: relative;
        }

        .precision-border::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 40px;
          height: 2px;
          background: #00c6ff;
        }

        .precision-border::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 2px;
          height: 40px;
          background: #00c6ff;
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d1117]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#00c6ff] to-[#0088ff] flex items-center justify-center font-bold text-lg">
                O
              </div>
              <div>
                <div className="font-bold text-lg tracking-tight">Oakhill</div>
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Maintenance</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-6"
            >
              <a href="#services" className="text-sm font-medium text-gray-400 hover:text-[#00c6ff] transition hidden md:block uppercase tracking-wider">
                Services
              </a>
              <Link
                to="/contact"
                className="px-6 py-2.5 bg-gradient-to-r from-[#00c6ff] to-[#0088ff] text-white font-semibold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-[#00c6ff]/30 transition"
              >
                Contact
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 gradient-mesh scan-lines">
        <div className="absolute inset-0 data-grid opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto w-full py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '60px' }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="h-1 bg-gradient-to-r from-[#00c6ff] to-transparent mb-8 glow-line"
              />

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-8 tracking-tight">
                PROPERTY<br/>
                MAINTENANCE<br/>
                <span className="stat-number">EXCELLENCE</span>
              </h1>

              <div className="space-y-4 mb-10 pl-6 border-l-2 border-[#00c6ff]/30">
                <p className="text-lg text-gray-300 leading-relaxed">
                  Professional property care services for London's residential blocks.
                  Systematic, reliable, certified.
                </p>
                <p className="font-mono text-sm text-[#00c6ff]">
                  SERVING GREATER LONDON SINCE 2020
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#00c6ff] to-[#0088ff] text-white font-bold text-sm uppercase tracking-wider hover:shadow-xl hover:shadow-[#00c6ff]/30 transition group"
                >
                  Request Assessment
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#00c6ff]/40 text-[#00c6ff] font-bold text-sm uppercase tracking-wider hover:bg-[#00c6ff]/10 transition"
                >
                  View Services
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="precision-border bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-12">
                <div className="space-y-10">
                  {[
                    { label: 'Properties Served', value: '500+' },
                    { label: 'Annual Service Hours', value: '10K+' },
                    { label: 'Client Retention', value: '98%' }
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="border-b border-white/5 pb-8 last:border-0"
                    >
                      <div className="stat-number text-6xl font-black mb-2">{stat.value}</div>
                      <div className="font-mono text-xs text-gray-500 uppercase tracking-widest">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-[#161b22] relative">
        <div className="absolute inset-0 data-grid opacity-30" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-[#00c6ff] to-transparent glow-line" />
              <span className="font-mono text-xs text-[#00c6ff] uppercase tracking-widest">Core Services</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
              COMPREHENSIVE<br/>PROPERTY SOLUTIONS
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl">
              Four specialized service divisions covering every aspect of residential property maintenance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={service.path} className="block service-card p-8 h-full group">
                  <div className="flex items-start justify-between mb-6">
                    <div className="font-mono text-xs text-[#00c6ff]/60 uppercase tracking-widest">
                      0{index + 1}
                    </div>
                    <svg className="w-6 h-6 text-[#00c6ff] transform group-hover:translate-x-2 group-hover:translate-y-[-8px] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 group-hover:text-[#00c6ff] transition">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="font-mono text-xs text-[#00c6ff]/80 uppercase tracking-wider">
                    {service.metric}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-32 px-6 bg-[#0d1117] gradient-mesh">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Certified Operations',
                items: ['ISO 9001 Quality Management', 'SafeContractor Approved', 'CHAS Accredited', 'Full Public Liability Insurance']
              },
              {
                title: 'Professional Standards',
                items: ['DBS-Checked Staff', 'Industry-Certified Technicians', 'Ongoing Skills Training', 'Quality Control Processes']
              },
              {
                title: 'Service Guarantee',
                items: ['24/7 Emergency Response', 'Fixed-Price Quotations', 'Comprehensive Documentation', '98% Client Retention']
              }
            ].map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="h-px w-12 bg-gradient-to-r from-[#00c6ff] to-transparent mb-6 glow-line" />
                <h3 className="text-xl font-bold mb-6 uppercase tracking-wide">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                      <div className="w-1.5 h-1.5 bg-[#00c6ff] mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-[#161b22] relative overflow-hidden">
        <div className="absolute inset-0 data-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00c6ff]/10 via-transparent to-[#0088ff]/10" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#00c6ff] to-transparent mx-auto mb-12 glow-line" />

            <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tight">
              READY TO ELEVATE<br/>
              YOUR <span className="stat-number">PROPERTY CARE</span>?
            </h2>

            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              Get a comprehensive property assessment and detailed service proposal.
              Our team responds within 24 hours.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-12 py-5 bg-gradient-to-r from-[#00c6ff] to-[#0088ff] text-white font-bold text-base uppercase tracking-wider hover:shadow-2xl hover:shadow-[#00c6ff]/40 transition group"
            >
              Get Started Today
              <svg className="w-5 h-5 ml-3 transform group-hover:translate-x-2 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-[#0d1117] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-[#00c6ff] to-[#0088ff] flex items-center justify-center font-bold text-sm">
                  O
                </div>
                <div className="font-bold">Oakhill</div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Professional property maintenance for London residential estates since 2020
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs text-[#00c6ff] mb-4 uppercase tracking-widest">Services</h4>
              <ul className="space-y-3 text-sm">
                {services.map(service => (
                  <li key={service.path}>
                    <Link to={service.path} className="text-gray-400 hover:text-[#00c6ff] transition animated-link">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs text-[#00c6ff] mb-4 uppercase tracking-widest">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>info@obm-london.co.uk</li>
                <li>020 1234 5678</li>
                <li>London, United Kingdom</li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs text-[#00c6ff] mb-4 uppercase tracking-widest">Accreditations</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>ISO 9001 Certified</li>
                <li>SafeContractor</li>
                <li>CHAS Approved</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © 2026 Oakhill Block Maintenance Ltd. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-600">
              <a href="#" className="hover:text-[#00c6ff] transition">Privacy</a>
              <a href="#" className="hover:text-[#00c6ff] transition">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
