import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { destinations } from '../data/destinations';
import { MapPin } from 'lucide-react';

// Distinct images per destination
const DEST_IMAGES = {
  'udaipur':     'https://plus.unsplash.com/premium_photo-1697729789803-48b0c82365ff?q=80&w=1961&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'mount-abu':   'https://images.unsplash.com/photo-1630825828081-e80577f6e2df?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'kumbhalgarh': 'https://plus.unsplash.com/premium_photo-1697730385162-fa617cfd46d8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'chittorgarh': 'https://plus.unsplash.com/premium_photo-1697730296129-eb26df35b40b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'jaisalmer':   'https://plus.unsplash.com/premium_photo-1697729825269-34ebf9010f22?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'jaipur':      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80',
  'pushkar':     'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80',
  'nathdwara':   'https://i.pinimg.com/736x/b4/6a/19/b46a1956d4c0d41ddc7fb16abdad0fe1.jpg',
  'ranakpur':    'https://images.unsplash.com/photo-1580834341580-8c17a3a630ca?auto=format&fit=crop&w=600&q=80',
};

function DestCard({ dest, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="img-overlay-wrap relative rounded-sm overflow-hidden cursor-pointer group"
      style={{ height: '220px' }}
    >
      <img
        src={DEST_IMAGES[dest.id] || dest.image}
        alt={dest.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)',
        }}
      />
      {/* Hover reveal overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'rgba(201,168,76,0.08)' }}
      />

      {/* Text overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex items-center gap-1.5 mb-1">
          <MapPin size={10} style={{ color: '#C9A84C', flexShrink: 0 }} />
          <span
            className="font-body text-xs tracking-widest uppercase"
            style={{ color: 'rgba(201,168,76,0.7)' }}
          >
            {dest.tag}
          </span>
        </div>
        <h3
          className="font-display text-xl font-light"
          style={{ color: '#F9F6F0', fontStyle: 'italic', lineHeight: 1.2 }}
        >
          {dest.name}
        </h3>
      </div>

      {/* Gold border on hover */}
      <div
        className="absolute inset-0 border border-transparent group-hover:border-gold-DEFAULT transition-all duration-300 pointer-events-none"
        style={{ borderColor: 'rgba(201,168,76,0)' }}
      />
    </motion.div>
  );
}

export default function Destinations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="destinations" className="section-py" style={{ background: '#0A0A0A' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag">Luxury Destinations</span>
          <h2 className="section-heading">Every Corner of <em style={{ color: '#C9A84C' }}>Rajasthan</em></h2>
          <div className="gold-divider-center" />
          <p className="font-body text-sm max-w-xl mx-auto" style={{ color: '#8A8070' }}>
            From the serene lakes of Udaipur to the golden desert of Jaisalmer — we drive you to every wonder Rajasthan holds.
          </p>
        </motion.div>

        {/* 3×3 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {destinations.map((dest, i) => (
            <DestCard key={dest.id} dest={dest} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
