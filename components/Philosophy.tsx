'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Philosophy() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-text', {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out',
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative py-32 bg-[#1B3A2D] text-white overflow-hidden">
      {/* Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: 'url(https://picsum.photos/seed/texture/1920/1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
        <h2 className="phil-text text-3xl md:text-5xl lg:text-6xl font-drama italic text-[#C9A96E] mb-6 leading-tight">
          Most contractors ask: "How quickly can we finish?"
        </h2>
        <p className="phil-text text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight">
          We ask: "How long will this last?"
        </p>
      </div>
    </section>
  );
}
