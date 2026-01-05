
import React from 'react';
import { ROOMS } from '../constants.tsx';

const RoomGrid: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Luxurious Accommodations</h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-2xl mx-auto">
          From executive suites to premium deluxe rooms, choose the space that matches your lifestyle. 
          Every room is designed with an eye for elegance and a heart for comfort.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
        {ROOMS.map((room) => (
          <div key={room.id} className="group relative overflow-hidden bg-neutral-900 border border-white/5 hover:border-gold/30 transition-all duration-500">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-serif mb-2">{room.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.slice(0, 3).map((am) => (
                      <span key={am} className="text-[10px] uppercase tracking-tighter bg-gold/10 text-gold px-2 py-1 rounded">
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-gold font-bold text-xl">₦{room.price.toLocaleString()}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">per night</span>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                {room.description}
              </p>

              <button className="w-full py-4 border border-gold/50 text-gold hover:bg-gold hover:text-black transition-all font-bold uppercase tracking-widest text-sm">
                Book This Room
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomGrid;
