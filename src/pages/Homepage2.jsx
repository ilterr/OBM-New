import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Homepage2() {
  const services = [
    {
      title: 'Gardening & Maintenance',
      image: '/images/gardening.jpeg',
      path: '/gardening-maintenance',
      desc: 'Cultivating beautiful outdoor spaces with expert horticultural care and precision maintenance.'
    },
    {
      title: 'Cleaning Services',
      image: '/images/cleaning.webp',
      path: '/cleaning',
      desc: 'Meticulous attention to detail in every communal area, ensuring pristine living environments.'
    },
    {
      title: 'Tree Surgery',
      image: '/images/tree-surgery.webp',
      path: '/tree-surgery',
      desc: 'Skilled arborists providing comprehensive tree care with environmental sensitivity.'
    },
    {
      title: 'Carpet Cleaning',
      image: '/images/carpet-cleaning.jpeg',
      path: '/carpet-cleaning',
      desc: 'Professional deep cleaning that restores and preserves your carpets and upholstery.'
    }
  ]

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#2c2820]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Lato:wght@300;400&display=swap');

        .font-cormorant { font-family: 'Cormorant Garamond', serif; }
        .font-lato { font-family: 'Lato', sans-serif; }

        .elegant-line {
          position: relative;
        }
        .elegant-line::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 60px;
          height: 1px;
          background: linear-gradient(to right, #8b7355, transparent);
        }

        .service-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .service-card:hover {
          transform: translateY(-8px);
        }
        .service-card:hover .service-image {
          transform: scale(1.05);
        }

        .noise-texture {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-8 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="font-cormorant text-2xl font-semibold tracking-wider"
          >
            OAKHILL
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="font-lato text-sm uppercase tracking-widest px-6 py-3 border border-[#2c2820] hover:bg-[#2c2820] hover:text-white transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <motion.img
            src="/images/van.webp"
            alt="OBM Van"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.85) saturate(0.9)' }}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#faf8f5]/95 via-[#faf8f5]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-none mb-6 elegant-line inline-block">
              Elevating<br/>Property Care
            </h1>
            <p className="font-lato text-lg text-[#5a5349] mb-8 leading-relaxed max-w-lg">
              Oakhill Block Maintenance delivers exceptional property services with refined attention to detail,
              ensuring your spaces reflect the quality they deserve.
            </p>
            <div className="flex gap-4">
              <Link
                to="/contact"
                className="font-lato text-sm uppercase tracking-widest px-8 py-4 bg-[#8b7355] text-white hover:bg-[#6d5940] transition-all duration-300"
              >
                Request a Quote
              </Link>
              <a
                href="#services"
                className="font-lato text-sm uppercase tracking-widest px-8 py-4 border border-[#2c2820] hover:bg-[#2c2820] hover:text-white transition-all duration-300"
              >
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-32 px-8 noise-texture">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-light mb-8 elegant-line inline-block">
              Trusted by London's Finest Properties
            </h2>
            <p className="font-lato text-lg text-[#5a5349] leading-relaxed max-w-3xl mx-auto">
              For over a decade, we've provided comprehensive maintenance solutions to residential blocks
              and individual properties throughout London. Our commitment to excellence and personalized
              service has made us the preferred choice for discerning property managers and residents alike.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-light mb-4 elegant-line inline-block">
              Our Services
            </h2>
            <p className="font-lato text-[#5a5349] max-w-2xl">
              Comprehensive property care tailored to your specific needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="service-card group"
              >
                <div className="overflow-hidden mb-6">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-image w-full h-80 object-cover transition-transform duration-500"
                  />
                </div>
                <h3 className="font-cormorant text-4xl font-semibold mb-3">{service.title}</h3>
                <p className="font-lato text-[#5a5349] mb-6 leading-relaxed">{service.desc}</p>
                <Link
                  to={service.path}
                  className="font-lato text-sm uppercase tracking-widest text-[#8b7355] hover:text-[#2c2820] transition inline-flex items-center gap-2 group"
                >
                  Learn More
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image Section */}
      <section className="py-32 px-8 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="/images/hero.png"
                alt="OBM Team"
                className="w-full h-[600px] object-cover shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-cormorant text-5xl font-light mb-6 elegant-line inline-block">
                Why Choose Oakhill
              </h2>
              <div className="space-y-8 font-lato">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Experienced Professionals</h3>
                  <p className="text-[#5a5349] leading-relaxed">
                    Our skilled team brings decades of combined expertise in property maintenance,
                    ensuring every task is completed to the highest standard.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Personalized Service</h3>
                  <p className="text-[#5a5349] leading-relaxed">
                    We understand that every property is unique. Our flexible approach adapts to
                    your specific requirements and schedule.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Reliable & Trustworthy</h3>
                  <p className="text-[#5a5349] leading-relaxed">
                    Punctuality, transparency, and accountability are at the heart of everything we do.
                    Your property is in safe hands.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-8 bg-[#2c2820] text-white noise-texture">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-cormorant text-6xl md:text-7xl font-light mb-8">
              Let's Begin
            </h2>
            <p className="font-lato text-lg text-white/80 mb-12 leading-relaxed">
              Schedule a consultation to discuss how we can enhance<br/>
              your property's maintenance and care.
            </p>
            <Link
              to="/contact"
              className="font-lato text-sm uppercase tracking-widest px-10 py-5 bg-[#8b7355] text-white hover:bg-[#6d5940] transition-all duration-300 inline-block"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 bg-[#faf8f5] border-t border-[#2c2820]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <h4 className="font-cormorant text-2xl mb-4">Oakhill</h4>
              <p className="font-lato text-sm text-[#5a5349]">
                Excellence in property maintenance since 2020
              </p>
            </div>
            <div>
              <h5 className="font-lato text-sm uppercase tracking-widest mb-4">Services</h5>
              <ul className="space-y-2 font-lato text-sm text-[#5a5349]">
                <li><Link to="/gardening-maintenance" className="hover:text-[#2c2820] transition">Gardening</Link></li>
                <li><Link to="/cleaning" className="hover:text-[#2c2820] transition">Cleaning</Link></li>
                <li><Link to="/tree-surgery" className="hover:text-[#2c2820] transition">Tree Surgery</Link></li>
                <li><Link to="/carpet-cleaning" className="hover:text-[#2c2820] transition">Carpet Cleaning</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-lato text-sm uppercase tracking-widest mb-4">Contact</h5>
              <ul className="space-y-2 font-lato text-sm text-[#5a5349]">
                <li>info@obm.com</li>
                <li>020 1234 5678</li>
                <li>London, United Kingdom</li>
              </ul>
            </div>
            <div>
              <h5 className="font-lato text-sm uppercase tracking-widest mb-4">Company</h5>
              <ul className="space-y-2 font-lato text-sm text-[#5a5349]">
                <li><Link to="/contact" className="hover:text-[#2c2820] transition">Contact Us</Link></li>
                <li className="text-xs pt-4">© 2026 Oakhill Block Maintenance</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
