import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Hero', href: '#hero' },
  { label: 'Signals', href: '#signals' },
  { label: 'Phases', href: '#phases' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Transformer', href: '#transformer' },
  { label: 'Training', href: '#training' },
  { label: 'Demo', href: '#demo' },
  { label: 'Results', href: '#results' },
  { label: 'Impact', href: '#impact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(8,8,8,0.92)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between h-14">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full border border-[rgba(255,255,255,0.2)] flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z"/>
            </svg>
          </div>
          <span className="font-display font-semibold text-white text-sm tracking-wide hidden sm:block">
            Brain2Text
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              className={`px-3 py-1.5 rounded-md text-xs transition-all duration-200 ${
                active === link.href
                  ? 'text-white bg-[rgba(255,255,255,0.07)]'
                  : 'text-[#666] hover:text-[#aaa] hover:bg-[rgba(255,255,255,0.04)]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]">
          <span className="status-dot" />
          <span className="text-[#888] text-xs hidden sm:block">Live Demo</span>
        </div>
      </div>
    </motion.nav>
  )
}
