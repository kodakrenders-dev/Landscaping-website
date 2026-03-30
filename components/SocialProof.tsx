'use client';

import { Star } from 'lucide-react';

export default function SocialProof() {
  const reviews = [
    {
      name: 'Sarah T.',
      loc: 'Pontcanna',
      service: 'Bespoke Paving',
      text: 'Cardiff Stone & Garden completely transformed our driveway. The attention to detail on the block paving was incredible. Highly recommended.',
    },
    {
      name: 'David L.',
      loc: 'Roath',
      service: 'Custom Decking',
      text: 'Professional from start to finish. They built a beautiful composite deck that has become the centrepiece of our summer. Clean, polite, and on time.',
    },
    {
      name: 'Emma W.',
      loc: 'Cyncoed',
      service: 'Full Transformation',
      text: 'We had a complete garden overhaul. The team managed everything from the initial design to the final planting. It looks like a different property.',
    },
  ];

  return (
    <section className="py-32 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <div className="mb-20">
          <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-heading font-bold text-[#1B3A2D] leading-none mb-4 tracking-tighter">
            50+
          </h2>
          <p className="text-2xl md:text-4xl font-drama italic text-[#C9A96E] mb-4">
            Five-Star Reviews
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-400 font-medium">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C9A96E] text-[#C9A96E]" />
              ))}
            </span>
            <span>Rated 5.0 on Google</span>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-12 no-scrollbar snap-x snap-mandatory">
          {reviews.map((review, i) => (
            <div 
              key={i}
              className="min-w-[300px] md:min-w-[400px] bg-[#1A1A1A] p-8 rounded-[2rem] text-left snap-center border border-white/5"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />
                ))}
              </div>
              <p className="text-lg text-gray-300 font-body mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <p className="font-bold text-white">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.loc}</p>
                </div>
                <span className="text-xs font-mono text-[#C9A96E] uppercase tracking-wider bg-[#C9A96E]/10 px-3 py-1 rounded-full">
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#quote"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#C9A96E] text-[#111111] font-semibold text-lg transition-transform hover:scale-105 active:scale-95"
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
