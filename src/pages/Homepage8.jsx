import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Homepage8() {
  const services = [
    {
      title: 'Garden & Grounds',
      path: '/gardening-maintenance',
      desc: 'Expert horticultural care and seasonal maintenance for residential gardens and communal grounds.',
      number: '01'
    },
    {
      title: 'Professional Cleaning',
      path: '/cleaning',
      desc: 'Thorough cleaning services for communal areas, maintaining pristine living environments.',
      number: '02'
    },
    {
      title: 'Tree Care',
      path: '/tree-surgery',
      desc: 'Certified arborist services ensuring safety, health, and aesthetic appeal of your trees.',
      number: '03'
    },
    {
      title: 'Carpet Restoration',
      path: '/carpet-cleaning',
      desc: 'Deep-cleaning treatments that extend carpet life and refresh interior spaces.',
      number: '04'
    }
  ]

  return (
    <div className="min-h-screen bg-[#f9f7f4] text-[#1e3a5f]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');

        * {
          font-family: 'Inter', sans-serif;
        }

        .font-display {
          font-family: 'Outfit', sans-serif;
        }

        /* Geometric accent shapes */
        .geo-square {
          position: absolute;
          width: 120px;
          height: 120px;
          background: #d4735e;
          opacity: 0.08;
        }

        .geo-circle {
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 2px solid #d4735e;
          opacity: 0.12;
        }

        /* Trust badge */
        .trust-badge {
          background: white;
          border: 1.5px solid #e8e4df;
          padding: 16px 24px;
          border-radius: 8px;
          box-shadow: 0 2px 12px rgba(30, 58, 95, 0.06);
          transition: all 0.4s ease;
        }

        .trust-badge:hover {
          box-shadow: 0 4px 20px rgba(30, 58, 95, 0.12);
          transform: translateY(-2px);
        }

        /* Clean card */
        .clean-card {
          background: white;
          border: 1.5px solid #e8e4df;
          border-radius: 12px;
          padding: 32px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .clean-card:hover {
          border-color: #d4735e;
          box-shadow: 0 8px 32px rgba(30, 58, 95, 0.08);
          transform: translateY(-4px);
        }

        /* Accent line */
        .accent-line {
          height: 3px;
          background: linear-gradient(90deg, #d4735e 0%, #1e3a5f 100%);
        }

        /* Number badge */
        .number-badge {
          width: 56px;
          height: 56px;
          background: #f9f7f4;
          border: 2px solid #d4735e;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 20px;
          color: #d4735e;
        }

        /* Smooth underline */
        .smooth-underline {
          position: relative;
          display: inline-block;
        }

        .smooth-underline::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #d4735e;
          transition: width 0.5s ease;
        }

        .smooth-underline:hover::after {
          width: 100%;
        }
      `}</style>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-[#e8e4df]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-[#1e3a5f] rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white rounded-sm" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">Oakhill</div>
                <div className="text-[10px] text-gray-500 tracking-wider">Property Care</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-6"
            >
              <a href="#services" className="text-sm font-medium text-gray-600 hover:text-[#d4735e] transition hidden md:block">
                Services
              </a>
              <Link
                to="/contact"
                className="px-6 py-2.5 bg-[#d4735e] text-white font-semibold rounded-lg hover:bg-[#c26551] transition"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-24 bg-[#f9f7f4] overflow-hidden">
        {/* Geometric accents */}
        <div className="geo-square top-20 right-32 rotate-12" />
        <div className="geo-circle bottom-32 left-24" />

        <div className="max-w-7xl mx-auto">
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
                className="accent-line mb-8"
              />

              <h1 className="font-display text-6xl md:text-7xl font-bold text-[#1e3a5f] mb-6 leading-tight">
                Trusted Property<br/>
                Care for London
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-xl">
                Professional maintenance services built on transparency, reliability, and genuine care for your property.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#d4735e] text-white font-semibold rounded-lg hover:bg-[#c26551] transition-all duration-300 group"
                >
                  Schedule Assessment
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#1e3a5f] text-[#1e3a5f] font-semibold rounded-lg hover:bg-[#1e3a5f] hover:text-white transition-all duration-300"
                >
                  Our Services
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: '500+', label: 'Properties' },
                  { value: '6 years', label: 'Experience' },
                  { value: '98%', label: 'Retention' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <div className="font-display text-3xl font-bold text-[#d4735e] mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="clean-card space-y-6">
                <div className="pb-6 border-b border-gray-100">
                  <h3 className="font-display text-2xl font-bold text-[#1e3a5f] mb-4">
                    Why Clients Choose Us
                  </h3>
                </div>

                {[
                  { title: 'Transparent Pricing', desc: 'Clear quotes with no hidden fees. You know exactly what you\'re paying for.' },
                  { title: 'Certified Professionals', desc: 'All technicians are qualified, insured, and background-checked.' },
                  { title: 'Reliable Scheduling', desc: 'We arrive on time and complete work within agreed timeframes.' },
                  { title: 'Quality Guarantee', desc: 'If you\'re not satisfied, we\'ll make it right - that\'s our promise.' }
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-2 h-2 bg-[#d4735e] rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-[#1e3a5f] mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-5xl md:text-6xl font-bold text-[#1e3a5f] mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive property care delivered with professionalism and attention to detail
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={service.path} className="clean-card block group h-full">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="number-badge flex-shrink-0">
                      {service.number}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-2xl font-bold text-[#1e3a5f] mb-3 group-hover:text-[#d4735e] transition">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-[#d4735e] smooth-underline">
                    Learn More
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 px-6 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-8">
                Built on Trust,<br/>
                Proven by Results
              </h2>

              <div className="space-y-6">
                {[
                  'ISO 9001 Quality Management Certified',
                  'SafeContractor Health & Safety Approved',
                  'Full Public Liability Insurance',
                  'DBS-Checked Team Members',
                  '24-Hour Emergency Response',
                  'Fixed-Price Quotations'
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="trust-badge flex items-center gap-3"
                  >
                    <svg className="w-5 h-5 text-[#d4735e] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium text-[#1e3a5f]">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="clean-card bg-white"
            >
              <div className="mb-8">
                <div className="text-6xl font-display font-black text-[#d4735e] mb-3">98%</div>
                <div className="text-sm text-gray-600 uppercase tracking-wider">Client Retention Rate</div>
              </div>

              <blockquote className="text-lg text-gray-700 italic leading-relaxed mb-6">
                "Oakhill has maintained our residential block for three years. Their professionalism and reliability are exceptional. Highly recommended."
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-[#d4735e] to-[#1e3a5f] rounded-lg" />
                <div>
                  <div className="font-semibold text-[#1e3a5f]">Sarah Mitchell</div>
                  <div className="text-sm text-gray-600">Property Manager, Kensington</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="clean-card text-center bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] text-white"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to Experience<br/>
              Reliable Property Care?
            </h2>

            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Get a transparent quote and discover why property managers across London trust Oakhill.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-12 py-5 bg-[#d4735e] text-white font-bold text-lg rounded-lg hover:bg-[#c26551] transition-all duration-300 group"
            >
              Schedule Free Consultation
              <svg className="w-6 h-6 ml-3 transform group-hover:translate-x-2 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-[#f9f7f4] border-t border-[#e8e4df]">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#1e3a5f] rounded-lg flex items-center justify-center">
                  <div className="w-2.5 h-2.5 border-2 border-white rounded-sm" />
                </div>
                <div className="font-display font-bold text-lg text-[#1e3a5f]">Oakhill</div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Professional property maintenance serving London since 2020
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-[#1e3a5f] mb-4">Services</h4>
              <ul className="space-y-3 text-sm">
                {services.map(service => (
                  <li key={service.path}>
                    <Link to={service.path} className="text-gray-600 hover:text-[#d4735e] transition">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1e3a5f] mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>info@oakhill-london.co.uk</li>
                <li>020 1234 5678</li>
                <li>London, United Kingdom</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1e3a5f] mb-4">Accredited</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>ISO 9001 Certified</li>
                <li>SafeContractor</li>
                <li>CHAS Approved</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#e8e4df] pt-8 text-center">
            <p className="text-sm text-gray-500">
              © 2026 Oakhill Block Maintenance Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
