import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import logoImg from '../logo.png';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(10,10,10,0.97)'
            : 'linear-gradient(to bottom, rgba(10,10,10,0.85), transparent)',
          boxShadow: scrolled ? '0 1px 0 rgba(201,168,76,0.15), 0 4px 24px rgba(0,0,0,0.6)' : 'none',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleLink('#home'); }}
              className="flex items-center gap-3 group"
            >
              <img
                src={logoImg}
                alt="Star Cab Udaipur Logo"
                className="h-14 w-auto object-contain"
                style={{ filter: 'drop-shadow(0 0 8px rgba(201,168,76,0.4))' }}
              />
              <div className="hidden sm:block">
                <div
                  className="font-display text-xl font-light tracking-widest"
                  style={{ color: '#C9A84C', fontStyle: 'italic' }}
                >
                  STAR CAB
                </div>
                <div
                  className="text-xs tracking-[0.25em] font-body font-light"
                  style={{ color: '#8A8070', marginTop: '-2px' }}
                >
                  UDAIPUR
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleLink(link.href); }}
                  className="font-body text-sm font-light tracking-wider transition-colors duration-200 hover:text-gold-DEFAULT relative group"
                  style={{ color: '#c8c0b0', letterSpacing: '0.1em' }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                    style={{ background: '#C9A84C' }}
                  />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="tel:+917300468152"
                className="btn-gold pulse-gold flex items-center gap-2"
                style={{ borderRadius: '50px', padding: '0.6rem 1.25rem' }}
              >
                <Phone size={14} />
                <span>Book Now — 73004 68152</span>
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? (
                <X size={22} color="#C9A84C" />
              ) : (
                <>
                  <span className="block w-6 h-0.5" style={{ background: '#C9A84C' }} />
                  <span className="block w-4 h-0.5" style={{ background: '#C9A84C' }} />
                  <span className="block w-6 h-0.5" style={{ background: '#C9A84C' }} />
                </>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-0 right-0 z-40 lg:hidden"
            style={{
              background: 'rgba(10,10,10,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(201,168,76,0.2)',
            }}
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => { e.preventDefault(); handleLink(link.href); }}
                  className="font-body text-base tracking-wider py-2 border-b"
                  style={{
                    color: '#c8c0b0',
                    borderColor: 'rgba(201,168,76,0.1)',
                    letterSpacing: '0.12em',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="tel:+917300468152"
                className="btn-gold mt-2 justify-center"
                style={{ borderRadius: '50px' }}
              >
                <Phone size={14} />
                Call to Book — 73004 68152
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
