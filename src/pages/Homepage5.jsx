import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Homepage5() {
  const services = [
    {
      title: 'Gardening & Maintenance',
      image: '/images/gardening.jpeg',
      path: '/gardening-maintenance',
      tag: 'Outdoor Excellence'
    },
    {
      title: 'Cleaning Services',
      image: '/images/cleaning.webp',
      path: '/cleaning',
      tag: 'Pristine Spaces'
    },
    {
      title: 'Tree Surgery',
      image: '/images/tree-surgery.webp',
      path: '/tree-surgery',
      tag: 'Expert Arboriculture'
    },
    {
      title: 'Carpet Cleaning',
      image: '/images/carpet-cleaning.jpeg',
      path: '/carpet-cleaning',
      tag: 'Deep Restoration'
    }
  ]

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;700;900&family=Archivo:wght@300;400;600&display=swap');

        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-archivo { font-family: 'Archivo', sans-serif; }

        .text-outline {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
          -webkit-text-fill-color: transparent;
        }

        .clip-diagonal {
          clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
        }

        .editorial-hover {
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .editorial-hover:hover {
          transform: scale(1.02);
        }

        .editorial-hover:hover img {
          transform: scale(1.1);
          filter: saturate(1.2);
        }

        .grain {
          background-image:
            repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,.03) 2px, rgba(255,255,255,.03) 4px);
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16 py-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-playfair text-3xl font-bold italic"
          >
            Oakhill
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-8"
          >
            <a href="#services" className="font-archivo text-sm hover:text-amber-400 transition hidden md:block">
              Services
            </a>
            <Link
              to="/contact"
              className="font-archivo text-sm px-6 py-3 bg-amber-400 text-zinc-950 hover:bg-amber-300 transition-colors font-semibold"
            >
              Let's Talk
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden grain">
        <div className="absolute inset-0">
          <img
            src="/images/van.webp"
            alt="OBM"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-8 lg:px-16 py-32 w-full">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="font-archivo text-xs tracking-[0.3em] text-amber-400 mb-8">
                EST. 2020 — LONDON
              </div>
              <h1 className="font-playfair font-black mb-6">
                <div className="text-8xl lg:text-[12rem] leading-none mb-4">
                  Property
                </div>
                <div className="text-8xl lg:text-[12rem] leading-none text-outline">
                  Perfected
                </div>
              </h1>
              <p className="font-archivo text-xl lg:text-2xl max-w-2xl leading-relaxed text-gray-300 mb-12">
                Oakhill Block Maintenance redefines excellence in property care.
                Four specialized services. One uncompromising standard.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link
                  to="/contact"
                  className="font-archivo px-10 py-5 bg-amber-400 text-zinc-950 hover:bg-amber-300 transition-colors font-semibold text-lg"
                >
                  Request Quote
                </Link>
                <a
                  href="#services"
                  className="font-archivo px-10 py-5 border-2 border-white hover:bg-white hover:text-zinc-950 transition-all font-semibold text-lg"
                >
                  Discover More
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="absolute bottom-20 right-16 bg-zinc-900 border border-white/10 p-8 hidden lg:block"
        >
          <div className="font-playfair text-6xl font-bold mb-2">500+</div>
          <div className="font-archivo text-sm text-gray-400">Satisfied Clients</div>
        </motion.div>
      </section>

      {/* Statement Section */}
      <section className="py-32 px-8 lg:px-16 bg-amber-400 text-zinc-950">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-playfair text-5xl lg:text-7xl font-bold leading-tight italic">
              "We don't just maintain properties—we elevate them to their fullest potential."
            </p>
            <div className="font-archivo text-sm tracking-widest mt-8">
              — OAKHILL PHILOSOPHY
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-32 px-8 lg:px-16">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="font-archivo text-xs tracking-[0.3em] text-amber-400 mb-4">
              WHAT WE DO
            </div>
            <h2 className="font-playfair text-6xl lg:text-8xl font-bold">
              Our Expertise
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Link to={service.path} className="editorial-hover block group">
                  <div className="relative h-[500px] overflow-hidden bg-zinc-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="font-archivo text-xs tracking-[0.2em] text-amber-400 mb-3">
                        {service.tag}
                      </div>
                      <h3 className="font-playfair text-4xl lg:text-5xl font-bold mb-4">
                        {service.title}
                      </h3>
                      <div className="font-archivo text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                        View Service
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-32 px-8 lg:px-16 bg-zinc-900">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="font-archivo text-xs tracking-[0.3em] text-amber-400 mb-6">
                THE OAKHILL DIFFERENCE
              </div>
              <h2 className="font-playfair text-6xl font-bold mb-8">
                Unmatched<br/>Excellence
              </h2>
              <div className="space-y-8 font-archivo text-lg text-gray-300 leading-relaxed">
                <p>
                  For over a decade, we've set the gold standard in London property maintenance.
                  Our team of specialized professionals brings unparalleled expertise to every project.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-4xl font-bold text-amber-400 mb-2">10+</div>
                    <div className="text-sm">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-amber-400 mb-2">500+</div>
                    <div className="text-sm">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-amber-400 mb-2">24/7</div>
                    <div className="text-sm">Available Support</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-amber-400 mb-2">100%</div>
                    <div className="text-sm">Satisfaction Rate</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[700px]"
            >
              <img
                src="/images/hero.png"
                alt="OBM Team"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 px-8 lg:px-16 bg-zinc-950">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="font-archivo text-xs tracking-[0.3em] text-amber-400 mb-8">
              CLIENT TESTIMONIAL
            </div>
            <blockquote className="font-playfair text-4xl lg:text-5xl font-bold leading-tight mb-8 italic">
              "Oakhill transformed our building. Their attention to detail and professionalism
              is simply unmatched in London."
            </blockquote>
            <div className="font-archivo text-sm text-gray-400">
              Sarah Mitchell — Property Manager, Kensington
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-8 lg:px-16 bg-amber-400 text-zinc-950 clip-diagonal">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-playfair text-7xl lg:text-9xl font-black mb-8">
              Let's Create<br/>Excellence
            </h2>
            <p className="font-archivo text-xl lg:text-2xl mb-12 max-w-2xl mx-auto">
              Ready to experience the Oakhill difference? Get in touch for a free consultation.
            </p>
            <Link
              to="/contact"
              className="inline-block font-archivo px-12 py-6 bg-zinc-950 text-white hover:bg-zinc-800 transition-colors font-semibold text-xl"
            >
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 lg:px-16 bg-zinc-950 border-t border-white/10">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="font-playfair text-3xl font-bold italic mb-4">Oakhill</div>
              <p className="font-archivo text-sm text-gray-400">
                London's premier property maintenance service
              </p>
            </div>
            <div>
              <h4 className="font-archivo text-xs tracking-[0.2em] text-amber-400 mb-6">SERVICES</h4>
              <ul className="space-y-3 font-archivo text-sm">
                <li><Link to="/gardening-maintenance" className="hover:text-amber-400 transition">Gardening & Maintenance</Link></li>
                <li><Link to="/cleaning" className="hover:text-amber-400 transition">Cleaning Services</Link></li>
                <li><Link to="/tree-surgery" className="hover:text-amber-400 transition">Tree Surgery</Link></li>
                <li><Link to="/carpet-cleaning" className="hover:text-amber-400 transition">Carpet Cleaning</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-archivo text-xs tracking-[0.2em] text-amber-400 mb-6">CONTACT</h4>
              <ul className="space-y-3 font-archivo text-sm text-gray-400">
                <li>info@obm.com</li>
                <li>020 1234 5678</li>
                <li>London, United Kingdom</li>
              </ul>
            </div>
            <div>
              <h4 className="font-archivo text-xs tracking-[0.2em] text-amber-400 mb-6">FOLLOW</h4>
              <div className="flex gap-4">
                {['Instagram', 'LinkedIn', 'Twitter'].map(social => (
                  <a
                    key={social}
                    href="#"
                    className="font-archivo text-sm hover:text-amber-400 transition"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 font-archivo text-sm text-gray-500">
            © 2026 Oakhill Block Maintenance. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
