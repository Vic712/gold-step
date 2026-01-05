
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden rounded-2xl relative z-10">
          <img
            src="https://copilot.microsoft.com/th/id/BCO.afcd5678-d4b4-463f-bb96-a3e803ed3271.png"
            alt="Hotel Interior"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-8 -right-8 w-64 h-64 border-8 border-gold/10 -z-0 rounded-2xl hidden md:block"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="bg-gold text-black p-8 rounded-full w-32 h-32 flex flex-col items-center justify-center text-center rotate-12 shadow-2xl">
            <span className="text-2xl font-bold">10+</span>
            <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Years of Excellence</span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
          Where <span className="text-gold">Abraka's</span> Heart Meets <span className="italic">Luxury</span>
        </h2>
        
        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>
            Goldstep Hotels is more than just a place to stay; it's a destination of distinction located in the vibrant heart of Abraka, Delta State. 
            Designed for the discerning traveler, we offer a sanctuary where sophisticated style meets warm Nigerian hospitality.
          </p>
          <p>
            From our meticulously curated suites to our world-class dining options, every detail is engineered to provide an unparalleled guest experience. 
            Whether you're here for academic engagements, business, or leisure, our 4.1-star service ensures your needs are met with grace and precision.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-12">
          <div>
            <h4 className="text-gold font-bold mb-2 uppercase tracking-widest text-xs">Prime Location</h4>
            <p className="text-sm text-gray-500">Minutes away from major institutions and natural attractions in Abraka.</p>
          </div>
          <div>
            <h4 className="text-gold font-bold mb-2 uppercase tracking-widest text-xs">Exquisite Dining</h4>
            <p className="text-sm text-gray-500">Savor local and international delicacies prepared by master chefs.</p>
          </div>
          <div>
            <h4 className="text-gold font-bold mb-2 uppercase tracking-widest text-xs">24/7 Security</h4>
            <p className="text-sm text-gray-500">Your safety is our priority with state-of-the-art surveillance and trained personnel.</p>
          </div>
          <div>
            <h4 className="text-gold font-bold mb-2 uppercase tracking-widest text-xs">Premium Spa</h4>
            <p className="text-sm text-gray-500">Rejuvenate your senses with our selection of therapeutic treatments.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
