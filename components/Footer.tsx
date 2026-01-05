
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 border-2 border-gold flex items-center justify-center font-serif text-xl font-bold text-gold">G</div>
                <span className="text-2xl font-serif tracking-widest font-bold">GOLDSTEP</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Redefining the art of luxury hospitality in Abraka. We blend elegance with emotion to create unforgettable stays.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#rooms" className="hover:text-gold transition-colors">Rooms & Suites</a></li>
              <li><a href="#reviews" className="hover:text-gold transition-colors">Reviews</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Hotel</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Resources</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Cancellation Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-gray-500 text-xs mb-4">Subscribe for special offers and updates.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="bg-neutral-900 border border-white/10 p-2 text-sm text-white focus:outline-none focus:border-gold w-full"
              />
              <button className="bg-gold text-black px-4 font-bold uppercase text-[10px] tracking-widest">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Goldstep Hotels Abraka. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-gray-600 font-bold">
            <span>Delta State, Nigeria</span>
            <span>Est. 2013</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
