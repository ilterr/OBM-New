import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Homepage9() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const services = [
    {
      number: '01',
      title: 'Gardening & Grounds',
      path: '/gardening-maintenance',
      desc: 'Year-round grounds care, seasonal planting, and estate garden maintenance.'
    },
    {
      number: '02',
      title: 'Communal Cleaning',
      path: '/cleaning',
      desc: 'Professional upkeep of lobbies, stairwells, and shared living spaces.'
    },
    {
      number: '03',
      title: 'Tree Surgery',
      path: '/tree-surgery',
      desc: 'Certified arborist services from crown reduction to complete removals.'
    },
    {
      number: '04',
      title: 'Carpet Cleaning',
      path: '/carpet-cleaning',
      desc: 'Deep-clean and restoration for high-traffic residential carpets.'
    }
  ]

  const stats = [
    { value: '500+', label: 'Properties Under Care' },
    { value: '98%', label: 'Client Retention' },
    { value: '30+', label: 'Years of Service' },
    { value: '24hr', label: 'Response Time' }
  ]

  const ease = [0.16, 1, 0.3, 1]

  return (
    <div className="hp9">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap');

        .hp9 {
          --bg: #FAF9F6;
          --text: #1C1C1A;
          --text-mid: #54534B;
          --text-muted: #8A8880;
          --green: #1B4332;
          --green-light: #245740;
          --brass: #B5935A;
          --surface: #F3F1EB;
          --border: #E5E2DA;
          --dark: #111110;
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .hp9, .hp9 *, .hp9 *::before, .hp9 *::after {
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
        }

        .hp9 .serif {
          font-family: 'Instrument Serif', Georgia, serif;
        }

        html { scroll-behavior: smooth; }

        /* ── Grain ── */
        .hp9-grain::after {
          content: '';
          position: fixed;
          inset: -50%;
          width: 200%;
          height: 200%;
          pointer-events: none;
          z-index: 9999;
          opacity: 0.016;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        /* ── Nav ── */
        .hp9-nav {
          transition: background 0.5s ease, box-shadow 0.5s ease, backdrop-filter 0.5s ease;
          border-bottom: 1px solid var(--border);
        }

        .hp9-nav-scrolled {
          background: rgba(250, 249, 246, 0.92) !important;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 1px 12px rgba(28, 28, 26, 0.04);
          border-bottom-color: transparent;
        }

        /* ── Buttons ── */
        .hp9-btn-primary {
          position: relative;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp9-btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.06);
          transform: translateX(-101%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp9-btn-primary:hover::after {
          transform: translateX(101%);
        }

        .hp9-btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(27, 67, 50, 0.28);
        }

        .hp9-btn-outline {
          transition: background 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp9-btn-outline:hover {
          background: var(--green);
          color: #fff;
          border-color: var(--green);
        }

        /* ── Service Rows ── */
        .hp9-service-row {
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 26px 20px;
          margin: 0 -20px;
          border-top: 1px solid var(--border);
          border-radius: 3px;
          transition: background 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          color: inherit;
        }

        .hp9-service-row:last-child {
          border-bottom: 1px solid var(--border);
        }

        .hp9-service-row:hover {
          background: var(--surface);
        }

        .hp9-service-row .row-arrow {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          color: var(--border);
        }

        .hp9-service-row:hover .row-arrow {
          transform: translateX(4px);
          color: var(--green);
        }

        .hp9-service-row .row-number {
          transition: color 0.35s ease;
        }

        .hp9-service-row:hover .row-number {
          color: var(--green);
        }

        .hp9-service-row .row-title {
          transition: color 0.35s ease;
        }

        .hp9-service-row:hover .row-title {
          color: var(--green);
        }

        @media (max-width: 768px) {
          .hp9-service-row {
            gap: 16px;
            padding: 22px 16px;
            margin: 0 -16px;
          }
        }

        /* ── Stats ── */
        .hp9-stat-value {
          background: linear-gradient(145deg, var(--green) 20%, var(--brass) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── Footer ── */
        .hp9-footer-link {
          transition: color 0.3s ease;
        }

        .hp9-footer-link:hover {
          color: rgba(255, 255, 255, 0.65);
        }

        /* ── Divider ── */
        .hp9-rule {
          height: 1px;
          background: var(--border);
        }

        /* ── CTA white button ── */
        .hp9-btn-white {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp9-btn-white:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        }
      `}</style>

      <div className="hp9-grain">

        {/* ════════════════════════════════════════════
            NAVIGATION
        ════════════════════════════════════════════ */}
        <nav
          className={`hp9-nav fixed top-0 left-0 right-0 z-50 ${scrolled ? 'hp9-nav-scrolled' : ''}`}
          style={{ background: 'var(--bg)' }}
        >
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="flex justify-between items-center h-[72px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <Link to="/9" className="flex items-center gap-3">
                  <svg width="15" height="19" viewBox="0 0 15 19" fill="none" aria-hidden="true">
                    <path
                      d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                      fill="currentColor"
                      style={{ color: 'var(--green)' }}
                    />
                    <path d="M7.5 6V17" stroke="var(--bg)" strokeWidth="0.6" opacity="0.3" />
                    <path d="M7.5 10C5.5 11.5 4 13 3.5 14.5" stroke="var(--bg)" strokeWidth="0.4" opacity="0.2" />
                    <path d="M7.5 12C9 13 10.5 14 11 15" stroke="var(--bg)" strokeWidth="0.4" opacity="0.2" />
                  </svg>
                  <span className="serif text-[20px]" style={{ color: 'var(--green)' }}>
                    Oakhill
                  </span>
                  <span className="text-[10px]" style={{ color: 'var(--border)' }}>|</span>
                  <span
                    className="text-[9px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Block Maintenance
                  </span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex items-center gap-8"
              >
                <a
                  href="#services"
                  className="hidden md:block text-[11px] font-medium uppercase tracking-[0.15em]"
                  style={{ color: 'var(--text-muted)', transition: 'opacity 0.3s' }}
                  onMouseEnter={e => e.target.style.opacity = '0.5'}
                  onMouseLeave={e => e.target.style.opacity = '1'}
                >
                  Services
                </a>
                <a
                  href="#about"
                  className="hidden md:block text-[11px] font-medium uppercase tracking-[0.15em]"
                  style={{ color: 'var(--text-muted)', transition: 'opacity 0.3s' }}
                  onMouseEnter={e => e.target.style.opacity = '0.5'}
                  onMouseLeave={e => e.target.style.opacity = '1'}
                >
                  About
                </a>
                <Link
                  to="/contact"
                  className="hp9-btn-primary px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
                  style={{ background: 'var(--green)' }}
                >
                  Get in Touch
                </Link>
              </motion.div>
            </div>
          </div>
        </nav>


        {/* ════════════════════════════════════════════
            HERO
        ════════════════════════════════════════════ */}
        <section className="relative pt-40 pb-24 lg:pt-48 lg:pb-36 px-6 overflow-hidden">
          {/* Atmospheric warm glow */}
          <div
            className="absolute top-[-15%] right-[-5%] w-[45%] h-[110%] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(181,147,90,0.035) 0%, transparent 70%)'
            }}
          />

          <div className="relative max-w-[1200px] mx-auto">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="text-[10px] font-semibold uppercase tracking-[0.32em] mb-10 lg:mb-12"
              style={{ color: 'var(--brass)' }}
            >
              London & Kent · Since 1995
            </motion.p>

            {/* Headline */}
            <h1 className="serif leading-[1.06] tracking-[-0.018em] mb-10 lg:mb-12">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4, ease }}
                className="block text-[clamp(2.5rem,5.6vw,5rem)]"
              >
                Careful stewardship of
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.58, ease }}
                className="block text-[clamp(2.5rem,5.6vw,5rem)]"
              >
                the places{' '}
                <em style={{ color: 'var(--green)' }}>you call home.</em>
              </motion.span>
            </h1>

            {/* Brass accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.9, ease }}
              className="w-12 h-[1.5px] mb-10 lg:mb-14"
              style={{ background: 'var(--brass)', transformOrigin: 'left' }}
            />

            {/* Description + CTAs */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.05, ease }}
                className="lg:col-span-5 text-[1.0625rem] leading-[1.8] font-light"
                style={{ color: 'var(--text-mid)' }}
              >
                A family business caring for London & Kent's residential estates
                for over thirty years. We bring pride, precision, and genuine
                dedication to every property we serve.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.15, ease }}
                className="lg:col-span-3 lg:col-start-10 flex flex-col sm:flex-row lg:flex-col gap-3"
              >
                <Link
                  to="/contact"
                  className="hp9-btn-primary inline-flex items-center justify-center px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                  style={{ background: 'var(--green)' }}
                >
                  Book Assessment
                  <svg className="w-4 h-4 ml-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="#services"
                  className="hp9-btn-outline inline-flex items-center justify-center px-8 py-3.5 border text-[11px] font-semibold uppercase tracking-[0.12em]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
                >
                  Our Services
                </a>
              </motion.div>
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            CREDENTIALS BAR
        ════════════════════════════════════════════ */}
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="hp9-rule" />
        </div>

        <section className="py-5 px-6">
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2"
            >
              {['Fully Insured', 'Family Operated', '5-Star Rated', 'SafeContractor Approved'].map((item, i) => (
                <div key={item} className="flex items-center gap-6 sm:gap-8">
                  <span
                    className="text-[10px] font-medium uppercase tracking-[0.2em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item}
                  </span>
                  {i < 3 && (
                    <span
                      className="hidden sm:block text-[3px]"
                      style={{ color: 'var(--border)' }}
                    >
                      ●
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="hp9-rule" />
        </div>


        {/* ════════════════════════════════════════════
            SERVICES — Editorial Row Layout
        ════════════════════════════════════════════ */}
        <section id="services" className="py-24 lg:py-36 px-6">
          <div className="max-w-[1200px] mx-auto">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease }}
              className="mb-16 lg:mb-20"
            >
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4">
                  <h2 className="serif text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.15]">
                    What we do
                  </h2>
                </div>
                <div className="lg:col-span-4 lg:col-start-8 flex items-end">
                  <p
                    className="text-[15px] font-light leading-[1.7]"
                    style={{ color: 'var(--text-mid)' }}
                  >
                    Four dedicated services, one unwavering standard
                    of care across every property.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service rows */}
            <div>
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease }}
                >
                  <Link to={service.path} className="hp9-service-row">
                    <span
                      className="row-number text-[11px] font-semibold tracking-[0.15em] shrink-0 w-8"
                      style={{ color: 'var(--brass)' }}
                    >
                      {service.number}
                    </span>
                    <h3 className="row-title serif text-[1.25rem] lg:text-[1.45rem] shrink-0 w-44 lg:w-56">
                      {service.title}
                    </h3>
                    <p
                      className="hidden md:block flex-1 text-[14px] font-light leading-[1.6]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {service.desc}
                    </p>
                    <svg
                      className="row-arrow w-[18px] h-[18px] shrink-0 ml-auto"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                      />
                    </svg>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            PHILOSOPHY STATEMENT
        ════════════════════════════════════════════ */}
        <section id="about" className="py-24 lg:py-36 px-6" style={{ background: 'var(--green)' }}>
          <div className="max-w-[780px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, ease }}
            >
              {/* Small leaf icon */}
              <div className="flex justify-center mb-10">
                <svg width="16" height="20" viewBox="0 0 15 19" fill="none" opacity="0.3">
                  <path
                    d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                    fill="white"
                  />
                </svg>
              </div>

              <p className="serif italic text-[clamp(1.25rem,2.8vw,1.9rem)] leading-[1.55] text-white/85 mb-12">
                "We believe that a well-maintained property isn't just about
                appearances — it's about creating an environment where people
                genuinely feel at home. That belief has guided every decision
                we've made for over thirty years."
              </p>

              <div className="flex items-center justify-center gap-5">
                <div className="w-8 h-[1px]" style={{ background: 'var(--brass)', opacity: 0.5 }} />
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.28em]"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  Est. 1995
                </span>
                <div className="w-8 h-[1px]" style={{ background: 'var(--brass)', opacity: 0.5 }} />
              </div>
            </motion.div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            HOW WE WORK — Minimal process
        ════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 px-6" style={{ background: 'var(--bg)' }}>
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease }}
              className="text-center mb-14 lg:mb-16"
            >
              <h2 className="serif text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.15] mb-4">
                How we work
              </h2>
              <p
                className="text-[15px] font-light max-w-md mx-auto"
                style={{ color: 'var(--text-mid)' }}
              >
                A proven process refined over three decades.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'var(--border)' }}>
              {[
                { step: '01', title: 'Assess', desc: 'On-site survey to understand your property\'s needs and priorities.' },
                { step: '02', title: 'Propose', desc: 'Transparent, fixed-price quotation with clear scope of works.' },
                { step: '03', title: 'Deliver', desc: 'Scheduled service with quality controls and progress updates.' },
                { step: '04', title: 'Sustain', desc: 'Ongoing partnership with regular reviews and responsive care.' }
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                  className="p-8 lg:p-10"
                  style={{ background: 'var(--bg)' }}
                >
                  <span
                    className="text-[10px] font-semibold tracking-[0.18em] block mb-4"
                    style={{ color: 'var(--brass)' }}
                  >
                    {item.step}
                  </span>
                  <h3 className="serif text-[1.3rem] lg:text-[1.5rem] mb-3">
                    {item.title}
                  </h3>
                  <p
                    className="text-[13px] font-light leading-[1.65]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            STATISTICS
        ════════════════════════════════════════════ */}
        <section className="py-20 lg:py-24 px-6" style={{ background: 'var(--surface)' }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease }}
                  className="text-center lg:text-left"
                >
                  <div className="hp9-stat-value serif text-[clamp(2.2rem,4vw,3.2rem)] mb-2">
                    {stat.value}
                  </div>
                  <div
                    className="text-[10px] font-medium uppercase tracking-[0.18em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            TESTIMONIAL
        ════════════════════════════════════════════ */}
        <section className="py-24 lg:py-36 px-6" style={{ background: 'var(--bg)' }}>
          <div className="max-w-[680px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease }}
            >
              {/* Decorative quote */}
              <div
                className="serif text-[5.5rem] md:text-[7rem] leading-none select-none mb-[-2.2rem] md:mb-[-3rem]"
                style={{ color: 'var(--brass)', opacity: 0.15 }}
              >
                &ldquo;
              </div>

              <blockquote className="serif italic text-[clamp(1.15rem,2.4vw,1.65rem)] leading-[1.55] mb-10">
                Oakhill brought a level of care to our estate that we simply
                hadn't experienced before. Their attention to detail has
                transformed our communal spaces — the grounds have never
                looked better.
              </blockquote>

              <div className="flex flex-col items-center gap-1.5">
                <div
                  className="w-6 h-[1px] mb-3"
                  style={{ background: 'var(--brass)' }}
                />
                <span className="text-[13px] font-medium">
                  Sarah Mitchell
                </span>
                <span
                  className="text-[12px] font-light"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Estate Director, Kensington Residential
                </span>
              </div>
            </motion.div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            CALL TO ACTION
        ════════════════════════════════════════════ */}
        <section className="py-24 lg:py-32 px-6" style={{ background: 'var(--green)' }}>
          <div className="max-w-[600px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <h2 className="serif text-[clamp(1.8rem,3.5vw,2.5rem)] text-white leading-[1.2] mb-6">
                Let's discuss your{' '}
                <em>property.</em>
              </h2>

              <p className="text-[15px] font-light leading-[1.75] text-white/50 mb-10 max-w-md mx-auto">
                Book a complimentary property assessment and receive a
                detailed, no-obligation proposal.
              </p>

              <Link
                to="/contact"
                className="hp9-btn-white inline-flex items-center justify-center px-10 py-4 bg-white text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--green)' }}
              >
                Request Assessment
                <svg className="w-4 h-4 ml-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            FOOTER
        ════════════════════════════════════════════ */}
        <footer className="py-16 lg:py-20 px-6" style={{ background: 'var(--dark)' }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <svg width="12" height="15" viewBox="0 0 15 19" fill="none" aria-hidden="true">
                    <path
                      d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                      fill="rgba(255,255,255,0.2)"
                    />
                  </svg>
                  <span className="serif text-lg text-white/75">Oakhill</span>
                  <span className="text-white/10 text-[9px]">|</span>
                  <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-white/25">
                    BM
                  </span>
                </div>
                <p className="text-[13px] font-light leading-[1.7] text-white/25 max-w-[240px]">
                  Professional property maintenance for London & Kent's
                  residential estates since 1995.
                </p>
              </div>

              {/* Services */}
              <div>
                <h4 className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/35 mb-5">
                  Services
                </h4>
                <ul className="space-y-2.5">
                  {services.map(s => (
                    <li key={s.path}>
                      <Link
                        to={s.path}
                        className="hp9-footer-link text-[13px] font-light text-white/25"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/35 mb-5">
                  Contact
                </h4>
                <ul className="space-y-2.5 text-[13px] font-light text-white/25">
                  <li>info@oakhillmaintenance.co.uk</li>
                  <li>0208 289 1970</li>
                  <li>London & Kent, UK</li>
                </ul>
              </div>

              {/* Hours */}
              <div>
                <h4 className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/35 mb-5">
                  Hours
                </h4>
                <ul className="space-y-2.5 text-[13px] font-light text-white/25">
                  <li>Monday – Friday: 9am – 5pm</li>
                  <li>Saturday: 9am – 2pm</li>
                  <li>Sunday: Closed</li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div
              className="pt-8"
              style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-[11px] font-light text-white/18">
                  &copy; 2026 Oakhill Block Maintenance Ltd.
                </p>
                <div className="flex gap-5">
                  <a href="#" className="text-[11px] font-light text-white/18 hover:text-white/35 transition">
                    Privacy
                  </a>
                  <a href="#" className="text-[11px] font-light text-white/18 hover:text-white/35 transition">
                    Terms
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  )
}
