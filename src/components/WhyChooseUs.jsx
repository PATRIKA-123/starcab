import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Clock, Shield, BadgeCheck, Map } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Punctual Pickups',
    desc: 'We value your time. Our drivers arrive early, every single time — airport, hotel, or home.',
  },
  {
    icon: Shield,
    title: 'Sanitized Vehicles',
    desc: 'Every vehicle is cleaned and sanitized before your journey for a safe, fresh experience.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Drivers',
    desc: 'All our chauffeurs are background-verified, licensed, and experienced on Rajasthan roads.',
  },
  {
    icon: Map,
    title: 'All Rajasthan Coverage',
    desc: 'From Udaipur to Jaisalmer, Jaipur to Jodhpur — we cover every corner of Rajasthan.',
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      className="section-py relative overflow-hidden"
      style={{
        background: '#0D0D0D',
        borderTop: '1px solid rgba(201,168,76,0.08)',
        borderBottom: '1px solid rgba(201,168,76,0.08)',
      }}
      ref={ref}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag">The Star Difference</span>
          <h2 className="section-heading">Why Rajasthan <em style={{ color: '#C9A84C' }}>Trusts Star Cab</em></h2>
          <div className="gold-divider-center" />
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="text-center group"
              >
                {/* Icon circle */}
                <div className="flex justify-center mb-5">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: 'linear-gradient(135deg, rgba(160,120,48,0.15), rgba(201,168,76,0.08))',
                      border: '1.5px solid rgba(201,168,76,0.3)',
                      boxShadow: '0 0 20px rgba(201,168,76,0.08)',
                    }}
                  >
                    <Icon size={26} style={{ color: '#C9A84C' }} />
                  </div>
                </div>

                <h3
                  className="font-display text-xl font-light mb-3"
                  style={{ color: '#F9F6F0', fontStyle: 'italic' }}
                >
                  {f.title}
                </h3>
                <p className="font-body text-sm font-light leading-relaxed" style={{ color: '#8A8070' }}>
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
