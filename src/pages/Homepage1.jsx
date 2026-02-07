import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Homepage1() {
  const services = [
    {
      title: 'GARDENING & MAINTENANCE',
      image: '/images/gardening.jpeg',
      path: '/gardening-maintenance',
      desc: 'Expert grounds care and outdoor maintenance'
    },
    {
      title: 'CLEANING SERVICES',
      image: '/images/cleaning.webp',
      path: '/cleaning',
      desc: 'Internal and communal area deep cleaning'
    },
    {
      title: 'TREE SURGERY',
      image: '/images/tree-surgery.webp',
      path: '/tree-surgery',
      desc: 'Professional arborist and tree care services'
    },
    {
      title: 'CARPET CLEANING',
      image: '/images/carpet-cleaning.jpeg',
      path: '/carpet-cleaning',
      desc: 'Specialist carpet and upholstery cleaning'
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;700&display=swap');

        .font-bebas { font-family: 'Bebas Neue', sans-serif; }
        .font-ibm { font-family: 'IBM Plex Mono', monospace; }

        .brutalist-border {
          border: 4px solid #fff;
          box-shadow: 8px 8px 0 rgba(255, 255, 255, 0.2);
        }

        .brutalist-hover:hover {
          transform: translate(4px, 4px);
          box-shadow: 4px 4px 0 rgba(255, 255, 255, 0.2);
        }
      `}</style>

      {/* Hero Section */}
      <motion.section
        className="relative bg-black py-20 md:py-32 lg:py-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative z-10 w-full px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="brutalist-border bg-black p-6 md:p-12 lg:p-16 inline-block max-w-3xl">
                <h1 className="font-bebas text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none mb-4 md:mb-6">
                  OAKHILL<br/>BLOCK<br/>MAINTENANCE
                </h1>
                <p className="font-ibm text-xs sm:text-sm text-gray-300 mb-6 md:mb-8 max-w-md leading-relaxed">
                  Professional property maintenance serving London's residential blocks and individual properties. Trusted by residents and block managers since 2020.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <Link
                    to="/contact"
                    className="brutalist-border brutalist-hover bg-white text-black px-6 md:px-8 py-3 md:py-4 font-bebas text-lg md:text-xl transition-all duration-200 inline-block text-center"
                  >
                    REQUEST QUOTE
                  </Link>
                  <a
                    href="#services"
                    className="brutalist-border brutalist-hover bg-black px-6 md:px-8 py-3 md:py-4 font-bebas text-lg md:text-xl transition-all duration-200 inline-block text-center"
                  >
                    VIEW SERVICES
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Services Grid */}
      <section id="services" className="py-20 px-4 bg-white text-black">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="font-bebas text-4xl sm:text-5xl md:text-7xl mb-4"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            OUR SERVICES
          </motion.h2>
          <p className="font-ibm text-xs sm:text-sm mb-16 text-gray-600 max-w-2xl">
            Comprehensive property care solutions for residential blocks and individual properties across London.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="brutalist-border brutalist-hover bg-black text-white transition-all duration-200"
              >
                <div className="p-6 md:p-8">
                  <h3 className="font-bebas text-2xl sm:text-3xl md:text-4xl mb-2 md:mb-3">{service.title}</h3>
                  <p className="font-ibm text-xs sm:text-sm text-gray-300 mb-4 md:mb-6 leading-relaxed">{service.desc}</p>
                  <Link
                    to={service.path}
                    className="font-ibm text-xs sm:text-sm underline hover:text-gray-300 transition"
                  >
                    LEARN MORE →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-8 md:mb-12 leading-tight">
              WHY CHOOSE<br/>OAKHILL BLOCK<br/>MAINTENANCE?
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 font-ibm text-xs sm:text-sm">
              <div className="brutalist-border p-5 md:p-6">
                <div className="text-3xl md:text-4xl font-bebas mb-2">01</div>
                <h3 className="font-bold mb-2 text-sm md:text-base">PROFESSIONAL SERVICE</h3>
                <p className="text-gray-400 leading-relaxed">Fully trained technicians with years of experience in property maintenance and care.</p>
              </div>
              <div className="brutalist-border p-5 md:p-6">
                <div className="text-3xl md:text-4xl font-bebas mb-2">02</div>
                <h3 className="font-bold mb-2 text-sm md:text-base">RELIABLE SCHEDULING</h3>
                <p className="text-gray-400 leading-relaxed">On-time service delivery with flexible booking options for residents and property managers.</p>
              </div>
              <div className="brutalist-border p-5 md:p-6">
                <div className="text-3xl md:text-4xl font-bebas mb-2">03</div>
                <h3 className="font-bold mb-2 text-sm md:text-base">COMPETITIVE RATES</h3>
                <p className="text-gray-400 leading-relaxed">Transparent pricing with no hidden fees. Quality service at fair market rates.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-4 bg-white text-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bebas text-5xl sm:text-6xl md:text-8xl mb-6 leading-none">
              READY TO START?
            </h2>
            <p className="font-ibm text-xs sm:text-sm mb-12 text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Contact us for a free consultation and quote. We serve residential customers and block maintenance managers across London.
            </p>
            <Link
              to="/contact"
              className="brutalist-border brutalist-hover bg-black text-white px-10 md:px-12 py-5 md:py-6 font-bebas text-2xl md:text-3xl transition-all duration-200 inline-block"
            >
              GET IN TOUCH
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 md:py-16 px-4 border-t-4 border-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 font-ibm text-xs sm:text-sm">
            <div>
              <h4 className="font-bebas text-xl md:text-2xl mb-4">SERVICES</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/gardening-maintenance" className="hover:text-white transition">Gardening & Maintenance</Link></li>
                <li><Link to="/cleaning" className="hover:text-white transition">Cleaning Services</Link></li>
                <li><Link to="/tree-surgery" className="hover:text-white transition">Tree Surgery</Link></li>
                <li><Link to="/carpet-cleaning" className="hover:text-white transition">Carpet Cleaning</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bebas text-xl md:text-2xl mb-4">CONTACT</h4>
              <ul className="space-y-2 text-gray-400 leading-relaxed">
                <li>info@obm.com</li>
                <li>020 1234 5678</li>
                <li>London, UK</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bebas text-xl md:text-2xl mb-4">COMPANY</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
                <li className="pt-2">© 2026 Oakhill Block Maintenance</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
