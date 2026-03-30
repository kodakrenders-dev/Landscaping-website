'use client';

import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-32 pb-12 rounded-t-[4rem] mt-[-4rem] relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-heading font-semibold mb-6">Cardiff Stone & Garden</h2>
            <p className="text-gray-400 font-body max-w-sm mb-8 leading-relaxed">
              Premium landscaping, paving, and garden transformations across Cardiff. Built to last, designed to inspire.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="tel:02920123456"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#C9A96E] text-[#111111] font-semibold transition-transform hover:scale-105 active:scale-95"
              >
                <Phone className="w-4 h-4 mr-2" />
                029 2012 3456
              </a>
              <a
                href="mailto:hello@cardiffstone.co.uk"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/10 text-white font-semibold transition-colors hover:bg-white/20"
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Us
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-mono text-[#C9A96E] uppercase tracking-widest mb-6">Services</h3>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="#services" className="hover:text-white transition-colors">Bespoke Paving</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Custom Decking</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Garden Transformations</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Fencing & Gates</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Driveways</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-mono text-[#C9A96E] uppercase tracking-widest mb-6">Areas Covered</h3>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="#service-roath" className="hover:text-white transition-colors">Landscaping in Roath</a></li>
              <li><a href="#service-canton" className="hover:text-white transition-colors">Paving in Canton</a></li>
              <li><a href="#service-pontcanna" className="hover:text-white transition-colors">Decking in Pontcanna</a></li>
              <li><a href="#service-cyncoed" className="hover:text-white transition-colors">Gardens in Cyncoed</a></li>
              <li><a href="#service-llandaff" className="hover:text-white transition-colors">Driveways in Llandaff</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-6">
            <p>&copy; {new Date().getFullYear()} Cardiff Stone & Garden.</p>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>System Operational</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Cardiff, CF10
            </span>
            <span>Fully Insured & Accredited</span>
            <span>Company Reg: 12345678</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
