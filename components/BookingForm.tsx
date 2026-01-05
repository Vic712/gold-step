
import React from 'react';

const BookingForm: React.FC = () => {
  return (
    <div className="bg-neutral-900 border border-gold/20 shadow-2xl p-6 md:p-10 rounded-xl backdrop-blur-xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-gold font-bold">Check-In</label>
          <input
            type="date"
            className="w-full bg-black/50 border border-white/10 p-3 text-white focus:outline-none focus:border-gold transition-colors"
            defaultValue={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-gold font-bold">Check-Out</label>
          <input
            type="date"
            className="w-full bg-black/50 border border-white/10 p-3 text-white focus:outline-none focus:border-gold transition-colors"
            defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-gold font-bold">Guests</label>
          <select className="w-full bg-black/50 border border-white/10 p-3 text-white focus:outline-none focus:border-gold transition-colors">
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3 Guests</option>
            <option>4+ Guests</option>
          </select>
        </div>

        <button className="w-full bg-gold text-black p-3 font-bold uppercase tracking-widest hover:bg-white transition-colors h-[50px]">
          Check Availability
        </button>
      </div>
    </div>
  );
};

export default BookingForm;
