import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Homepage10() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const services = [
    {
      number: '01',
      title: 'Gardening & Grounds',
      path: '/gardening-maintenance',
      desc: 'Year-round grounds care, seasonal planting, and estate garden maintenance for residential properties.'
    },
    {
      number: '02',
      title: 'Communal Cleaning',
      path: '/cleaning',
      desc: 'Professional upkeep of lobbies, stairwells, and shared spaces to exacting standards.'
    },
    {
      number: '03',
      title: 'Tree Surgery',
      path: '/tree-surgery',
      desc: 'Certified arborist services from crown reduction and pollarding to complete removals.'
    },
    {
      number: '04',
      title: 'Carpet Cleaning',
      path: '/carpet-cleaning',
      desc: 'Deep-clean and restoration for high-traffic residential and communal carpets.'
    }
  ]

  const stats = [
    { value: '500+', label: 'Properties Under Care' },
    { value: '98%', label: 'Client Retention' },
    { value: '30+', label: 'Years of Service' },
    { value: '24hr', label: 'Response Time' }
  ]

  const testimonials = [
    {
      quote: 'The grounds at our estate have been transformed since Oakhill took over. They take genuine pride in their work — it shows in every hedge, every border, every season.',
      name: 'Sarah Mitchell',
      role: 'Resident, Beckenham'
    },
    {
      quote: 'Managing twelve properties across South London, I need a maintenance partner I can rely on completely. Oakhill has been exactly that for over a decade.',
      name: 'James Clarke',
      role: 'Portfolio Director, London Property Group'
    }
  ]

  const ease = [0.16, 1, 0.3, 1]

  return (
    <div className="hp10">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400;1,9..144,500&family=Outfit:wght@300;400;500;600&display=swap');

        .hp10 {
          --dark: #1E1C18;
          --dark-deeper: #151411;
          --light: #F9F7F3;
          --text: #1E1C18;
          --text-mid: #5A5750;
          --text-muted: #908C84;
          --accent: #C47D3F;
          --accent-hover: #D48E50;
          --surface: #F0ECE4;
          --border: #E5E0D6;
          min-height: 100vh;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .hp10, .hp10 *, .hp10 *::before, .hp10 *::after {
          font-family: 'Outfit', -apple-system, sans-serif;
        }

        .hp10 .display {
          font-family: 'Fraunces', Georgia, serif;
        }

        html { scroll-behavior: smooth; }

        /* ── Grain ── */
        .hp10-grain::after {
          content: '';
          position: fixed;
          inset: -50%;
          width: 200%;
          height: 200%;
          pointer-events: none;
          z-index: 9999;
          opacity: 0.02;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        /* ── Nav ── */
        .hp10-nav {
          transition: background 0.5s ease,
                      border-color 0.5s ease,
                      backdrop-filter 0.5s ease,
                      -webkit-backdrop-filter 0.5s ease,
                      box-shadow 0.5s ease;
        }

        .hp10-nav-scrolled {
          box-shadow: 0 1px 12px rgba(30, 28, 24, 0.05);
        }

        /* ── Nav link hover ── */
        .hp10-nav-link {
          transition: opacity 0.3s ease;
        }

        .hp10-nav-link:hover {
          opacity: 0.5;
        }

        /* ── Hero grid texture ── */
        .hp10-hero-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 64px 64px;
        }

        /* ── Accent button ── */
        .hp10-btn-accent {
          background: var(--accent);
          position: relative;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      background 0.4s ease;
        }

        .hp10-btn-accent::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.08);
          transform: translateX(-101%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp10-btn-accent:hover::after {
          transform: translateX(101%);
        }

        .hp10-btn-accent:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(196, 125, 63, 0.35);
        }

        /* ── Outline button (on dark) ── */
        .hp10-btn-outline-dark {
          transition: background 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.35s ease;
        }

        .hp10-btn-outline-dark:hover {
          background: rgba(255,255,255,0.08);
        }

        /* ── Dark button (on light) ── */
        .hp10-btn-dark {
          background: var(--dark);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp10-btn-dark:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(30, 28, 24, 0.2);
        }

        /* ── White button (on dark) ── */
        .hp10-btn-white {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp10-btn-white:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        }

        /* ── Service cards ── */
        .hp10-card {
          background: var(--surface);
          border-left: 2px solid transparent;
          border-radius: 2px;
          transition: border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          color: inherit;
        }

        .hp10-card:hover {
          border-left-color: var(--accent);
          transform: translateY(-3px);
          box-shadow: 0 14px 44px rgba(30, 28, 24, 0.07);
        }

        .hp10-card .card-arrow {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.35s ease;
          color: var(--border);
        }

        .hp10-card:hover .card-arrow {
          transform: translateX(4px);
          color: var(--accent);
        }

        .hp10-card .card-title {
          transition: color 0.35s ease;
        }

        .hp10-card:hover .card-title {
          color: var(--accent);
        }

        /* ── Stat gradient ── */
        .hp10-stat {
          background: linear-gradient(145deg, var(--dark) 15%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── Footer link ── */
        .hp10-footer-link {
          transition: color 0.3s ease;
        }

        .hp10-footer-link:hover {
          color: rgba(255, 255, 255, 0.6);
        }

        /* ── Divider ── */
        .hp10-rule {
          height: 1px;
          background: var(--border);
        }
      `}</style>

      <div className="hp10-grain">

        {/* ════════════════════════════════════════════════════════════════
            NAVIGATION — transitions from transparent/dark to solid/light
        ════════════════════════════════════════════════════════════════ */}
        <nav
          className={`hp10-nav fixed top-0 left-0 right-0 z-50 ${scrolled ? 'hp10-nav-scrolled' : ''}`}
          style={{
            background: scrolled ? 'rgba(249,247,243,0.95)' : 'transparent',
            borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
            backdropFilter: scrolled ? 'blur(14px)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
          }}
        >
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="flex justify-between items-center h-[72px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <Link to="/10" className="flex items-center gap-3">
                  {/* Outlined leaf — refined, not filled */}
                  <svg
                    width="15"
                    height="19"
                    viewBox="0 0 15 19"
                    fill="none"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  >
                    <path
                      d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M7.5 6V17"
                      stroke="currentColor"
                      strokeWidth="0.6"
                    />
                  </svg>
                  <span
                    className="display text-[20px]"
                    style={{
                      color: scrolled ? 'var(--dark)' : 'var(--light)',
                      transition: 'color 0.5s ease'
                    }}
                  >
                    Oakhill
                  </span>
                  <span
                    style={{
                      color: scrolled ? 'var(--border)' : 'rgba(255,255,255,0.12)',
                      fontSize: '10px',
                      transition: 'color 0.5s ease'
                    }}
                  >
                    |
                  </span>
                  <span
                    className="text-[9px] font-semibold uppercase tracking-[0.22em]"
                    style={{
                      color: scrolled ? 'var(--text-muted)' : 'rgba(255,255,255,0.3)',
                      transition: 'color 0.5s ease'
                    }}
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
                  className="hp10-nav-link hidden md:block text-[11px] font-medium uppercase tracking-[0.15em]"
                  style={{
                    color: scrolled ? 'var(--text-muted)' : 'rgba(255,255,255,0.45)',
                    transition: 'color 0.5s ease'
                  }}
                >
                  Services
                </a>
                <a
                  href="#about"
                  className="hp10-nav-link hidden md:block text-[11px] font-medium uppercase tracking-[0.15em]"
                  style={{
                    color: scrolled ? 'var(--text-muted)' : 'rgba(255,255,255,0.45)',
                    transition: 'color 0.5s ease'
                  }}
                >
                  About
                </a>
                <Link
                  to="/contact"
                  className="hp10-btn-accent px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </div>
          </div>
        </nav>


        {/* ════════════════════════════════════════════════════════════════
            HERO — Dark warm charcoal with architectural grid texture
        ════════════════════════════════════════════════════════════════ */}
        <div style={{ background: 'var(--dark)' }}>
          <section className="hp10-hero-grid relative pt-40 pb-28 lg:pt-52 lg:pb-40 px-6 overflow-hidden">
            {/* Warm atmospheric glow */}
            <div
              className="absolute top-[5%] left-[10%] w-[50%] h-[90%] pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(196,125,63,0.04) 0%, transparent 60%)'
              }}
            />

            <div className="relative max-w-[1200px] mx-auto">
              {/* Eyebrow */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease }}
                className="text-[10px] font-semibold uppercase tracking-[0.32em] mb-10 lg:mb-12"
                style={{ color: 'var(--accent)' }}
              >
                London & Kent · Since 1995
              </motion.p>

              {/* Headline */}
              <h1 className="display leading-[1.04] tracking-[-0.02em] mb-10 lg:mb-12">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.4, ease }}
                  className="block text-[clamp(2.8rem,6.5vw,5.8rem)]"
                  style={{ color: 'var(--light)' }}
                >
                  Your property,
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.58, ease }}
                  className="block text-[clamp(2.8rem,6.5vw,5.8rem)] italic"
                  style={{ color: 'var(--accent)' }}
                >
                  at its best.
                </motion.span>
              </h1>

              {/* Accent line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.9, ease }}
                className="w-12 h-[1.5px] mb-10 lg:mb-14"
                style={{ background: 'var(--accent)', transformOrigin: 'left' }}
              />

              {/* Description + CTAs */}
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-8">
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.05, ease }}
                  className="lg:col-span-5 text-[1.0625rem] leading-[1.8] font-light"
                  style={{ color: 'rgba(249,247,243,0.45)' }}
                >
                  For over thirty years, Oakhill Block Maintenance has brought
                  expert care and genuine pride to London & Kent's residential
                  estates. A family business built on trust.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.15, ease }}
                  className="lg:col-span-3 lg:col-start-10 flex flex-col sm:flex-row lg:flex-col gap-3"
                >
                  <Link
                    to="/contact"
                    className="hp10-btn-accent inline-flex items-center justify-center px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                  >
                    Book Assessment
                    <svg className="w-4 h-4 ml-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <a
                    href="#services"
                    className="hp10-btn-outline-dark inline-flex items-center justify-center px-8 py-3.5 border text-[11px] font-semibold uppercase tracking-[0.12em]"
                    style={{
                      borderColor: 'rgba(255,255,255,0.1)',
                      color: 'rgba(249,247,243,0.55)'
                    }}
                  >
                    Our Services
                  </a>
                </motion.div>
              </div>
            </div>
          </section>
        </div>


        {/* ════════════════════════════════════════════════════════════════
            CREDENTIALS STRIP
        ════════════════════════════════════════════════════════════════ */}
        <div style={{ background: 'var(--light)' }}>
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="hp10-rule" />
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
            <div className="hp10-rule" />
          </div>
        </div>


        {/* ════════════════════════════════════════════════════════════════
            SERVICES — Cards with accent left-border on hover
        ════════════════════════════════════════════════════════════════ */}
        <section
          id="services"
          className="py-24 lg:py-36 px-6"
          style={{ background: 'var(--light)' }}
        >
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
                  <h2 className="display text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.15]">
                    What we do
                  </h2>
                </div>
                <div className="lg:col-span-4 lg:col-start-8 flex items-end">
                  <p
                    className="text-[15px] font-light leading-[1.7]"
                    style={{ color: 'var(--text-mid)' }}
                  >
                    Four dedicated services, one unwavering standard of
                    care across every property we serve.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service cards grid */}
            <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.07, ease }}
                >
                  <Link
                    to={service.path}
                    className="hp10-card block p-8 lg:p-10"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <span
                        className="text-[11px] font-semibold tracking-[0.18em]"
                        style={{ color: 'var(--accent)' }}
                      >
                        {service.number}
                      </span>
                      <svg
                        className="card-arrow w-[18px] h-[18px]"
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
                    </div>

                    <h3 className="card-title display text-[1.5rem] lg:text-[1.7rem] mb-4">
                      {service.title}
                    </h3>

                    <p
                      className="text-[14px] font-light leading-[1.7]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {service.desc}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════════════════════════
            PHILOSOPHY STATEMENT — Dark section with warm glow
        ════════════════════════════════════════════════════════════════ */}
        <section
          id="about"
          className="relative py-24 lg:py-36 px-6 overflow-hidden"
          style={{ background: 'var(--dark)' }}
        >
          {/* Centered warm glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[80%] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(196,125,63,0.035) 0%, transparent 65%)'
            }}
          />

          <div className="relative max-w-[780px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, ease }}
            >
              {/* Leaf mark */}
              <div className="flex justify-center mb-10">
                <svg
                  width="16"
                  height="20"
                  viewBox="0 0 15 19"
                  fill="none"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                >
                  <path
                    d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.35"
                  />
                  <path
                    d="M7.5 6V17"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.25"
                  />
                </svg>
              </div>

              <p
                className="display italic text-[clamp(1.25rem,2.8vw,1.9rem)] leading-[1.55] mb-12"
                style={{ color: 'rgba(249,247,243,0.82)' }}
              >
                "We treat every property as if it were our own. That's not
                just a promise — it's how we've operated since the day
                we started, and the standard we'll never compromise on."
              </p>

              <div className="flex items-center justify-center gap-5">
                <div
                  className="w-8 h-px"
                  style={{ background: 'var(--accent)', opacity: 0.4 }}
                />
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.28em]"
                  style={{ color: 'rgba(255,255,255,0.25)' }}
                >
                  Our Promise
                </span>
                <div
                  className="w-8 h-px"
                  style={{ background: 'var(--accent)', opacity: 0.4 }}
                />
              </div>
            </motion.div>
          </div>
        </section>


        {/* ════════════════════════════════════════════════════════════════
            PROCESS — Minimal steps with accent lines
        ════════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-28 px-6"
          style={{ background: 'var(--light)' }}
        >
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease }}
              className="text-center mb-14 lg:mb-16"
            >
              <h2 className="display text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.15] mb-4">
                How we work
              </h2>
              <p
                className="text-[15px] font-light max-w-md mx-auto"
                style={{ color: 'var(--text-mid)' }}
              >
                A proven approach refined over three decades.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {[
                { step: '01', title: 'Assess', desc: 'On-site survey to understand your property\'s unique needs and priorities.' },
                { step: '02', title: 'Propose', desc: 'Transparent, fixed-price quotation with a clear scope of works.' },
                { step: '03', title: 'Deliver', desc: 'Scheduled service with quality controls and regular progress updates.' },
                { step: '04', title: 'Sustain', desc: 'Ongoing partnership with regular reviews and responsive support.' }
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                >
                  <span
                    className="text-[11px] font-semibold tracking-[0.18em] block mb-3"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.step}
                  </span>
                  <div
                    className="w-full h-[1.5px] mb-5"
                    style={{ background: 'var(--accent)', opacity: 0.2 }}
                  />
                  <h3 className="display text-[1.3rem] lg:text-[1.5rem] mb-3">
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


        {/* ════════════════════════════════════════════════════════════════
            STATISTICS
        ════════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-24 px-6"
          style={{ background: 'var(--surface)' }}
        >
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
                  <div className="hp10-stat display text-[clamp(2.2rem,4vw,3.2rem)] mb-2">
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


        {/* ════════════════════════════════════════════════════════════════
            TESTIMONIALS — Two voices, two audiences
        ════════════════════════════════════════════════════════════════ */}
        <section
          className="py-24 lg:py-36 px-6"
          style={{ background: 'var(--light)' }}
        >
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease }}
              className="text-center mb-14 lg:mb-16"
            >
              <h2 className="display text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.15] mb-4">
                Trusted by residents{' '}
                <em style={{ color: 'var(--accent)' }}>and</em> managers
              </h2>
              <p
                className="text-[15px] font-light max-w-lg mx-auto"
                style={{ color: 'var(--text-mid)' }}
              >
                Whether you're a homeowner or managing a portfolio,
                the standard of care is the same.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease }}
                  className="p-8 lg:p-10"
                  style={{ background: 'var(--surface)', borderRadius: '2px' }}
                >
                  {/* Quotation mark */}
                  <div
                    className="display text-[2.8rem] leading-none mb-3 select-none"
                    style={{ color: 'var(--accent)', opacity: 0.18 }}
                  >
                    &ldquo;
                  </div>

                  <blockquote
                    className="text-[15px] leading-[1.75] mb-8"
                    style={{ color: 'var(--text-mid)' }}
                  >
                    {t.quote}
                  </blockquote>

                  <div
                    className="h-px mb-5"
                    style={{ background: 'var(--border)' }}
                  />

                  <div>
                    <span className="text-[13px] font-medium">
                      {t.name}
                    </span>
                    <br />
                    <span
                      className="text-[12px] font-light"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {t.role}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════════════════════════
            CALL TO ACTION — Dark, mirrors hero
        ════════════════════════════════════════════════════════════════ */}
        <section
          className="py-24 lg:py-32 px-6"
          style={{ background: 'var(--dark)' }}
        >
          <div className="max-w-[600px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <h2
                className="display text-[clamp(1.8rem,3.5vw,2.5rem)] leading-[1.2] mb-6"
                style={{ color: 'var(--light)' }}
              >
                Ready to see the{' '}
                <em style={{ color: 'var(--accent)' }}>difference?</em>
              </h2>

              <p
                className="text-[15px] font-light leading-[1.75] mb-10 max-w-md mx-auto"
                style={{ color: 'rgba(249,247,243,0.4)' }}
              >
                Book a complimentary property assessment and receive a
                detailed proposal within 48 hours.
              </p>

              <Link
                to="/contact"
                className="hp10-btn-white inline-flex items-center justify-center px-10 py-4 bg-white text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--dark)' }}
              >
                Request Assessment
                <svg className="w-4 h-4 ml-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </section>


        {/* ════════════════════════════════════════════════════════════════
            FOOTER
        ════════════════════════════════════════════════════════════════ */}
        <footer
          className="py-16 lg:py-20 px-6"
          style={{ background: 'var(--dark-deeper)' }}
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <svg
                    width="12"
                    height="15"
                    viewBox="0 0 15 19"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth="1"
                    />
                  </svg>
                  <span className="display text-lg" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    Oakhill
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.08)', fontSize: '9px' }}>
                    |
                  </span>
                  <span
                    className="text-[8px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: 'rgba(255,255,255,0.2)' }}
                  >
                    BM
                  </span>
                </div>
                <p
                  className="text-[13px] font-light leading-[1.7] max-w-[240px]"
                  style={{ color: 'rgba(255,255,255,0.22)' }}
                >
                  Professional property maintenance for London & Kent's
                  residential estates since 1995.
                </p>
              </div>

              {/* Services */}
              <div>
                <h4
                  className="text-[9px] font-semibold uppercase tracking-[0.22em] mb-5"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  Services
                </h4>
                <ul className="space-y-2.5">
                  {services.map(s => (
                    <li key={s.path}>
                      <Link
                        to={s.path}
                        className="hp10-footer-link text-[13px] font-light"
                        style={{ color: 'rgba(255,255,255,0.22)' }}
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4
                  className="text-[9px] font-semibold uppercase tracking-[0.22em] mb-5"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  Contact
                </h4>
                <ul
                  className="space-y-2.5 text-[13px] font-light"
                  style={{ color: 'rgba(255,255,255,0.22)' }}
                >
                  <li>info@oakhillmaintenance.co.uk</li>
                  <li>0208 289 1970</li>
                  <li>London & Kent, UK</li>
                </ul>
              </div>

              {/* Hours */}
              <div>
                <h4
                  className="text-[9px] font-semibold uppercase tracking-[0.22em] mb-5"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  Hours
                </h4>
                <ul
                  className="space-y-2.5 text-[13px] font-light"
                  style={{ color: 'rgba(255,255,255,0.22)' }}
                >
                  <li>Monday – Friday: 9am – 5pm</li>
                  <li>Saturday: 9am – 2pm</li>
                  <li>Sunday: Closed</li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div
              className="pt-8"
              style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
            >
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p
                  className="text-[11px] font-light"
                  style={{ color: 'rgba(255,255,255,0.15)' }}
                >
                  &copy; 2026 Oakhill Block Maintenance Ltd.
                </p>
                <div className="flex gap-5">
                  <a
                    href="#"
                    className="text-[11px] font-light transition"
                    style={{ color: 'rgba(255,255,255,0.15)' }}
                    onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.15)'}
                  >
                    Privacy
                  </a>
                  <a
                    href="#"
                    className="text-[11px] font-light transition"
                    style={{ color: 'rgba(255,255,255,0.15)' }}
                    onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.15)'}
                  >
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
