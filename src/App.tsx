import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollVideoSection } from './components/ScrollVideoSection';
import {
  CuratedSpaces3DSection,
  FaqSection,
  FeaturedProjectsSection,
  MaterialsTrustBar,
  PricingSection,
  ScrollProgressToggle,
  ServicesSection,
  Testimonials3DSection,
  WeBelieveInSection,
} from './components/EditorialSections';
import { EstimatorAndContactSection } from './components/EstimatorAndContactSection';
import { Footer } from './components/Footer';
import { Language, STYLE_ESTIMATOR_OPTIONS } from './data/wooderaData';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedStyleId, setSelectedStyleId] = useState<string>(
    STYLE_ESTIMATOR_OPTIONS[0].id
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#171411]" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onNavigate={handleNavigate}
      />
      <main>
        {/* Preserved Interactive Feed Section */}
        <ScrollVideoSection language={language} onNavigate={handleNavigate} />

        {/* Partners Marquee & 3D Curated Spaces */}
        <MaterialsTrustBar language={language} />
        <CuratedSpaces3DSection language={language} onNavigate={handleNavigate} />

        {/* Dark Olive Featured Projects & Stats */}
        <FeaturedProjectsSection language={language} onNavigate={handleNavigate} />

        {/* What We Believe In (Matching Figma UI/UX) */}
        <WeBelieveInSection language={language} />

        {/* Dark Olive Services */}
        <ServicesSection language={language} />

        {/* Pricing Packages */}
        <PricingSection language={language} onNavigate={handleNavigate} />

        {/* 3D Stacked Testimonial Deck */}
        <Testimonials3DSection language={language} />

        {/* FAQ */}
        <FaqSection language={language} onNavigate={handleNavigate} />

        {/* Live Estimator & Mokattam Showroom Contact */}
        <EstimatorAndContactSection
          language={language}
          selectedStyleId={selectedStyleId}
          onChangeStyleId={setSelectedStyleId}
        />
      </main>
      <Footer language={language} onNavigate={handleNavigate} />
      <ScrollProgressToggle language={language} onNavigate={handleNavigate} />
    </div>
  );
}
