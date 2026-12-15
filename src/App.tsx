import {useEffect, useState} from 'react';
import {AppraisalFormSection} from './components/AppraisalFormSection';
import {CatalogSection} from './components/CatalogSection';
import {CategoryModal, LegalModal} from './components/DetailModals';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ShowroomAndFooter} from './components/ShowroomAndFooter';
import {ValueAndStepsSection} from './components/ValueAndStepsSection';
import {VideoCraftSection} from './components/VideoCraftSection';
import {CategoryItem, LegalModalKey} from './data/leporeData';

const TRACKED_SECTIONS = [
  'inicio',
  'que-compramos',
  'categorias',
  'cotizador',
  'donde-estamos',
  'contacto',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryItem | null>(null);
  const [preselectedCategory, setPreselectedCategory] = useState<string | null>(
    null
  );
  const [legalModalKey, setLegalModalKey] = useState<LegalModalKey | null>(
    null
  );

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handlePrefillAppraisal = (categoryTitle: string) => {
    setPreselectedCategory(categoryTitle);
    setSelectedCategory(null);
    setTimeout(() => {
      scrollToSection('cotizador');
    }, 80);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
      }
    );

    for (const id of TRACKED_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="w-full pt-[72px] sm:pt-[116px] lg:pt-[132px] bg-surface min-h-screen">
        <HeroSection
          onRequestHomeAppraisal={() => scrollToSection('cotizador')}
          onSelectCategory={setSelectedCategory}
        />

        <ValueAndStepsSection
          onGoToAppraisal={() => scrollToSection('cotizador')}
        />

        <VideoCraftSection
          onGoToLocation={() => scrollToSection('donde-estamos')}
        />

        <CatalogSection onSelectCategory={setSelectedCategory} />

        <AppraisalFormSection
          preselectedCategory={preselectedCategory}
          onClearPreselectedCategory={() => setPreselectedCategory(null)}
        />

        <ShowroomAndFooter
          onSelectCategory={setSelectedCategory}
          onOpenLegalModal={setLegalModalKey}
        />
      </main>

      <CategoryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
        onPrefillAppraisal={handlePrefillAppraisal}
      />

      <LegalModal
        modalKey={legalModalKey}
        onClose={() => setLegalModalKey(null)}
      />
    </div>
  );
}
