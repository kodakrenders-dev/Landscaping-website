'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    let clientX;
    
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = (event as React.MouseEvent).clientX;
    }

    const x = clientX - containerRect.left;
    const percentage = Math.max(0, Math.min(100, (x / containerRect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section id="work" className="py-24 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#C9A96E] mb-4">
            Our Work Speaks for Itself
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-body">
            Real projects. Real transformations. Drag to see the difference.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative w-full aspect-video max-h-[70vh] rounded-[2rem] overflow-hidden cursor-ew-resize select-none"
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* After Image (Base) */}
          <Image
            src="https://picsum.photos/seed/garden/1920/1080"
            alt="After transformation"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* Before Image (Clipped) */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <Image
              src="https://picsum.photos/seed/garden-before/1920/1080"
              alt="Before transformation"
              fill
              className="object-cover grayscale brightness-75"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="flex gap-1">
                <div className="w-0.5 h-3 bg-gray-400 rounded-full" />
                <div className="w-0.5 h-3 bg-gray-400 rounded-full" />
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
            Before
          </div>
          <div className="absolute top-6 right-6 bg-[#C9A96E]/90 backdrop-blur-sm text-[#111111] px-4 py-2 rounded-full text-sm font-medium">
            After
          </div>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap">
            Real project — Roath, Cardiff
          </div>
        </div>
      </div>
    </section>
  );
}
