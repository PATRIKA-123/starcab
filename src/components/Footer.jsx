import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import logoImg from '../logo.png';

const WA_LINK = 'https://wa.me/917300468152?text=Hello%20Star%20Cab%20Udaipur%2C%20I%20want%20to%20book%20a%20cab';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const fleetLinks = [
  'Sedan (Toyota Etios / Dzire)',
  'SUV (Ertiga / Rumion)',
  'Large SUV (Innova)',
  'Tempo Traveller (12+1)',
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      style={{
        background: '#080808',
        borderTop: '1px solid rgba(201,168,76,0.15)',
      }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Col 1 — Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logoImg}
                alt="Star Cab Udaipur Logo"
                className="h-16 w-auto object-contain"
                style={{ filter: 'drop-shadow(0 0 8px rgba(201,168,76,0.3))' }}
              />
            </div>
            <p className="font-body text-sm font-light leading-relaxed mb-5" style={{ color: '#8A8070' }}>
              Hallmark of Luxury Travel — All Rajasthan. Your premium cab service from Udaipur to every corner of Rajasthan.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: 'rgba(201,168,76,0.1)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    color: '#C9A84C',
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4
              className="font-body text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: '#C9A84C' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="font-body text-sm font-light transition-colors duration-200 hover:text-gold-DEFAULT flex items-center gap-2 group"
                    style={{ color: '#8A8070' }}
                  >
                    <span
                      className="w-3 h-px transition-all duration-200 group-hover:w-5"
                      style={{ background: '#C9A84C', display: 'inline-block' }}
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Fleet */}
          <div>
            <h4
              className="font-body text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: '#C9A84C' }}
            >
              Our Fleet
            </h4>
            <ul className="space-y-3">
              {fleetLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#fleet"
                    onClick={(e) => { e.preventDefault(); scrollTo('#fleet'); }}
                    className="font-body text-sm font-light transition-colors duration-200 hover:text-gold-DEFAULT flex items-center gap-2 group"
                    style={{ color: '#8A8070' }}
                  >
                    <span
                      className="w-3 h-px transition-all duration-200 group-hover:w-5"
                      style={{ background: '#C9A84C', display: 'inline-block' }}
                    />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4
              className="font-body text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: '#C9A84C' }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} style={{ color: '#C9A84C', flexShrink: 0, marginTop: '2px' }} />
                <span className="font-body text-sm font-light" style={{ color: '#8A8070' }}>
                  Udaipur, Rajasthan, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} style={{ color: '#C9A84C', flexShrink: 0 }} />
                <a
                  href="tel:+917300468152"
                  className="font-body text-sm font-light transition-colors duration-200 hover:text-gold-DEFAULT"
                  style={{ color: '#8A8070' }}
                >
                  +91 73004 68152
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} style={{ color: '#C9A84C', flexShrink: 0 }} />
                <a
                  href="mailto:Balajitoursudaipur@gmail.com"
                  className="font-body text-sm font-light transition-colors duration-200 hover:text-gold-DEFAULT break-all"
                  style={{ color: '#8A8070' }}
                >
                  Balajitoursudaipur@gmail.com
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-xs"
                style={{ borderRadius: '2px' }}
              >
                Book on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }}
        >
          <p className="font-body text-xs font-light" style={{ color: '#6a6258' }}>
            © 2025 Star Cab Udaipur. All rights reserved.
          </p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="font-body text-xs font-light transition-colors duration-200 hover:text-gold-DEFAULT"
                style={{ color: '#6a6258' }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
