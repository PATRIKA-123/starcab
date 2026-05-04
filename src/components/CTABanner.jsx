import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const WA_LINK = 'https://wa.me/917300468152?text=Hello%20Star%20Cab%20Udaipur%2C%20I%20want%20to%20book%20a%20cab';

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      className="relative py-24 overflow-hidden"
      ref={ref}
    >
      {/* BG image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1920&q=80)',
        }}
      />
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(10,10,10,0.82)' }}
      />
      {/* Gold shimmer overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span
            className="section-tag"
            style={{ border: '1px solid rgba(201,168,76,0.3)', padding: '0.35rem 1rem', borderRadius: '1px' }}
          >
            Start Your Journey
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-white mt-4 mb-3"
          style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: 300, fontStyle: 'italic' }}
        >
          Ready to Explore <span style={{ color: '#C9A84C' }}>Rajasthan?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-base mb-10 font-light"
          style={{ color: '#b0a89a' }}
        >
          Book your cab now — Udaipur to anywhere in Rajasthan
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="tel:+917300468152"
            className="btn-gold pulse-gold flex items-center gap-2"
          >
            <Phone size={16} />
            Call +91 73004 68152
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex items-center gap-2"
          >
            <MessageCircle size={16} />
            WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
