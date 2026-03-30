'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.2,
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[100dvh] w-full flex items-end pb-24 md:pb-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/garden/1920/1080"
          alt="Architectural garden with slate paving and evening lighting"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Heavy Primary-to-Black gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#1B3A2D]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl">
          <h1 className="hero-text text-5xl md:text-7xl lg:text-8xl font-heading text-white leading-[0.9] tracking-tight mb-6">
            <span className="font-bold block">Stone is the</span>
            <span className="font-drama italic text-[#C9A96E] block mt-2">Standard.</span>
          </h1>
          
          <p className="hero-text text-lg md:text-xl text-gray-200 font-body max-w-xl mb-10 leading-relaxed">
            Premium landscaping, paving, and garden transformations — proudly serving Roath, Canton, Pontcanna, Cyncoed, and Llandaff.
          </p>

          <div className="hero-text flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <a
              href="#quote"
              className="group relative overflow-hidden bg-[#C9A96E] text-[#111111] px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Get a Free Quote</span>
              <div className="absolute inset-0 h-full w-full bg-white translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0" />
            </a>
            
            <a
              href="#work"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors font-medium"
            >
              View Our Work <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
