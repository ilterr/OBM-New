import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Homepage4() {
  const [hoveredService, setHoveredService] = useState(null)

  const services = [
    {
      title: 'Gardening',
      image: '/images/gardening.jpeg',
      path: '/gardening-maintenance',
      number: '01'
    },
    {
      title: 'Cleaning',
      image: '/images/cleaning.webp',
      path: '/cleaning',
      number: '02'
    },
    {
      title: 'Tree Surgery',
      image: '/images/tree-surgery.webp',
      path: '/tree-surgery',
      number: '03'
    },
    {
      title: 'Carpet Cleaning',
      image: '/images/carpet-cleaning.jpeg',
      path: '/carpet-cleaning',
      number: '04'
    }
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500&family=Crimson+Pro:wght@300;400&display=swap');

        .font-noto { font-family: 'Noto Sans JP', sans-serif; }
        .font-crimson { font-family: 'Crimson Pro', serif; }

        .zen-line {
          position: relative;
        }
        .zen-line::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 40px;
          height: 1px;
          background: currentColor;
          transform: translateY(-50%);
        }

        .minimal-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .minimal-hover:hover {
          opacity: 0.6;
        }

        .fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-noto text-sm tracking-widest font-light"
          >
            OAKHILL
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-8 font-noto text-xs tracking-wider"
          >
            <a href="#services" className="hover:opacity-60 transition">SERVICES</a>
            <Link
              to="/contact"
              className="px-6 py-2 border border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
            >
              CONTACT
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="font-noto text-xs tracking-widest text-gray-400 mb-8">
                LONDON PROPERTY MAINTENANCE
              </div>
              <h1 className="font-crimson text-7xl md:text-8xl font-light leading-none mb-12">
                Simplicity<br/>
                in Service
              </h1>
              <p className="font-noto text-base leading-relaxed text-gray-600 mb-12 max-w-md font-light">
                Oakhill Block Maintenance brings tranquility to property care through mindful attention,
                quiet excellence, and unwavering dedication to craft.
              </p>
              <Link
                to="/contact"
                className="inline-block font-noto text-xs tracking-widest px-8 py-4 border border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-500"
              >
                BEGIN CONVERSATION
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/van.webp"
                  alt="OBM"
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(20%) contrast(0.9)' }}
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 shadow-2xl">
                <div className="font-crimson text-5xl font-light mb-2">500+</div>
                <div className="font-noto text-xs tracking-widest text-gray-500">SATISFIED CLIENTS</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-12 h-px bg-gray-300 mx-auto mb-8" />
            <p className="font-crimson text-3xl md:text-4xl leading-relaxed text-gray-700 font-light">
              "We believe property maintenance is not merely a service,<br/>
              but an expression of care for the spaces we inhabit."
            </p>
            <div className="w-12 h-px bg-gray-300 mx-auto mt-8" />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="font-noto text-xs tracking-widest text-gray-400 mb-4">OUR SERVICES</div>
            <h2 className="font-crimson text-6xl font-light">Four Pillars</h2>
          </motion.div>

          <div className="space-y-1">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <Link
                  to={service.path}
                  className="block border-t border-gray-200 py-8 hover:bg-gray-50 transition-colors duration-300"
                >
                  <div className="grid md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-1 font-noto text-xs tracking-widest text-gray-400">
                      {service.number}
                    </div>
                    <div className="md:col-span-6">
                      <h3 className="font-crimson text-5xl font-light">{service.title}</h3>
                    </div>
                    <div className="md:col-span-4 overflow-hidden h-32">
                      <motion.img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        style={{ filter: 'grayscale(20%)' }}
                        animate={{
                          scale: hoveredService === index ? 1.1 : 1,
                          filter: hoveredService === index ? 'grayscale(0%)' : 'grayscale(20%)'
                        }}
                        transition={{ duration: 0.6 }}
                      />
                    </div>
                    <div className="md:col-span-1 font-noto text-xs tracking-widest text-right">
                      →
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
            <div className="border-t border-gray-200" />
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[16/9] overflow-hidden"
          >
            <img
              src="/images/hero.png"
              alt="Our Work"
              className="w-full h-full object-cover"
              style={{ filter: 'grayscale(20%) contrast(0.9)' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { title: 'Precision', desc: 'Every detail matters. We approach each task with meticulous care and unwavering attention.' },
              { title: 'Harmony', desc: 'Balance in all things. Our work integrates seamlessly with your property and lifestyle.' },
              { title: 'Integrity', desc: 'Honest communication. Transparent pricing. Dependable service. Always.' }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
              >
                <div className="w-8 h-px bg-gray-300 mb-8" />
                <h3 className="font-crimson text-3xl font-light mb-6">{value.title}</h3>
                <p className="font-noto text-sm leading-relaxed text-gray-600 font-light">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="font-noto text-xs tracking-widest text-gray-400 mb-8">
              START YOUR JOURNEY
            </div>
            <h2 className="font-crimson text-6xl md:text-7xl font-light mb-12">
              Let us care<br/>for your space
            </h2>
            <Link
              to="/contact"
              className="inline-block font-noto text-xs tracking-widest px-12 py-5 border border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-500"
            >
              CONTACT US
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16">
            <div>
              <div className="font-noto text-sm tracking-widest font-light mb-6">OAKHILL</div>
              <p className="font-noto text-xs text-gray-500 font-light leading-relaxed">
                Mindful property maintenance for discerning clients
              </p>
            </div>
            <div>
              <div className="font-noto text-xs tracking-widest text-gray-400 mb-6">SERVICES</div>
              <ul className="space-y-3 font-noto text-xs font-light">
                <li><Link to="/gardening-maintenance" className="hover:opacity-60 transition">Gardening</Link></li>
                <li><Link to="/cleaning" className="hover:opacity-60 transition">Cleaning</Link></li>
                <li><Link to="/tree-surgery" className="hover:opacity-60 transition">Tree Surgery</Link></li>
                <li><Link to="/carpet-cleaning" className="hover:opacity-60 transition">Carpet Cleaning</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-noto text-xs tracking-widest text-gray-400 mb-6">CONTACT</div>
              <ul className="space-y-3 font-noto text-xs font-light text-gray-600">
                <li>info@obm.com</li>
                <li>020 1234 5678</li>
                <li>London, United Kingdom</li>
              </ul>
            </div>
            <div>
              <div className="font-noto text-xs tracking-widest text-gray-400 mb-6">COMPANY</div>
              <ul className="space-y-3 font-noto text-xs font-light">
                <li><Link to="/contact" className="hover:opacity-60 transition">Contact</Link></li>
                <li className="text-gray-400 pt-4">© 2026 Oakhill</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
