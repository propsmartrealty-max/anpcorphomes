import { useEffect, useState } from 'react';
import { CompareBar, CompareModal } from './components/CompareModal';
import { ConciergeFooter } from './components/ConciergeFooter';
import { CorridorsSection } from './components/CorridorsSection';
import { EmiAndLegacySection } from './components/EmiAndLegacySection';
import { FlagshipSpotlight } from './components/FlagshipSpotlight';
import { Hero } from './components/Hero';
import { DisclaimerPage, PrivacyPolicyPage } from './components/LegalPages';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { PortfolioGrid } from './components/PortfolioGrid';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ArchitecturalMarquee, ScrollProgressBar, ScrollReveal } from './components/ScrollReveal';
import { CorridorName, ONGOING_PROJECTS, Project } from './data/projects';

type AppRoute = '/' | '/disclaimer' | '/privacy-policy';

function normalizePath(pathname: string): AppRoute {
  if (pathname === '/disclaimer' || pathname === '/disclaimer/') return '/disclaimer';
  if (pathname === '/privacy-policy' || pathname === '/privacy-policy/') return '/privacy-policy';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => normalizePath(window.location.pathname));
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [selectedCorridor, setSelectedCorridor] = useState<CorridorName | 'All'>('All');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (nextRoute: AppRoute, sectionId?: string) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollTo = (id: string) => {
    if (route !== '/') {
      navigateTo('/', id);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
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
      <Navbar
        onOpenConcierge={() => scrollTo('concierge')}
        onNavigateHome={(section) => navigateTo('/', section)}
      />

      {route === '/disclaimer' && (
        <DisclaimerPage
          onBackHome={() => navigateTo('/')}
          onNavigate={(path) => navigateTo(path)}
        />
      )}

      {route === '/privacy-policy' && (
        <PrivacyPolicyPage
          onBackHome={() => navigateTo('/')}
          onNavigate={(path) => navigateTo(path)}
        />
      )}

      {route === '/' && (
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
      )}

      <ConciergeFooter onNavigate={(path) => navigateTo(path)} />

      {route === '/' && (
        <>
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
        </>
      )}
    </div>
  );
}

export default App;
