'use client';

import Image from 'next/image';

export default function Team() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-[#F7F5F0]">
            <Image
              src="https://picsum.photos/seed/man/800/800"
              alt="Gareth Davies, Founder"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="font-heading text-3xl font-semibold">Gareth Davies</p>
              <p className="text-[#C9A96E] font-mono text-sm uppercase tracking-widest mt-1">Founder & Head Craftsman</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#1B3A2D] mb-8">
              "I started Cardiff Stone & Garden because I was tired of seeing corners cut."
            </h2>
            <div className="space-y-6 text-lg text-gray-600 font-body leading-relaxed">
              <p>
                After 15 years in the trade, I realised that most landscaping companies were focused on volume, not quality. They'd rush a patio, skip the proper sub-base, and move on to the next job.
              </p>
              <p>
                We do things differently. We take the time to understand your vision, source the best materials, and build it right the first time. Whether it's a small courtyard in Canton or a sprawling lawn in Cyncoed, we treat every garden as if it were our own.
              </p>
              <p className="font-drama italic text-2xl text-[#1B3A2D] mt-8">
                — Gareth
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
