import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const WA_LINK = 'https://wa.me/917300468152?text=Hello%20Star%20Cab%20Udaipur%2C%20I%20want%20to%20book%20a%20cab';

const steps = [
  {
    num: '01',
    title: 'Call or WhatsApp',
    desc: 'Reach us anytime at +91 73004 68152 via call or WhatsApp — we\'re available 24/7.',
  },
  {
    num: '02',
    title: 'Share Your Route',
    desc: 'Tell us your pickup location, destination, and travel date.',
  },
  {
    num: '03',
    title: 'Choose Your Vehicle',
    desc: 'Pick from Sedan, SUV, Innova, or Tempo Traveller based on your group size.',
  },
  {
    num: '04',
    title: 'Confirm Booking',
    desc: 'We\'ll confirm your booking instantly and share driver details in advance.',
  },
  {
    num: '05',
    title: 'Meet Your Driver',
    desc: 'Your verified chauffeur arrives at your door, on time, every time.',
  },
];

export default function HowToBook() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      className="section-py"
      style={{
        background: 'linear-gradient(to bottom, #0D0D0D, #0A0A0A)',
        borderTop: '1px solid rgba(201,168,76,0.08)',
      }}
      ref={ref}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag">Simple Process</span>
          <h2 className="section-heading">Booking is <em style={{ color: '#C9A84C' }}>Simple</em></h2>
          <div className="gold-divider-center" />
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop */}
          <div
            className="absolute top-8 left-0 right-0 hidden lg:block"
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)',
              top: '28px',
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center relative"
              >
                {/* Number badge */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4 relative z-10 font-display text-xl font-light"
                  style={{
                    background: 'linear-gradient(135deg, #A07830, #C9A84C)',
                    color: '#0A0A0A',
                    boxShadow: '0 0 20px rgba(201,168,76,0.3)',
                    fontStyle: 'italic',
                  }}
                >
                  {step.num}
                </div>
                <h3
                  className="font-display text-base font-light mb-2"
                  style={{ color: '#F9F6F0', fontStyle: 'italic' }}
                >
                  {step.title}
                </h3>
                <p className="font-body text-xs font-light leading-relaxed" style={{ color: '#8A8070' }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center mt-14"
        >
          <a
            href="tel:+917300468152"
            className="btn-gold pulse-gold flex items-center gap-2"
          >
            <Phone size={16} />
            Call Now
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
