import { useState } from 'react';
import { CompareBar, CompareModal } from './components/CompareModal';
import { ConciergeFooter } from './components/ConciergeFooter';
import { CorridorsSection } from './components/CorridorsSection';
import { EmiAndLegacySection } from './components/EmiAndLegacySection';
import { FlagshipSpotlight } from './components/FlagshipSpotlight';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { PortfolioGrid } from './components/PortfolioGrid';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ArchitecturalMarquee, ScrollProgressBar, ScrollReveal } from './components/ScrollReveal';
import { CorridorName, ONGOING_PROJECTS, Project } from './data/projects';

export function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [selectedCorridor, setSelectedCorridor] = useState<CorridorName | 'All'>('All');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCorridor = (corridor: CorridorName) => {
    setSelectedCorridor(corridor);
    scrollTo('portfolio');
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const compareProjects = ONGOING_PROJECTS.filter((p) => compareIds.includes(p.id));

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollProgressBar />
      <Navbar onOpenConcierge={() => scrollTo('concierge')} />

      <main>
        <Hero
          onExplorePortfolio={() => scrollTo('portfolio')}
          onSelectFlagship={() => setActiveProject(ONGOING_PROJECTS[0])}
        />

        <ArchitecturalMarquee />

        <ScrollReveal>
          <FlagshipSpotlight onSelectProject={setActiveProject} />
        </ScrollReveal>

        <ScrollReveal>
          <PortfolioGrid
            onSelectProject={setActiveProject}
            selectedCorridor={selectedCorridor}
            onChangeCorridor={setSelectedCorridor}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />
        </ScrollReveal>

        <ScrollReveal>
          <CorridorsSection onSelectCorridor={handleSelectCorridor} />
        </ScrollReveal>

        <ScrollReveal>
          <EmiAndLegacySection />
        </ScrollReveal>

        <ScrollReveal>
          <PhilosophySection />
        </ScrollReveal>
      </main>

      <ConciergeFooter />

      <CompareBar
        projects={compareProjects}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onClear={() => setCompareIds([])}
        onOpenCompare={() => setCompareOpen(true)}
      />

      <CompareModal
        projects={compareProjects}
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        onSelectProject={setActiveProject}
      />

      <ProjectDossierModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}

export default App;
