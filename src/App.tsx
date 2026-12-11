import { useEffect, useState } from 'react';
import { CompareBar, CompareModal } from './components/CompareModal';
import { ConciergeFooter } from './components/ConciergeFooter';
import { ConsentBanner } from './components/ConsentBanner';
import { CorridorsSection } from './components/CorridorsSection';
import { EmiAndLegacySection } from './components/EmiAndLegacySection';
import { FAQSection } from './components/FAQSection';
import { FlagshipSpotlight } from './components/FlagshipSpotlight';
import { Hero } from './components/Hero';
import { DisclaimerPage, PrivacyPolicyPage } from './components/LegalPages';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { PortfolioGrid } from './components/PortfolioGrid';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ArchitecturalMarquee, ScrollProgressBar, ScrollReveal, SectionDivider } from './components/ScrollReveal';
import { CorridorName, ONGOING_PROJECTS, Project } from './data/projects';

type AppRoute = '/' | '/disclaimer' | '/privacy-policy';

const DEFAULT_TITLE =
  'ANP Corp Pune | Residential & Commercial Projects — Wakad, Baner, Balewadi, Punawale';
const DEFAULT_DESCRIPTION =
  'Explore ANP Corp’s ongoing residential and commercial projects across Pune West: ANP New Launch Wakad, ANP Privado Baner, ANP Universe & Atlantis Balewadi, ANP Autograph Punawale, ANP Memento, Ultimus, Retreat, Bizsquare, Landmark, THINQ & Commerce Centre.';

const SECTION_PATHS: Record<string, string> = {
  '/ongoing-projects': 'portfolio',
  '/pune-west-corridors': 'corridors',
  '/anp-corp-legacy': 'philosophy',
  '/private-concierge': 'concierge',
};

function findSectionByPath(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return SECTION_PATHS[clean] || null;
}

function findProjectByPath(pathname: string): Project | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return ONGOING_PROJECTS.find((p) => p.slug.replace(/\/+$/, '') === clean) || null;
}

function normalizePath(pathname: string): AppRoute {
  if (pathname === '/disclaimer' || pathname === '/disclaimer/') return '/disclaimer';
  if (pathname === '/privacy-policy' || pathname === '/privacy-policy/') return '/privacy-policy';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => normalizePath(window.location.pathname));
  const [activeProject, setActiveProject] = useState<Project | null>(() =>
    findProjectByPath(window.location.pathname)
  );
  const [selectedCorridor, setSelectedCorridor] = useState<CorridorName | 'All'>('All');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  // Sync dynamic <title>, <meta name="description">, <link rel="canonical"> & og:url for Google SEO compliance
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    let targetUrl = 'https://anpcorphomes.in/';

    if (route === '/disclaimer') {
      document.title = 'Disclaimer & MahaRERA Notice | ANP Corp Homes Pune';
      metaDesc?.setAttribute(
        'content',
        'Official MahaRERA verification notice, artistic impression disclaimer, and legal terms for ANP Corp Homes Pune.'
      );
      targetUrl = 'https://anpcorphomes.in/disclaimer';
    } else if (route === '/privacy-policy') {
      document.title = 'Privacy Policy | ANP Corp Homes Pune';
      metaDesc?.setAttribute(
        'content',
        'Privacy Policy, inquiry data protection, and Google advertising cookie disclosures for ANP Corp Homes Pune.'
      );
      targetUrl = 'https://anpcorphomes.in/privacy-policy';
    } else if (activeProject) {
      document.title = activeProject.seoTitle;
      metaDesc?.setAttribute('content', activeProject.seoDescription);
      targetUrl = `https://anpcorphomes.in${activeProject.slug}`;
    } else {
      document.title = DEFAULT_TITLE;
      metaDesc?.setAttribute('content', DEFAULT_DESCRIPTION);
    }

    canonical?.setAttribute('href', targetUrl);
    ogUrl?.setAttribute('content', targetUrl);

    // Dynamic Google Product / Offer JSON-LD for active project route
    const existing = document.getElementById('dynamic-product-jsonld');
    if (activeProject) {
      const ld = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            name: `${activeProject.name} — ${activeProject.corridor}, Pune`,
            description: activeProject.seoDescription,
            image: `https://anpcorphomes.in${activeProject.heroImage}`,
            brand: { '@type': 'Brand', name: 'ANP Corp' },
            sku: activeProject.id,
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'INR',
              lowPrice: activeProject.lowPriceInr,
              highPrice: activeProject.highPriceInr,
              offerCount: activeProject.units.length,
              availability:
                activeProject.id === 'anp-new-launch-wakad'
                  ? 'https://schema.org/PreOrder'
                  : 'https://schema.org/InStock',
              url: `https://anpcorphomes.in${activeProject.slug}`,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://anpcorphomes.in/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Ongoing Projects',
                item: 'https://anpcorphomes.in/ongoing-projects/',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: activeProject.name,
                item: `https://anpcorphomes.in${activeProject.slug}`,
              },
            ],
          },
        ],
      };
      const script = existing || document.createElement('script');
      script.id = 'dynamic-product-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(ld);
      if (!existing) document.head.appendChild(script);
    } else if (existing) {
      existing.remove();
    }
  }, [route, activeProject]);

  useEffect(() => {
    const initialSection = findSectionByPath(window.location.pathname);
    if (initialSection) {
      setTimeout(() => {
        document.getElementById(initialSection)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
    const onPopState = () => {
      const p = window.location.pathname;
      const proj = findProjectByPath(p);
      if (proj) {
        setRoute('/');
        setActiveProject(proj);
      } else {
        setActiveProject(null);
        setRoute(normalizePath(p));
        const sec = findSectionByPath(p);
        if (sec) {
          setTimeout(() => {
            document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openProjectDossier = (project: Project) => {
    setRoute('/');
    setActiveProject(project);
    if (window.location.pathname !== project.slug) {
      window.history.pushState({}, '', project.slug);
    }
  };

  const closeProjectDossier = () => {
    setActiveProject(null);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
  };

  const navigateTo = (nextRoute: AppRoute, sectionId?: string, cleanPath?: string) => {
    setActiveProject(null);
    const targetUrl = cleanPath || nextRoute;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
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

  const scrollTo = (id: string, cleanPath?: string) => {
    if (route !== '/') {
      navigateTo('/', id, cleanPath);
      return;
    }
    if (cleanPath && window.location.pathname !== cleanPath) {
      window.history.pushState({}, '', cleanPath);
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
        onOpenConcierge={() => scrollTo('concierge', '/private-concierge/')}
        onNavigateHome={(section, cleanPath) => navigateTo('/', section, cleanPath)}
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
            onExplorePortfolio={() => scrollTo('portfolio', '/ongoing-projects/')}
            onSelectFlagship={() => openProjectDossier(ONGOING_PROJECTS[0])}
          />

          <ArchitecturalMarquee />

          <ScrollReveal>
            <FlagshipSpotlight onSelectProject={openProjectDossier} />
          </ScrollReveal>

          <SectionDivider />

          <ScrollReveal>
            <PortfolioGrid
              onSelectProject={openProjectDossier}
              selectedCorridor={selectedCorridor}
              onChangeCorridor={setSelectedCorridor}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
            />
          </ScrollReveal>

          <SectionDivider />

          <ScrollReveal>
            <CorridorsSection onSelectCorridor={handleSelectCorridor} />
          </ScrollReveal>

          <SectionDivider />

          <ScrollReveal>
            <EmiAndLegacySection />
          </ScrollReveal>

          <SectionDivider />

          <ScrollReveal>
            <PhilosophySection />
          </ScrollReveal>

          <SectionDivider />

          <ScrollReveal>
            <FAQSection />
          </ScrollReveal>
        </main>
      )}

      <ConciergeFooter onNavigate={(path) => navigateTo(path)} />
      <ConsentBanner onOpenPrivacy={() => navigateTo('/privacy-policy')} />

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
            onSelectProject={openProjectDossier}
          />

          <ProjectDossierModal
            project={activeProject}
            onClose={closeProjectDossier}
          />
        </>
      )}
    </div>
  );
}

export default App;
