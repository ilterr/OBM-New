import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Homepage3() {
  const services = [
    {
      title: 'Gardening & Maintenance',
      desc: 'Precision groundskeeping and outdoor care',
      path: '/gardening-maintenance',
      number: '01',
      accent: 'var(--accent-green)'
    },
    {
      title: 'Cleaning Services',
      desc: 'Systematic interior and communal cleaning',
      path: '/cleaning',
      number: '02',
      accent: 'var(--accent-blue)'
    },
    {
      title: 'Tree Surgery',
      desc: 'Professional arborist services',
      path: '/tree-surgery',
      number: '03',
      accent: 'var(--accent-orange)'
    },
    {
      title: 'Carpet Cleaning',
      desc: 'Deep-clean restoration for all surfaces',
      path: '/carpet-cleaning',
      number: '04',
      accent: 'var(--accent-steel)'
    }
  ]

  const benefits = [
    { label: 'Certified Technicians', value: 'All staff fully qualified' },
    { label: 'Response Time', value: '< 24 hours' },
    { label: 'Coverage Area', value: 'Greater London' },
    { label: 'Year Established', value: '2018' }
  ]

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@400;500;600;700;800;900&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

        :root {
          --bg-primary: #1a1d23;
          --bg-secondary: #23262d;
          --bg-tertiary: #2d3139;
          --text-primary: #e8e9ed;
          --text-secondary: #9ea3b0;
          --text-tertiary: #5a5f6d;
          --accent-orange: #ff6b35;
          --accent-green: #6ba368;
          --accent-blue: #4a90a4;
          --accent-steel: #8b92a3;
          --grid-line: rgba(255, 255, 255, 0.03);
        }

        * {
          font-family: 'IBM Plex Sans', sans-serif;
        }

        h1, h2, h3, h4, h5, h6, .title-font {
          font-family: 'Barlow Semi Condensed', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        /* Concrete texture background */
        .concrete-bg {
          position: relative;
          background:
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              var(--grid-line) 2px,
              var(--grid-line) 3px
            ),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              var(--grid-line) 2px,
              var(--grid-line) 3px
            ),
            radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.02) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(255, 107, 53, 0.03) 0%, transparent 50%),
            var(--bg-primary);
        }

        .concrete-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
        }

        /* Diagonal slice effect */
        .diagonal-slice {
          clip-path: polygon(0 0, 100% 0, 100% calc(100% - 80px), 0 100%);
        }

        /* Heavy shadow for depth */
        .construction-shadow {
          box-shadow:
            8px 8px 0px rgba(0, 0, 0, 0.3),
            16px 16px 0px rgba(0, 0, 0, 0.1);
        }

        /* Grid overlay */
        .blueprint-grid {
          background-image:
            repeating-linear-gradient(0deg, transparent, transparent 49px, var(--grid-line) 49px, var(--grid-line) 50px),
            repeating-linear-gradient(90deg, transparent, transparent 49px, var(--grid-line) 49px, var(--grid-line) 50px);
        }

        /* Number badge with industrial feel */
        .service-number {
          font-family: 'Barlow Semi Condensed', sans-serif;
          font-weight: 900;
          font-size: 120px;
          line-height: 1;
          opacity: 0.08;
          position: absolute;
          top: -20px;
          right: 20px;
          user-select: none;
        }

        /* Mechanical rotation */
        @keyframes rotate-gear {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .rotate-slow {
          animation: rotate-gear 60s linear infinite;
        }

        /* Sliding panel effect */
        .slide-panel {
          position: relative;
          overflow: hidden;
        }

        .slide-panel::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 107, 53, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .slide-panel:hover::after {
          left: 100%;
        }

        /* Warning stripe pattern */
        .warning-stripes {
          background: repeating-linear-gradient(
            45deg,
            var(--accent-orange),
            var(--accent-orange) 10px,
            #1a1d23 10px,
            #1a1d23 20px
          );
        }

        /* Technical spec list */
        .spec-list {
          border-left: 4px solid var(--accent-orange);
          padding-left: 20px;
        }

        /* Angular cut corners */
        .cut-corner {
          clip-path: polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%);
        }

        .cut-corner-bottom {
          clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);
        }
      `}</style>

      {/* Navigation - Industrial Header */}
      <nav className="relative z-50 px-6 py-6 border-b border-[var(--grid-line)]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-[var(--accent-orange)] flex items-center justify-center title-font font-black text-2xl text-[var(--bg-primary)] cut-corner">
              O
            </div>
            <div>
              <div className="title-font text-xl font-bold text-[var(--text-primary)] leading-none">
                Oakhill Block
              </div>
              <div className="text-xs text-[var(--text-secondary)] tracking-wider">
                MAINTENANCE
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <a href="#services" className="text-[var(--text-secondary)] hover:text-[var(--accent-orange)] transition-colors font-medium hidden md:block">
              SERVICES
            </a>
            <Link
              to="/contact"
              className="px-6 py-3 bg-[var(--accent-orange)] text-[var(--bg-primary)] title-font font-bold hover:bg-[#ff8557] transition-all duration-300 cut-corner"
            >
              REQUEST QUOTE
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section - Diagonal Split Layout */}
      <section className="relative px-6 py-20 overflow-hidden concrete-bg blueprint-grid">
        {/* Rotating gear decoration */}
        <div className="absolute top-20 right-10 w-64 h-64 opacity-5 rotate-slow pointer-events-none">
          <svg viewBox="0 0 100 100" fill="var(--text-primary)">
            <path d="M50,10 L55,20 L65,15 L60,25 L70,25 L65,35 L75,40 L65,45 L70,55 L60,50 L65,60 L55,55 L50,65 L45,55 L35,60 L40,50 L30,55 L35,45 L25,40 L35,35 L30,25 L40,25 L35,15 L45,20 Z M50,30 A20,20 0 1,1 50,70 A20,20 0 1,1 50,30 Z" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[600px]">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: '80px' }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="h-1 bg-[var(--accent-orange)] mb-8"
              />

              <h1 className="title-font text-7xl md:text-8xl font-black text-[var(--text-primary)] mb-6 leading-[0.9]">
                PROPERTY<br/>
                <span className="text-[var(--accent-orange)]">MAINTENANCE</span><br/>
                SPECIALISTS
              </h1>

              <div className="spec-list mb-8">
                <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-4">
                  Professional property care services for London residential blocks and individual properties.
                </p>
                <p className="text-base text-[var(--text-tertiary)] leading-relaxed">
                  Certified technicians. Systematic approach. Reliable results.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-[var(--accent-orange)] text-[var(--bg-primary)] title-font font-bold text-lg hover:bg-[#ff8557] transition-all duration-300 construction-shadow cut-corner-bottom"
                >
                  GET FREE ASSESSMENT
                </Link>
                <a
                  href="#services"
                  className="px-8 py-4 border-2 border-[var(--text-tertiary)] text-[var(--text-primary)] title-font font-bold text-lg hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)] transition-all duration-300"
                >
                  VIEW SERVICES
                </a>
              </div>

              {/* Technical specs grid */}
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={benefit.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="bg-[var(--bg-secondary)] p-4 border-l-2 border-[var(--accent-orange)]"
                  >
                    <div className="text-xs text-[var(--text-tertiary)] mb-1 uppercase tracking-wider">
                      {benefit.label}
                    </div>
                    <div className="title-font text-lg font-bold text-[var(--text-primary)]">
                      {benefit.value}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative"
            >
              <div className="relative">
                {/* Main image container with angular cut */}
                <div className="relative overflow-hidden construction-shadow cut-corner">
                  <div className="aspect-[4/5] bg-[var(--bg-secondary)]">
                    <img
                      src="/images/hero.png"
                      alt="OBM Professional Services"
                      className="w-full h-full object-cover opacity-90"
                    />
                  </div>
                  {/* Orange accent strip */}
                  <div className="absolute bottom-0 left-0 right-0 h-2 bg-[var(--accent-orange)]" />
                </div>

                {/* Overlapping stats panel */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-8 -left-8 bg-[var(--bg-secondary)] p-6 border-2 border-[var(--accent-orange)] cut-corner-bottom"
                >
                  <div className="title-font text-5xl font-black text-[var(--accent-orange)] mb-1">
                    500+
                  </div>
                  <div className="text-sm text-[var(--text-secondary)] uppercase tracking-wider">
                    Properties Serviced
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid - Industrial Layout */}
      <section id="services" className="py-24 px-6 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="h-1 w-20 bg-[var(--accent-orange)]" />
              <h2 className="title-font text-5xl md:text-6xl font-black text-[var(--text-primary)]">
                CORE SERVICES
              </h2>
            </div>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl">
              Four specialized divisions covering all aspects of property maintenance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Link
                  to={service.path}
                  className="block relative bg-[var(--bg-tertiary)] p-8 border-l-4 hover:border-l-8 transition-all duration-300 slide-panel group"
                  style={{ borderColor: service.accent }}
                >
                  {/* Large number background */}
                  <div className="service-number" style={{ color: service.accent }}>
                    {service.number}
                  </div>

                  <div className="relative z-10">
                    <div className="text-xs text-[var(--text-tertiary)] mb-2 uppercase tracking-widest">
                      Service {service.number}
                    </div>
                    <h3 className="title-font text-3xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent-orange)] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] mb-6">
                      {service.desc}
                    </p>

                    <div className="flex items-center gap-2 text-sm font-medium" style={{ color: service.accent }}>
                      <span className="uppercase tracking-wider">View Details</span>
                      <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-24 px-6 concrete-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="h-1 w-20 bg-[var(--accent-orange)] mb-8" />
              <h2 className="title-font text-5xl font-black text-[var(--text-primary)] mb-8">
                WHO WE<br/>SERVE
              </h2>

              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-[var(--bg-secondary)] p-6 border-l-4 border-[var(--accent-green)]"
                >
                  <h3 className="title-font text-2xl font-bold text-[var(--text-primary)] mb-3">
                    INDIVIDUAL RESIDENTS
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Homeowners and tenants requiring professional maintenance services for private properties.
                    One-off projects or regular maintenance contracts available.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-[var(--bg-secondary)] p-6 border-l-4 border-[var(--accent-blue)]"
                >
                  <h3 className="title-font text-2xl font-bold text-[var(--text-primary)] mb-3">
                    BLOCK MANAGERS
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Property management companies and block maintenance managers.
                    Scheduled services, emergency callouts, and comprehensive maintenance programs.
                  </p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-[var(--bg-secondary)] p-8 cut-corner">
                <h3 className="title-font text-2xl font-bold text-[var(--text-primary)] mb-6">
                  WHY CHOOSE OBM
                </h3>
                <div className="space-y-4">
                  {[
                    'Fully certified and insured technicians',
                    'Systematic quality control processes',
                    'Transparent fixed-price quotations',
                    'Same-day emergency response available',
                    'Comprehensive service documentation',
                    'Multi-year client retention rate: 94%'
                  ].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-1.5 h-1.5 bg-[var(--accent-orange)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--text-secondary)]">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[var(--accent-orange)] p-6 text-[var(--bg-primary)]">
                  <div className="title-font text-4xl font-black mb-2">24/7</div>
                  <div className="text-sm uppercase tracking-wider opacity-90">Emergency Line</div>
                </div>
                <div className="bg-[var(--bg-secondary)] p-6 border-2 border-[var(--accent-orange)]">
                  <div className="title-font text-4xl font-black text-[var(--accent-orange)] mb-2">ISO</div>
                  <div className="text-sm text-[var(--text-secondary)] uppercase tracking-wider">Certified</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section - Warning Stripe Design */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-[var(--bg-secondary)] p-12 md:p-16 construction-shadow cut-corner overflow-hidden"
          >
            {/* Warning stripe accent on left edge */}
            <div className="absolute left-0 top-0 bottom-0 w-4 warning-stripes" />

            <div className="relative z-10">
              <h2 className="title-font text-5xl md:text-6xl font-black text-[var(--text-primary)] mb-6">
                START YOUR<br/>
                <span className="text-[var(--accent-orange)]">PROJECT TODAY</span>
              </h2>
              <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-2xl">
                Request a detailed quote or schedule a site assessment.
                Our team will respond within 24 hours with a comprehensive proposal.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="px-10 py-5 bg-[var(--accent-orange)] text-[var(--bg-primary)] title-font font-bold text-xl hover:bg-[#ff8557] transition-all duration-300 cut-corner-bottom"
                >
                  REQUEST QUOTE
                </Link>
                <a
                  href="tel:02012345678"
                  className="px-10 py-5 border-2 border-[var(--text-tertiary)] text-[var(--text-primary)] title-font font-bold text-xl hover:border-[var(--accent-orange)] transition-all duration-300"
                >
                  020 1234 5678
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer - Technical Spec Style */}
      <footer className="py-16 px-6 bg-[var(--bg-primary)] border-t-2 border-[var(--accent-orange)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[var(--accent-orange)] flex items-center justify-center title-font font-black text-lg text-[var(--bg-primary)] cut-corner">
                  O
                </div>
                <div>
                  <div className="title-font font-bold text-[var(--text-primary)]">OAKHILL</div>
                  <div className="text-xs text-[var(--text-tertiary)]">MAINTENANCE</div>
                </div>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">
                Professional property maintenance specialists serving Greater London since 2018.
              </p>
            </div>

            <div>
              <h4 className="title-font font-bold text-[var(--text-primary)] mb-4">SERVICES</h4>
              <ul className="space-y-2">
                {services.map(service => (
                  <li key={service.path}>
                    <Link
                      to={service.path}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-orange)] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="title-font font-bold text-[var(--text-primary)] mb-4">CONTACT</h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li>020 1234 5678</li>
                <li>info@obm-london.co.uk</li>
                <li>London, United Kingdom</li>
              </ul>
            </div>

            <div>
              <h4 className="title-font font-bold text-[var(--text-primary)] mb-4">CERTIFICATIONS</h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li>ISO 9001 Certified</li>
                <li>Public Liability Insured</li>
                <li>SafeContractor Approved</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[var(--grid-line)] pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-[var(--text-tertiary)]">
                © 2026 Oakhill Block Maintenance Ltd. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-[var(--text-tertiary)]">
                <a href="#" className="hover:text-[var(--accent-orange)] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[var(--accent-orange)] transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
