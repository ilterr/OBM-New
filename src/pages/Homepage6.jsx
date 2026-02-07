import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Homepage6() {
  const services = [
    {
      title: 'Gardening & Grounds',
      path: '/gardening-maintenance',
      code: 'G-01',
      zone: 'Outdoor Services'
    },
    {
      title: 'Cleaning Services',
      path: '/cleaning',
      code: 'C-02',
      zone: 'Interior Services'
    },
    {
      title: 'Tree Surgery',
      path: '/tree-surgery',
      code: 'T-03',
      zone: 'Specialist Services'
    },
    {
      title: 'Carpet Cleaning',
      path: '/carpet-cleaning',
      code: 'C-04',
      zone: 'Interior Services'
    }
  ]

  return (
    <div className="min-h-screen bg-[#1a1d1f] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800;900&family=Roboto+Mono:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Public Sans', sans-serif;
        }

        .font-mono {
          font-family: 'Roboto Mono', monospace;
        }

        /* Hi-vis yellow accent */
        .hiviz-yellow {
          background-color: #FFD500;
          color: #1a1d1f;
        }

        .hiviz-border {
          border: 3px solid #FFD500;
        }

        /* Chevron pattern (like road markings) */
        .chevron-pattern {
          background-image: repeating-linear-gradient(
            45deg,
            #FFD500,
            #FFD500 20px,
            #1a1d1f 20px,
            #1a1d1f 40px
          );
        }

        /* Safety stripe */
        .safety-stripe {
          position: relative;
        }

        .safety-stripe::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 6px;
          height: 100%;
          background: repeating-linear-gradient(
            45deg,
            #FFD500,
            #FFD500 10px,
            #1a1d1f 10px,
            #1a1d1f 20px
          );
        }

        /* Service card with utility aesthetic */
        .utility-card {
          background: #23262a;
          border-left: 4px solid #FFD500;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .utility-card:hover {
          background: #2a2d32;
          border-left-width: 8px;
          transform: translateX(4px);
        }

        /* Roundel badge (inspired by TfL) */
        .roundel {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 4px solid #FFD500;
          display: flex;
          align-items: center;
          justify-center;
          font-weight: 900;
          font-size: 24px;
          background: #1a1d1f;
        }

        /* Zone indicator */
        .zone-indicator {
          background: linear-gradient(135deg, #2a2d32 0%, #23262a 100%);
          border: 2px solid #FFD500;
          padding: 4px 12px;
          font-size: 11px;
          letter-spacing: 1.5px;
          font-weight: 700;
          text-transform: uppercase;
        }

        /* Directional arrow */
        .direction-arrow {
          width: 40px;
          height: 40px;
          background: #FFD500;
          color: #1a1d1f;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 24px;
          transition: transform 0.3s ease;
        }

        .direction-arrow:hover {
          transform: translateX(8px);
        }

        /* Information sign style */
        .info-sign {
          background: #2a2d32;
          border: 3px solid #FFD500;
          padding: 24px;
        }
      `}</style>

      {/* Navigation - Transport Style */}
      <nav className="sticky top-0 z-50 bg-[#1a1d1f] border-b-4 border-[#FFD500]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div className="roundel text-[#FFD500]">O</div>
              <div>
                <div className="font-black text-xl tracking-tight">OAKHILL</div>
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Property Services</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-6"
            >
              <a href="#services" className="text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-[#FFD500] transition hidden md:block">
                Services
              </a>
              <Link
                to="/contact"
                className="px-6 py-3 hiviz-yellow font-black uppercase tracking-wider text-sm hover:bg-[#ffd500]/90 transition"
              >
                Contact
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Information Sign Style */}
      <section className="relative px-6 py-24 bg-[#1a1d1f]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <div className="inline-block zone-indicator text-[#FFD500]">
                  LONDON PROPERTY MAINTENANCE
                </div>
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none mb-8 tracking-tight">
                RELIABLE<br/>
                SERVICE<br/>
                <span className="text-[#FFD500]">NETWORK</span>
              </h1>

              <div className="safety-stripe pl-8 mb-10">
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  Professional property maintenance operating across Greater London.
                  Serving residential blocks and individual properties since 2020.
                </p>
                <p className="font-mono text-sm text-[#FFD500]">
                  SERVICE CODE: OBM-2020-LDN
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-10 py-5 hiviz-yellow font-black uppercase tracking-wider hover:bg-[#ffd500]/90 transition group"
                >
                  Request Service
                  <span className="ml-3 transform group-hover:translate-x-2 transition">→</span>
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-10 py-5 hiviz-border text-[#FFD500] font-black uppercase tracking-wider hover:bg-[#FFD500] hover:text-[#1a1d1f] transition"
                >
                  View Network
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="info-sign">
                <div className="space-y-8">
                  {[
                    { metric: '500+', label: 'Properties Maintained', code: 'PM-500' },
                    { metric: '24/7', label: 'Emergency Response', code: 'ER-247' },
                    { metric: '98%', label: 'Client Retention', code: 'CR-098' }
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-baseline gap-6 border-b-2 border-gray-700 pb-6 last:border-0"
                    >
                      <div className="text-6xl font-black text-[#FFD500]">{stat.metric}</div>
                      <div>
                        <div className="font-bold uppercase tracking-wider text-sm mb-1">{stat.label}</div>
                        <div className="font-mono text-xs text-gray-500">{stat.code}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Network - Route Map Style */}
      <section id="services" className="py-24 px-6 bg-[#23262a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-1 w-16 hiviz-yellow" />
              <span className="font-mono text-xs text-[#FFD500] uppercase tracking-widest">Service Network</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
              COMPREHENSIVE<br/>COVERAGE
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl">
              Four specialized service divisions operating across London's residential property network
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
                <Link to={service.path} className="utility-card block p-8 group">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="font-mono text-xs text-gray-500 mb-2">{service.code}</div>
                      <div className="zone-indicator inline-block text-[#FFD500] mb-4">
                        {service.zone}
                      </div>
                    </div>
                    <div className="direction-arrow">
                      →
                    </div>
                  </div>

                  <h3 className="text-3xl font-black mb-4 group-hover:text-[#FFD500] transition tracking-tight">
                    {service.title}
                  </h3>

                  <div className="font-mono text-sm text-gray-400 uppercase tracking-wider">
                    View Service Details
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators - Certification Style */}
      <section className="py-24 px-6 bg-[#1a1d1f]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Certified Operations',
                items: ['ISO 9001 Quality', 'SafeContractor', 'Public Liability', 'DBS Checked Staff'],
                code: 'CERT-01'
              },
              {
                title: 'Service Standards',
                items: ['24hr Response Time', 'Fixed Price Quotes', 'Quality Guarantee', 'Emergency Callout'],
                code: 'STD-02'
              },
              {
                title: 'Coverage Zones',
                items: ['Central London', 'Greater London', 'Zones 1-6', 'Emergency: All Areas'],
                code: 'ZONE-03'
              }
            ].map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="safety-stripe pl-8"
              >
                <div className="font-mono text-xs text-gray-500 mb-2">{section.code}</div>
                <h3 className="text-xl font-black mb-6 uppercase tracking-wide">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                      <div className="w-2 h-2 hiviz-yellow mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Warning Sign Style */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 chevron-pattern opacity-10" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="info-sign text-center"
          >
            <div className="font-mono text-xs text-[#FFD500] mb-6 tracking-widest">PROPERTY OWNERS & MANAGERS</div>

            <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight tracking-tight">
              READY TO<br/>
              <span className="text-[#FFD500]">ACTIVATE SERVICE?</span>
            </h2>

            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
              Contact our dispatch team for immediate assistance or schedule a property assessment.
              Response within 24 hours guaranteed.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-14 py-6 hiviz-yellow font-black text-lg uppercase tracking-wider hover:bg-[#ffd500]/90 transition group"
            >
              Activate Service
              <span className="ml-4 text-2xl transform group-hover:translate-x-3 transition">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer - Network Map Style */}
      <footer className="py-20 px-6 bg-[#0f1113] border-t-4 border-[#FFD500]">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="roundel text-[#FFD500] w-12 h-12 text-lg">O</div>
                <div className="font-black text-lg">OAKHILL</div>
              </div>
              <p className="text-sm text-gray-500">
                Professional property maintenance network serving Greater London since 2020
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs text-[#FFD500] mb-4 uppercase tracking-widest">Service Network</h4>
              <ul className="space-y-3 text-sm">
                {services.map(service => (
                  <li key={service.path}>
                    <Link to={service.path} className="text-gray-400 hover:text-[#FFD500] transition font-medium">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs text-[#FFD500] mb-4 uppercase tracking-widest">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>dispatch@obm-london.co.uk</li>
                <li>020 1234 5678</li>
                <li>London, United Kingdom</li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs text-[#FFD500] mb-4 uppercase tracking-widest">Certifications</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>ISO 9001 Certified</li>
                <li>SafeContractor</li>
                <li>CHAS Approved</li>
              </ul>
            </div>
          </div>

          <div className="border-t-2 border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © 2026 Oakhill Block Maintenance Ltd. All rights reserved.
            </p>
            <div className="font-mono text-xs text-gray-600">
              SERVICE-CODE: OBM-LDN-2020
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
