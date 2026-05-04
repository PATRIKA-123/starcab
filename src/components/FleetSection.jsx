import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Car, Bus, Users } from 'lucide-react';
import { fleet } from '../data/fleet';

const WA_LINK = 'https://wa.me/917300468152?text=Hello%20Star%20Cab%20Udaipur%2C%20I%20want%20to%20book%20a%20cab';

function FleetCard({ vehicle, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card relative p-6 flex flex-col"
      style={{ background: '#141414' }}
    >
      {/* Most Popular ribbon */}
      {vehicle.popular && (
        <div className="ribbon">★ Most Popular</div>
      )}

      {/* Category badge */}
      <div className="mb-4">
        <span
          className="inline-block text-xs font-body font-semibold tracking-widest uppercase px-3 py-1"
          style={{
            background: 'linear-gradient(135deg, rgba(160,120,48,0.2), rgba(201,168,76,0.15))',
            border: '1px solid rgba(201,168,76,0.3)',
            color: '#C9A84C',
            borderRadius: '1px',
          }}
        >
          {vehicle.category}
        </span>
      </div>

      {/* Icon + Capacity */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
        >
          {vehicle.icon === 'bus' ? (
            <Bus size={18} style={{ color: '#C9A84C' }} />
          ) : (
            <Car size={18} style={{ color: '#C9A84C' }} />
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <Users size={13} style={{ color: '#8A8070' }} />
          <span className="font-body text-sm" style={{ color: '#8A8070' }}>
            {vehicle.capacity} Passengers
          </span>
        </div>
      </div>

      {/* Models */}
      <div className="flex flex-wrap gap-2 mb-4">
        {vehicle.models.map((m) => (
          <span
            key={m}
            className="text-xs font-body px-2.5 py-1 rounded-sm"
            style={{
              background: '#1C1C1C',
              border: '1px solid rgba(201,168,76,0.15)',
              color: '#c8c0b0',
            }}
          >
            {m}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="font-body text-sm font-light mb-4 flex-grow" style={{ color: '#8A8070', lineHeight: 1.6 }}>
        {vehicle.description}
      </p>

      {/* Features */}
      <ul className="mb-4 space-y-1.5">
        {vehicle.features.map((f) => (
          <li key={f} className="flex items-center gap-2 font-body text-sm" style={{ color: '#b0a89a' }}>
            <Check size={13} style={{ color: '#C9A84C', flexShrink: 0 }} />
            {f}
          </li>
        ))}
      </ul>

      {/* Best for */}
      <p
        className="font-body text-xs italic mb-5 pb-4"
        style={{
          color: '#6a6258',
          borderBottom: '1px solid rgba(201,168,76,0.1)',
        }}
      >
        <span style={{ color: '#C9A84C' }}>Best for:</span> {vehicle.bestFor}
      </p>

      {/* CTA */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold w-full justify-center text-xs"
        style={{ borderRadius: '2px' }}
      >
        Book This Vehicle →
      </a>
    </motion.div>
  );
}

export default function FleetSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="fleet" className="section-py" style={{ background: '#0A0A0A' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag">Our Premium Fleet</span>
          <h2 className="section-heading">Choose Your <em style={{ color: '#C9A84C' }}>Perfect Ride</em></h2>
          <div className="gold-divider-center" />
          <p className="font-body text-sm max-w-xl mx-auto" style={{ color: '#8A8070' }}>
            From compact sedans to spacious tempo travellers — we have the right vehicle for every journey across Rajasthan.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {fleet.map((vehicle, i) => (
            <FleetCard key={vehicle.id} vehicle={vehicle} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
