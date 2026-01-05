
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Rooms', id: 'rooms' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 border-2 border-gold flex items-center justify-center font-serif text-xl font-bold text-gold">G</div>
          <span className="text-xl font-serif tracking-widest font-bold hidden sm:inline">GOLDSTEP</span>
        </div>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`text-sm uppercase tracking-widest transition-colors hover:text-gold ${activeSection === item.id ? 'text-gold font-bold' : 'text-gray-300'}`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#rooms"
          className="px-6 py-2 bg-gold text-black text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors rounded-none"
        >
          Book Now
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
