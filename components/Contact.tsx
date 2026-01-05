
import React from 'react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for contacting Goldstep Hotels. We will get back to you shortly.');
  };

  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Connect With Us</h2>
        <div className="w-24 h-1 bg-gold mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-10">
          <div>
            <h3 className="text-xl font-serif text-gold mb-4">Location</h3>
            <p className="text-gray-400">R43F+GC, Abraka 330105, Delta State, Nigeria</p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block mt-4 text-xs font-bold uppercase tracking-widest text-white border-b border-gold hover:text-gold transition-colors"
            >
              Get Directions
            </a>
          </div>

          <div>
            <h3 className="text-xl font-serif text-gold mb-4">Reservations</h3>
            <p className="text-gray-400">+234 800 GOLDSTEP</p>
            <p className="text-gray-400">reservations@goldstephotels.com</p>
          </div>

          <div>
            <h3 className="text-xl font-serif text-gold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {['Facebook', 'Instagram', 'X'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current"></div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-neutral-900 p-10 border border-white/5 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Full Name</label>
                <input
                  required
                  type="text"
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-gold"
                  placeholder="Enter your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Email Address</label>
                <input
                  required
                  type="email"
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-gold"
                  placeholder="name@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-500">Subject</label>
              <select className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-gold">
                <option>Room Inquiry</option>
                <option>Event Booking</option>
                <option>Feedback</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-500">Message</label>
              <textarea
                required
                rows={4}
                className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-gold"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-gold text-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
