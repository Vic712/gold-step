
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video/Image Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/id/122/1920/1080"
          alt="Luxury Hotel"
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <div className="mb-6 inline-block">
          <div className="flex items-center gap-4 justify-center mb-4">
            <span className="h-px w-12 bg-gold"></span>
            <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold">Abraka's Finest</span>
            <span className="h-px w-12 bg-gold"></span>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">
          Experience <span className="italic text-gold">Comfort</span> and Luxury
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Step into a world of sophisticated elegance at Goldstep Hotels. 
          Where every stay is a masterpiece of hospitality.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#rooms"
            className="w-full sm:w-auto px-10 py-4 bg-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-all transform hover:-translate-y-1"
          >
            View Our Rooms
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto px-10 py-4 border border-white/30 text-white font-bold uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            Explore Amenities
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gold rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
