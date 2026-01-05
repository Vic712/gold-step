
import React from 'react';
import { REVIEWS } from '../constants.tsx';

const Reviews: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Guest Experiences</h2>
          <p className="text-gray-400">What our valued guests say about their stay at Goldstep.</p>
        </div>
        
        <div className="flex flex-col items-center p-6 bg-black/40 border border-gold/20 rounded-2xl">
          <div className="text-5xl font-bold text-gold mb-1">4.1</div>
          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4].map((s) => (
              <span key={s} className="text-gold">★</span>
            ))}
            <span className="text-gray-600">★</span>
          </div>
          <div className="text-xs uppercase tracking-widest text-gray-400">109 Google Reviews</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review) => (
          <div key={review.id} className="bg-black/40 p-8 rounded-2xl border border-white/5 relative">
            <div className="text-gold text-4xl font-serif absolute top-4 right-8 opacity-20">"</div>
            <div className="flex items-center gap-4 mb-6">
              <img
                src={review.avatar}
                alt={review.author}
                className="w-12 h-12 rounded-full border border-gold/50"
              />
              <div>
                <h4 className="font-bold text-white">{review.author}</h4>
                <p className="text-xs text-gray-500">{review.date}</p>
              </div>
            </div>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < review.rating ? "text-gold" : "text-gray-700"}>★</span>
              ))}
            </div>
            <p className="text-gray-300 italic leading-relaxed text-sm">
              "{review.comment}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
