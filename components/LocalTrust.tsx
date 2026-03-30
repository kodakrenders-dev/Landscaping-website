'use client';

import { MapPin } from 'lucide-react';

export default function LocalTrust() {
  const neighbourhoods = [
    { name: 'Roath', top: '35%', left: '60%' },
    { name: 'Canton', top: '55%', left: '35%' },
    { name: 'Pontcanna', top: '45%', left: '45%' },
    { name: 'Cyncoed', top: '25%', left: '70%' },
    { name: 'Llandaff', top: '30%', left: '30%' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#1B3A2D] mb-6">
          Proudly serving Cardiff and the surrounding areas.
        </h2>
        <p className="text-lg text-gray-600 font-body mb-8 leading-relaxed">
          Local knowledge matters. We know the soil in Roath, the planning rules in Pontcanna, and the weather across South Wales. We don't just build gardens; we build them to thrive in Cardiff's unique climate.
        </p>
        
        <div className="flex flex-wrap justify-center gap-3">
          {neighbourhoods.map((n) => (
            <a 
              key={n.name}
              href={`#service-${n.name.toLowerCase()}`}
              className="px-4 py-2 rounded-full border border-gray-200 text-sm font-medium text-gray-600 hover:border-[#1B3A2D] hover:text-[#1B3A2D] transition-colors flex items-center gap-2"
            >
              <MapPin className="w-3 h-3" />
              Landscaping in {n.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
