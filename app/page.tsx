import Navbar from '@/components/Navbar';
import TrustBar from '@/components/TrustBar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import BeforeAfter from '@/components/BeforeAfter';
import Philosophy from '@/components/Philosophy';
import Process from '@/components/Process';
import LocalTrust from '@/components/LocalTrust';
import SocialProof from '@/components/SocialProof';
import Pricing from '@/components/Pricing';
import Team from '@/components/Team';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F5F0]">
      <Navbar />
      <TrustBar />
      <Hero />
      <Features />
      <BeforeAfter />
      <Philosophy />
      <Process />
      <LocalTrust />
      <SocialProof />
      <Pricing />
      <Team />
      <Footer />
    </main>
  );
}
