import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: '500+', label: 'Happy Clients' },
  { value: '4', label: 'Vehicle Categories' },
  { value: 'All', label: 'Rajasthan Covered' },
  { value: '24/7', label: 'Available' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" className="section-py" style={{ background: '#0D0D0D' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="img-overlay-wrap rounded-sm overflow-hidden" style={{ height: '480px' }}>
              <img
                src="https://plus.unsplash.com/premium_photo-1697730342875-3788c28451cd?q=80&w=2096&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Udaipur Palace"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(10,10,10,0.3) 0%, transparent 60%)',
                }}
              />
            </div>
            {/* Decorative gold frame */}
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 border border-gold-DEFAULT pointer-events-none opacity-30"
              style={{ borderColor: '#C9A84C' }}
            />
            <div
              className="absolute -top-4 -left-4 w-20 h-20 border border-gold-DEFAULT pointer-events-none opacity-20"
              style={{ borderColor: '#C9A84C' }}
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          >
            <span className="section-tag">Udaipur's Most Trusted Cab Service</span>
            <h2 className="section-heading">
              Magical Journeys<br />
              <em style={{ color: '#C9A84C' }}>Across Rajasthan</em>
            </h2>
            <div className="gold-divider" />
            <p className="font-body font-light leading-relaxed mb-6" style={{ color: '#b0a89a', fontSize: '1rem' }}>
              Star Cab Udaipur is your trusted travel partner across all of Rajasthan.
              Whether you need a sedan for a quick airport run or a Tempo Traveller for a
              large group Rajasthan tour, we have the perfect vehicle and the right driver.
            </p>
            <p className="font-body font-light leading-relaxed mb-8" style={{ color: '#8A8070', fontSize: '0.95rem' }}>
              Our professional chauffeurs know every road in Rajasthan — from the royal forts of
              Chittorgarh to the golden dunes of Jaisalmer. We combine luxury, reliability, and
              local expertise to create unforgettable journeys.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div
                    className="font-display text-3xl font-light"
                    style={{ color: '#C9A84C', fontStyle: 'italic' }}
                  >
                    {s.value}
                  </div>
                  <div className="font-body text-xs tracking-wider mt-1" style={{ color: '#8A8070' }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
