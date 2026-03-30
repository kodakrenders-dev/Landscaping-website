'use client';

import { Check } from 'lucide-react';

export default function Pricing() {
  const tiers = [
    {
      name: 'Maintenance',
      price: 'From £500',
      desc: 'Keep your garden looking pristine year-round.',
      features: ['Lawn Care & Mowing', 'Hedge Trimming', 'Weed Control', 'Seasonal Pruning'],
      popular: false,
    },
    {
      name: 'Renovation',
      price: 'From £2,500',
      desc: 'Upgrade specific areas of your outdoor space.',
      features: ['Bespoke Paving', 'Custom Decking', 'Fencing & Gates', 'Planting Schemes'],
      popular: true,
    },
    {
      name: 'Full Transformation',
      price: 'From £10,000',
      desc: 'A complete redesign and build of your garden.',
      features: ['3D Design & Planning', 'Full Hardscaping', 'Lighting & Irrigation', 'Project Management'],
      popular: false,
    },
  ];

  return (
    <section className="py-32 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#1B3A2D] mb-4">
            Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 font-body max-w-2xl mx-auto">
            No hidden fees. Just honest, upfront costs for premium craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative rounded-[3rem] p-10 ${
                tier.popular
                  ? 'bg-[#1B3A2D] text-white shadow-2xl scale-105 z-10'
                  : 'bg-white text-[#111111] shadow-lg border border-gray-100'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C9A96E] text-[#111111] px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                  Most Popular
                </div>
              )}
              
              <h3 className={`text-2xl font-heading font-semibold mb-2 ${tier.popular ? 'text-[#C9A96E]' : 'text-[#1B3A2D]'}`}>
                {tier.name}
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{tier.price}</span>
              </div>
              <p className={`text-sm mb-8 ${tier.popular ? 'text-gray-300' : 'text-gray-500'}`}>
                {tier.desc}
              </p>
              
              <ul className="space-y-4 mb-10">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <Check className={`w-5 h-5 ${tier.popular ? 'text-[#C9A96E]' : 'text-[#1B3A2D]'}`} />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a
                href="#quote"
                className={`block w-full text-center py-4 rounded-full font-semibold transition-colors ${
                  tier.popular
                    ? 'bg-[#C9A96E] text-[#111111] hover:bg-white'
                    : 'bg-[#F7F5F0] text-[#1B3A2D] hover:bg-[#1B3A2D] hover:text-white'
                }`}
              >
                Get a Free Quote
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
