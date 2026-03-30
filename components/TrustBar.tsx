import { Star, ShieldCheck, Calendar, CheckCircle } from 'lucide-react';

export default function TrustBar() {
  return (
    <div className="w-full bg-[#111111] text-white py-3 px-4 flex justify-center items-center z-40 relative">
      <div className="max-w-7xl w-full flex flex-wrap justify-center md:justify-between items-center gap-4 text-xs md:text-sm font-medium tracking-wide">
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-[#C9A96E] fill-current" />
          <span>50+ Five-Star Reviews on Google</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#C9A96E]" />
          <span>Fully Insured & Accredited</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#C9A96E]" />
          <span>15 Years Serving Cardiff</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-[#C9A96E]" />
          <span>Free, No-Obligation Quotes</span>
        </div>
      </div>
    </div>
  );
}
