'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CheckCircle, MessageSquare } from 'lucide-react';

export default function Features() {
  const [activeCard, setActiveCard] = useState(0);
  const [feedIndex, setFeedIndex] = useState(0);
  const [dayIndex, setDayIndex] = useState(0);

  const projectTypes = ['Porcelain Paving', 'Block Paving Driveways', 'Natural Stone Patios'];
  const feedMessages = [
    'Enquiry: Custom Decking in Roath',
    'Quote sent: Pergola build in Canton',
    'Project complete: Fencing in Pontcanna',
  ];
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % projectTypes.length);
      setFeedIndex((prev) => (prev + 1) % feedMessages.length);
      setDayIndex((prev) => (prev + 1) % days.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="services" className="py-24 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#1B3A2D] mb-4">
            Precision Craftsmanship
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-body">
            Our core services, executed with uncompromising standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Project Type Shuffler */}
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col h-[400px]">
            <h3 className="text-2xl font-heading font-semibold text-[#1B3A2D] mb-2">Bespoke Paving</h3>
            <p className="text-sm text-gray-500 mb-8">Driveways and patios built to last.</p>
            
            <div className="relative flex-1 flex items-center justify-center">
              <AnimatePresence mode="popLayout">
                {projectTypes.map((type, i) => {
                  if (i !== activeCard) return null;
                  return (
                    <motion.div
                      key={type}
                      initial={{ y: 50, opacity: 0, scale: 0.9 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: -50, opacity: 0, scale: 0.9 }}
                      transition={{ type: 'spring', bounce: 0.5 }}
                      className="absolute w-full bg-[#1B3A2D] text-[#C9A96E] p-6 rounded-2xl shadow-lg flex items-center justify-between"
                    >
                      <span className="font-medium">{type}</span>
                      <CheckCircle className="w-5 h-5" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Card 2: Live Enquiry Feed */}
          <div className="bg-[#111111] text-white rounded-[2rem] p-8 shadow-sm h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-heading font-semibold text-[#C9A96E]">Custom Woodwork</h3>
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Live</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-8">Decking, pergolas, and fencing.</p>
            
            <div className="flex-1 flex items-center justify-center font-mono text-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={feedIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-start gap-3 text-green-400"
                >
                  <MessageSquare className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{feedMessages[feedIndex]}<span className="animate-pulse">_</span></span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Card 3: Booking Scheduler */}
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col h-[400px]">
            <h3 className="text-2xl font-heading font-semibold text-[#1B3A2D] mb-2">Full Transformations</h3>
            <p className="text-sm text-gray-500 mb-8">From design to final walkthrough.</p>
            
            <div className="flex-1 flex flex-col justify-center">
              <div className="grid grid-cols-7 gap-2 mb-6">
                {days.map((day, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                      i === dayIndex ? 'bg-[#1B3A2D] text-white scale-110' : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
              <button className="w-full py-3 rounded-xl bg-[#F7F5F0] text-[#1B3A2D] font-medium flex items-center justify-center gap-2 hover:bg-[#C9A96E] hover:text-[#111111] transition-colors">
                <Calendar className="w-4 h-4" />
                Request Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
