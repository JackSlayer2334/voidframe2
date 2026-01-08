import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import AboutSystem from '@/components/AboutSystem';
import Features from '@/components/Features';

export default function Home() {
  return (
    <div className="page-wrapper">
      <Navigation />
      {/* Main Content Area */}
      <main className="page-content">
        <HeroSection />
        <Features />
        <AboutSystem />
      </main>
      <Footer />
    </div>
  );
}
