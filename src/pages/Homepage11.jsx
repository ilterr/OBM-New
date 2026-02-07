import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Homepage11() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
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
      desc: 'Professional upkeep of lobbies, stairwells, and shared living spaces to exacting standards.'
    },
    {
      number: '03',
      title: 'Tree Surgery',
      path: '/tree-surgery',
      desc: 'Certified arborist services — crown reduction, pollarding, and complete removals with full insurance.'
    },
    {
      number: '04',
      title: 'Carpet Cleaning',
      path: '/carpet-cleaning',
      desc: 'Deep-clean and restoration for high-traffic residential carpets and communal areas.'
    }
  ]

  const ease = [0.16, 1, 0.3, 1]

  return (
    <div className="hp11">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,300;1,6..72,400;1,6..72,500&family=Figtree:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

        .hp11 {
          --green: #1B4D3E;
          --green-hover: #17422F;
          --bg: #FAFAF7;
          --text: #1A1A18;
          --text-mid: #52524E;
          --text-muted: #8A8A84;
          --surface: #F2F0EA;
          --border: #E2DED6;
          --dark: #141412;
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .hp11, .hp11 *, .hp11 *::before, .hp11 *::after {
          font-family: 'Figtree', -apple-system, sans-serif;
        }

        .hp11 .display {
          font-family: 'Newsreader', Georgia, serif;
        }

        html { scroll-behavior: smooth; }

        /* ── Grain ── */
        .hp11-grain::after {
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
        .hp11-nav {
          transition: background 0.5s ease,
                      border-color 0.5s ease,
                      box-shadow 0.5s ease,
                      backdrop-filter 0.5s ease;
        }

        .hp11-nav-scrolled {
          box-shadow: 0 1px 12px rgba(26, 26, 24, 0.04);
        }

        .hp11-nav-link {
          transition: opacity 0.3s ease;
        }

        .hp11-nav-link:hover {
          opacity: 0.5;
        }

        /* ── Primary button ── */
        .hp11-btn {
          position: relative;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp11-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.07);
          transform: translateX(-101%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp11-btn:hover::after {
          transform: translateX(101%);
        }

        .hp11-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(27, 77, 62, 0.28);
        }

        /* ── Outline button ── */
        .hp11-btn-outline {
          transition: background 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp11-btn-outline:hover {
          background: var(--green);
          color: #fff;
          border-color: var(--green);
        }

        /* ── Service cards — the craft detail ── */
        .hp11-card {
          background: var(--surface);
          border-radius: 2px;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          color: inherit;
        }

        .hp11-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 48px rgba(26, 26, 24, 0.06);
        }

        /* The extending line — starts at 18%, grows to 100% on hover */
        .hp11-card .card-line {
          height: 1.5px;
          background: var(--green);
          transform: scaleX(0.18);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp11-card:hover .card-line {
          transform: scaleX(1);
        }

        .hp11-card .card-arrow {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.35s ease;
          color: var(--border);
        }

        .hp11-card:hover .card-arrow {
          transform: translateX(4px);
          color: var(--green);
        }

        .hp11-card .card-title {
          transition: color 0.35s ease;
        }

        .hp11-card:hover .card-title {
          color: var(--green);
        }

        /* ── Stat numbers ── */
        .hp11-stat {
          background: linear-gradient(150deg, var(--text) 15%, var(--green) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── White button on green ── */
        .hp11-btn-white {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hp11-btn-white:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
        }

        /* ── Footer links ── */
        .hp11-footer-link {
          transition: color 0.3s ease;
        }

        .hp11-footer-link:hover {
          color: rgba(255, 255, 255, 0.6);
        }

        /* ── Divider ── */
        .hp11-rule {
          height: 1px;
          background: var(--border);
        }
      `}</style>

      <div className="hp11-grain">

        {/* ════════════════════════════════════════════════════════════════
            NAVIGATION
        ════════════════════════════════════════════════════════════════ */}
        <nav
          className={`hp11-nav fixed top-0 left-0 right-0 z-50 ${scrolled ? 'hp11-nav-scrolled' : ''}`}
          style={{
            background: scrolled ? 'rgba(250,250,247,0.92)' : 'var(--bg)',
            borderBottom: scrolled ? '1px solid transparent' : '1px solid var(--border)',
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
                <Link to="/11" className="flex items-center gap-3">
                  <svg
                    width="15"
                    height="19"
                    viewBox="0 0 15 19"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                      fill="var(--green)"
                    />
                    <path d="M7.5 6V17" stroke="var(--bg)" strokeWidth="0.6" opacity="0.3" />
                    <path d="M7.5 10C5.5 11.5 4 13 3.5 14.5" stroke="var(--bg)" strokeWidth="0.4" opacity="0.2" />
                    <path d="M7.5 12C9 13 10.5 14 11 15" stroke="var(--bg)" strokeWidth="0.4" opacity="0.2" />
                  </svg>
                  <span className="display text-[20px]" style={{ color: 'var(--green)' }}>
                    Oakhill
                  </span>
                  <span style={{ color: 'var(--border)', fontSize: '10px' }}>|</span>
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
                  className="hp11-nav-link hidden md:block text-[11px] font-medium uppercase tracking-[0.15em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Services
                </a>
                <a
                  href="#about"
                  className="hp11-nav-link hidden md:block text-[11px] font-medium uppercase tracking-[0.15em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  About
                </a>
                <Link
                  to="/contact"
                  className="hp11-btn px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
                  style={{ background: 'var(--green)' }}
                >
                  Get in Touch
                </Link>
              </motion.div>
            </div>
          </div>
        </nav>


        {/* ════════════════════════════════════════════════════════════════
            HERO — Centered, monumental, cascading headline
        ════════════════════════════════════════════════════════════════ */}
        <section className="relative pt-40 pb-24 lg:pt-52 lg:pb-36 px-6 overflow-hidden">
          {/* Subtle warm radial */}
          <div
            className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[60%] h-[100%] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(27,77,62,0.025) 0%, transparent 65%)'
            }}
          />

          <div className="relative max-w-[900px] mx-auto text-center">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="text-[10px] font-semibold uppercase tracking-[0.35em] mb-10 lg:mb-12"
              style={{ color: 'var(--green)' }}
            >
              London & Kent · Since 1995
            </motion.p>

            {/* Headline — three lines, green italic finale */}
            <h1 className="display leading-[1.08] tracking-[-0.02em] mb-10 lg:mb-12">
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4, ease }}
                className="block text-[clamp(2.6rem,5.8vw,5.2rem)]"
              >
                The care
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.55, ease }}
                className="block text-[clamp(2.6rem,5.8vw,5.2rem)]"
              >
                your property
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.7, ease }}
                className="block text-[clamp(2.6rem,5.8vw,5.2rem)] italic"
                style={{ color: 'var(--green)' }}
              >
                deserves.
              </motion.span>
            </h1>

            {/* Accent line — grows from center */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.95, ease }}
              className="w-12 h-[1.5px] mx-auto mb-10 lg:mb-12"
              style={{ background: 'var(--green)', transformOrigin: 'center' }}
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease }}
              className="text-[1.0625rem] leading-[1.8] font-light max-w-[520px] mx-auto mb-10"
              style={{ color: 'var(--text-mid)' }}
            >
              Expert property maintenance for London & Kent's residential
              estates. Fully insured, family-run, and trusted by property
              managers across the South East.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <Link
                to="/contact"
                className="hp11-btn inline-flex items-center justify-center px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                style={{ background: 'var(--green)' }}
              >
                Book Assessment
                <svg className="w-4 h-4 ml-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="#services"
                className="hp11-btn-outline inline-flex items-center justify-center px-8 py-3.5 border text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                Our Services
              </a>
            </motion.div>
          </div>
        </section>


        {/* ════════════════════════════════════════════════════════════════
            TRUST STRIP — Thin, barely there, just enough
        ════════════════════════════════════════════════════════════════ */}
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="hp11-rule" />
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
                    <span className="hidden sm:block text-[3px]" style={{ color: 'var(--border)' }}>
                      ●
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="hp11-rule" />
        </div>


        {/* ════════════════════════════════════════════════════════════════
            SERVICES — Cards with the extending accent line
        ════════════════════════════════════════════════════════════════ */}
        <section id="services" className="py-24 lg:py-36 px-6">
          <div className="max-w-[1200px] mx-auto">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease }}
              className="text-center mb-16 lg:mb-20"
            >
              <h2 className="display text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.15] mb-4">
                What we do
              </h2>
              <p
                className="text-[15px] font-light max-w-lg mx-auto"
                style={{ color: 'var(--text-mid)' }}
              >
                Four dedicated services, one unwavering standard of care
                across every property we serve.
              </p>
            </motion.div>

            {/* Service cards */}
            <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.07, ease }}
                >
                  <Link to={service.path} className="hp11-card block p-8 lg:p-10">
                    <span
                      className="text-[11px] font-semibold tracking-[0.18em]"
                      style={{ color: 'var(--green)' }}
                    >
                      {service.number}
                    </span>

                    {/* The extending line — the craft detail */}
                    <div className="card-line w-full mt-3 mb-6" />

                    <div className="flex justify-between items-start mb-4">
                      <h3 className="card-title display text-[1.45rem] lg:text-[1.6rem]">
                        {service.title}
                      </h3>
                      <svg
                        className="card-arrow w-[18px] h-[18px] shrink-0 mt-1.5"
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
            STATISTICS
        ════════════════════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-20 px-6" style={{ background: 'var(--surface)' }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {[
                { value: '500+', label: 'Properties Under Care' },
                { value: '98%', label: 'Client Retention' },
                { value: '30+', label: 'Years of Service' },
                { value: '24hr', label: 'Response Time' }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease }}
                  className="text-center"
                >
                  <div className="hp11-stat display text-[clamp(2.2rem,4vw,3.2rem)] mb-2">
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
            TESTIMONIAL — Single voice, beautifully typeset
        ════════════════════════════════════════════════════════════════ */}
        <section className="py-24 lg:py-36 px-6">
          <div className="max-w-[680px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease }}
            >
              {/* Decorative quote */}
              <div
                className="display text-[5.5rem] md:text-[7rem] leading-none select-none mb-[-2rem] md:mb-[-2.8rem]"
                style={{ color: 'var(--green)', opacity: 0.1 }}
              >
                &ldquo;
              </div>

              <blockquote className="display italic text-[clamp(1.15rem,2.4vw,1.6rem)] leading-[1.55] mb-10">
                Oakhill brought a level of care to our estate that we simply
                hadn't experienced before. Their attention to every detail —
                from the gardens to the communal hallways — has made a
                visible difference to how residents feel about their home.
              </blockquote>

              <div className="flex flex-col items-center gap-1.5">
                <div
                  className="w-6 h-[1px] mb-3"
                  style={{ background: 'var(--green)', opacity: 0.3 }}
                />
                <span className="text-[13px] font-medium">Sarah Mitchell</span>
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


        {/* ════════════════════════════════════════════════════════════════
            VALUES + CTA — Combined. The one green section. Strategic.
        ════════════════════════════════════════════════════════════════ */}
        <section id="about" className="py-24 lg:py-32 px-6" style={{ background: 'var(--green)' }}>
          <div className="max-w-[800px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              {/* Values as a horizontal mantra */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2 mb-8">
                {['Consistent Standards', 'Responsive Partnership', 'Transparent Pricing'].map((value, i) => (
                  <div key={value} className="flex items-center gap-6 sm:gap-8">
                    <span
                      className="text-[11px] font-medium uppercase tracking-[0.2em]"
                      style={{ color: 'rgba(255,255,255,0.6)' }}
                    >
                      {value}
                    </span>
                    {i < 2 && (
                      <span
                        className="hidden sm:block text-[3px]"
                        style={{ color: 'rgba(255,255,255,0.15)' }}
                      >
                        ●
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Thin divider */}
              <div
                className="w-12 h-px mx-auto mb-10"
                style={{ background: 'rgba(255,255,255,0.12)' }}
              />

              {/* Statement */}
              <p
                className="display italic text-[clamp(1.2rem,2.6vw,1.75rem)] leading-[1.55] mb-12"
                style={{ color: 'rgba(255,255,255,0.8)' }}
              >
                Three decades of expert care have taught us that there
                are no shortcuts to quality. Let us show you the difference.
              </p>

              {/* CTA */}
              <Link
                to="/contact"
                className="hp11-btn-white inline-flex items-center justify-center px-10 py-4 bg-white text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--green)' }}
              >
                Request Assessment
                <svg className="w-4 h-4 ml-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              {/* Phone — the human touch */}
              <p
                className="mt-8 text-[13px] font-light"
                style={{ color: 'rgba(255,255,255,0.28)' }}
              >
                Or call us directly: 0208 289 1970
              </p>
            </motion.div>
          </div>
        </section>


        {/* ════════════════════════════════════════════════════════════════
            FOOTER
        ════════════════════════════════════════════════════════════════ */}
        <footer className="py-16 lg:py-20 px-6" style={{ background: 'var(--dark)' }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <svg width="12" height="15" viewBox="0 0 15 19" fill="none" aria-hidden="true">
                    <path
                      d="M7.5 0.5C4 5.5 0.5 9.5 0.5 13C0.5 16 3.5 18.5 7.5 18.5S14.5 16 14.5 13C14.5 9.5 11 5.5 7.5 0.5Z"
                      fill="rgba(255,255,255,0.18)"
                    />
                  </svg>
                  <span className="display text-lg" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    Oakhill
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.08)', fontSize: '9px' }}>|</span>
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
                        className="hp11-footer-link text-[13px] font-light"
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

            {/* Coverage areas */}
            <div
              className="py-6 mb-6"
              style={{ borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
            >
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {['Bromley & Surrounding Areas', 'Central London Boroughs', 'Kent County'].map((area, i) => (
                  <div key={area} className="flex items-center gap-6">
                    <span
                      className="text-[10px] font-medium uppercase tracking-[0.15em]"
                      style={{ color: 'rgba(255,255,255,0.18)' }}
                    >
                      {area}
                    </span>
                    {i < 2 && (
                      <span
                        className="hidden sm:block text-[3px]"
                        style={{ color: 'rgba(255,255,255,0.08)' }}
                      >
                        ●
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Copyright */}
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
        </footer>

      </div>
    </div>
  )
}
