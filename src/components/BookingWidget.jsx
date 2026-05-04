import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Calendar, Clock, Users, Car, ChevronDown } from 'lucide-react';

const TRIP_TYPES = ['Outstation', 'Local', 'Airport'];
const SUB_TYPES = ['One Way', 'Round Trip'];
const VEHICLES = ['Sedan (Toyota Etios / Dzire)', 'SUV (Ertiga / Rumion)', 'Large SUV (Innova)', 'Tempo Traveller (12+1)'];

export default function BookingWidget() {
  const [tripType, setTripType] = useState('Outstation');
  const [subType, setSubType] = useState('One Way');
  const [form, setForm] = useState({ from: '', to: '', date: '', time: '', passengers: '', vehicle: '' });

  const wa = () => {
    const msg = `Hello Star Cab Udaipur, I want to book a cab!\n\nTrip: ${tripType} (${subType})\nFrom: ${form.from || '-'}\nTo: ${form.to || '-'}\nDate: ${form.date || '-'}\nTime: ${form.time || '-'}\nPassengers: ${form.passengers || '-'}\nVehicle: ${form.vehicle || '-'}`;
    window.open(`https://wa.me/917300468152?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div
      className="glass rounded-sm p-5 w-full max-w-2xl mx-auto"
      style={{ border: '1px solid rgba(201,168,76,0.25)' }}
    >
      {/* Trip type tabs */}
      <div className="flex gap-1 mb-4 bg-black bg-opacity-40 rounded-sm p-1">
        {TRIP_TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setTripType(t)}
            className="flex-1 py-2 text-xs font-body font-semibold tracking-widest uppercase transition-all duration-200 rounded-sm"
            style={{
              background: tripType === t ? 'linear-gradient(135deg,#A07830,#C9A84C)' : 'transparent',
              color: tripType === t ? '#0A0A0A' : '#8A8070',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Sub tabs */}
      <div className="flex gap-3 mb-4">
        {SUB_TYPES.map((s) => (
          <button
            key={s}
            onClick={() => setSubType(s)}
            className="flex items-center gap-2 text-xs font-body tracking-wide transition-colors duration-200"
            style={{ color: subType === s ? '#C9A84C' : '#8A8070' }}
          >
            <span
              className="w-3.5 h-3.5 rounded-full border flex-shrink-0 flex items-center justify-center"
              style={{ borderColor: subType === s ? '#C9A84C' : '#8A8070' }}
            >
              {subType === s && <span className="w-2 h-2 rounded-full" style={{ background: '#C9A84C' }} />}
            </span>
            {s}
          </button>
        ))}
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" style={{ color: '#C9A84C' }} />
          <input
            type="text"
            placeholder="From (e.g. Udaipur)"
            className="input-dark pl-8"
            value={form.from}
            onChange={(e) => setForm({ ...form, from: e.target.value })}
          />
        </div>
        <div className="relative">
          <Navigation size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" style={{ color: '#C9A84C' }} />
          <input
            type="text"
            placeholder="To (e.g. Jaipur)"
            className="input-dark pl-8"
            value={form.to}
            onChange={(e) => setForm({ ...form, to: e.target.value })}
          />
        </div>
        <div className="relative">
          <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" style={{ color: '#C9A84C' }} />
          <input
            type="date"
            className="input-dark pl-8"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div className="relative">
          <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" style={{ color: '#C9A84C' }} />
          <input
            type="time"
            className="input-dark pl-8"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />
        </div>
        <div className="relative">
          <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" style={{ color: '#C9A84C' }} />
          <input
            type="number"
            placeholder="Passengers"
            min="1"
            max="20"
            className="input-dark pl-8"
            value={form.passengers}
            onChange={(e) => setForm({ ...form, passengers: e.target.value })}
          />
        </div>
        <div className="relative">
          <Car size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" style={{ color: '#C9A84C' }} />
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none" style={{ color: '#C9A84C' }} />
          <select
            className="input-dark pl-8 pr-8 appearance-none"
            value={form.vehicle}
            onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
          >
            <option value="">Select Vehicle</option>
            {VEHICLES.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={wa}
        className="btn-gold w-full mt-4 justify-center text-sm"
        style={{ borderRadius: '2px' }}
      >
        Request a Cab via WhatsApp
      </motion.button>
    </div>
  );
}
