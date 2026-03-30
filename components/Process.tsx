'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Pen, Hammer, CheckCircle } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Process() {
  const container = useRef(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        
        // Scale down previous cards as this one scrolls in
        if (i > 0) {
          gsap.to(cardsRef.current[i - 1], {
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'top 20%',
              scrub: true,
            },
            scale: 0.9,
            filter: 'blur(10px)',
            opacity: 0.5,
          });
        }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      title: 'Free Site Visit & Quote',
      desc: 'We come to you. No call centres, no pushy sales. Just honest advice and a written quote within 48 hours.',
      icon: <MapPin className="w-8 h-8 text-[#C9A96E]" />,
      bg: 'bg-white',
      text: 'text-[#111111]',
    },
    {
      title: 'Design & Planning',
      desc: 'Bespoke Paving & Driveways tailored to your property. We handle the measurements, materials, and layout.',
      icon: <Pen className="w-8 h-8 text-[#C9A96E]" />,
      bg: 'bg-[#F7F5F0]',
      text: 'text-[#111111]',
    },
    {
      title: 'Clean, Professional Build',
      desc: 'Custom Decking & Woodwork executed with precision. We keep the site tidy and communicate daily.',
      icon: <Hammer className="w-8 h-8 text-[#C9A96E]" />,
      bg: 'bg-[#1B3A2D]',
      text: 'text-white',
    },
    {
      title: 'Final Walkthrough & Aftercare',
      desc: 'We don\'t disappear after the last slab is laid. Full Garden Transformations guaranteed to last.',
      icon: <CheckCircle className="w-8 h-8 text-[#C9A96E]" />,
      bg: 'bg-[#111111]',
      text: 'text-white',
    },
  ];

  return (
    <section id="process" ref={container} className="py-32 bg-[#F7F5F0] relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#1B3A2D] mb-4">
            How We Work
          </h2>
          <p className="text-lg text-gray-600 font-body">
            A transparent, stress-free process from first call to final sweep.
          </p>
        </div>

        <div className="relative flex flex-col gap-24">
          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className={`sticky top-32 ${step.bg} ${step.text} rounded-[3rem] p-10 md:p-16 shadow-xl border border-black/5 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12 transition-all duration-500`}
              style={{ zIndex: i }}
            >
              <div className="w-20 h-20 rounded-full bg-black/5 flex items-center justify-center shrink-0">
                {step.icon}
              </div>
              <div>
                <span className="text-sm font-bold tracking-widest uppercase text-[#C9A96E] mb-2 block">
                  Phase 0{i + 1}
                </span>
                <h3 className="text-3xl font-heading font-semibold mb-4">{step.title}</h3>
                <p className="text-lg opacity-80 font-body leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
