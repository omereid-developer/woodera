import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollVideoSection } from './components/ScrollVideoSection';
import { PhilosophyBand } from './components/PhilosophyBand';
import { GallerySection } from './components/GallerySection';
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

  const handleSelectStyleForEstimate = (styleId: string) => {
    setSelectedStyleId(styleId);
    handleNavigate('estimator');
  };

  return (
    <div className="min-h-screen bg-white text-[#171411]" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onNavigate={handleNavigate}
      />
      <main>
        <ScrollVideoSection language={language} onNavigate={handleNavigate} />
        <PhilosophyBand language={language} />
        <GallerySection
          language={language}
          onSelectStyleForEstimate={handleSelectStyleForEstimate}
        />
        <EstimatorAndContactSection
          language={language}
          selectedStyleId={selectedStyleId}
          onChangeStyleId={setSelectedStyleId}
        />
      </main>
      <Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
}
