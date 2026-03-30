'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 rounded-full px-6 py-3 flex items-center justify-between w-[90%] max-w-5xl ${
          scrolled
            ? 'bg-white/60 backdrop-blur-md border border-primary/10 shadow-lg text-primary'
            : 'bg-transparent text-white'
        }`}
      >
        <Link href="/" className="font-heading font-semibold text-xl tracking-tight">
          Cardiff Stone & Garden
        </Link>
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <Link href="#services" className="hover:text-accent transition-colors">Services</Link>
          <Link href="#work" className="hover:text-accent transition-colors">Our Work</Link>
          <Link href="#process" className="hover:text-accent transition-colors">Process</Link>
        </div>
        <a
          href="#quote"
          className={`hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:scale-105 active:scale-95 ${
            scrolled ? 'bg-primary text-white' : 'bg-white text-primary'
          }`}
        >
          Get a Free Quote
        </a>
      </nav>

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 p-4 flex gap-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <a
          href="tel:02920123456"
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-primary py-3 rounded-full font-medium"
        >
          <Phone className="w-4 h-4" />
          Call Us
        </a>
        <a
          href="#quote"
          className="flex-1 flex items-center justify-center bg-primary text-white py-3 rounded-full font-medium"
        >
          Free Quote
        </a>
      </div>
    </>
  );
}
