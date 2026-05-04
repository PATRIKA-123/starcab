import { motion } from 'framer-motion';
import { Phone, Car } from 'lucide-react';
import BookingWidget from './BookingWidget';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero() {
  const scrollToFleet = () => {
    document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1920&q=80)',
        }}
      />
      {/* Multi-layer dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.55) 40%, rgba(10,10,10,0.75) 75%, rgba(10,10,10,0.95) 100%)',
        }}
      />
      {/* Gold vignette glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(201,168,76,0.05) 0%, transparent 65%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Tag */}
        <motion.div {...fadeUp(0)}>
          <span
            className="section-tag"
            style={{
              border: '1px solid rgba(201,168,76,0.3)',
              padding: '0.35rem 1rem',
              borderRadius: '1px',
            }}
          >
            All Rajasthan · Udaipur Based
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          {...fadeUp(0.15)}
          className="font-display text-white mt-4"
          style={{
            fontSize: 'clamp(3rem, 10vw, 6.5rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1,
            textShadow: '0 0 60px rgba(201,168,76,0.15)',
          }}
        >
          Star Cab Udaipur
        </motion.h1>

        {/* Gold line */}
        <motion.div {...fadeUp(0.25)} className="gold-divider-center my-4" />

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.3)}
          className="font-body font-light text-base sm:text-lg max-w-xl mx-auto mb-8"
          style={{ color: '#c8c0b0', letterSpacing: '0.05em' }}
        >
          Premium Fleet · Expert Chauffeurs · Every Destination in Rajasthan
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.4)}
          className="flex flex-wrap gap-4 justify-center mb-10"
        >
          <button onClick={scrollToFleet} className="btn-gold flex items-center gap-2">
            <Car size={16} />
            Explore Our Fleet
          </button>
          <a href="tel:+917300468152" className="btn-outline flex items-center gap-2">
            <Phone size={16} />
            Call to Book
          </a>
        </motion.div>

        {/* Booking Widget */}
        <motion.div {...fadeUp(0.5)}>
          <BookingWidget />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ color: '#C9A84C' }}
      >
        <span className="text-xs tracking-widest font-body" style={{ letterSpacing: '0.2em' }}>SCROLL</span>
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, #C9A84C, transparent)' }} />
      </motion.div>
    </section>
  );
}
