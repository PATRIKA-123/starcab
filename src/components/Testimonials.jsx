import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  // Auto-scroll
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="section-py overflow-hidden"
      style={{
        background: '#0D0D0D',
        borderTop: '1px solid rgba(201,168,76,0.08)',
      }}
      ref={ref}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag">Client Stories</span>
          <h2 className="section-heading">What Our <em style={{ color: '#C9A84C' }}>Clients Say</em></h2>
          <div className="gold-divider-center" />
        </motion.div>

        {/* Testimonial card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
          style={{ minHeight: '260px' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="p-8 sm:p-10 rounded-sm text-center relative"
              style={{
                background: '#141414',
                border: '1px solid rgba(201,168,76,0.15)',
              }}
            >
              {/* Quote icon */}
              <div className="flex justify-center mb-6">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(201,168,76,0.1)' }}
                >
                  <Quote size={20} style={{ color: '#C9A84C' }} />
                </div>
              </div>

              {/* Stars */}
              <div className="stars text-lg mb-5">
                {'★'.repeat(testimonials[active].stars)}
              </div>

              {/* Quote */}
              <p
                className="font-display text-xl font-light italic leading-relaxed mb-6 max-w-2xl mx-auto"
                style={{ color: '#c8c0b0' }}
              >
                "{testimonials[active].quote}"
              </p>

              {/* Divider */}
              <div
                className="w-12 h-px mx-auto mb-4"
                style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }}
              />

              {/* Name */}
              <div>
                <p
                  className="font-body font-semibold text-sm tracking-wider"
                  style={{ color: '#F9F6F0' }}
                >
                  {testimonials[active].name}
                </p>
                <p className="font-body text-xs mt-1" style={{ color: '#8A8070' }}>
                  {testimonials[active].city}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300"
              style={{
                width: i === active ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: i === active ? '#C9A84C' : 'rgba(201,168,76,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
