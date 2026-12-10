import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Box,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  FileText,
  Globe,
  Grid,
  Layers,
  LayoutGrid,
  List,
  Menu,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  DESIGNER_PROFILE,
  getCategoryTabs,
  getDisciplines,
  getExperienceTimeline,
  getHeroMetrics,
  getPortfolioProjects,
  getSkillMatrix,
  getWebBuildsArchive,
  type DisciplineCategory,
  type ProjectCaseStudy,
} from './data/portfolioData';
import { TRANSLATIONS, type LanguageCode } from './data/translations';
import { ProjectCard } from './components/ProjectCard';
import { SwissSpecimenVisual } from './components/SwissSpecimenVisual';
import { OrbitalHeroBackdrop } from './components/OrbitalHeroBackdrop';
import type { SculptureMode } from './components/SpaceEngineeringStage';
import { prefetchImage, toGridThumbUrl } from './utils/imageUrl';

const SpaceEngineeringStage = lazy(() =>
  import('./components/SpaceEngineeringStage').then((m) => ({
    default: m.SpaceEngineeringStage,
  })),
);
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({
    default: m.CaseStudyModal,
  })),
);
const ProjectInquiryDrawer = lazy(() =>
  import('./components/ProjectInquiryDrawer').then((m) => ({
    default: m.ProjectInquiryDrawer,
  })),
);

const INITIAL_VISIBLE_BATCH = 12;
const BATCH_INCREMENT = 12;

const BATCH_CONTROLS_TEXT: Record<
  LanguageCode,
  { showing: (shown: number, total: number) => string; loadMore: string; showAll: (total: number) => string }
> = {
  en: {
    showing: (shown, total) => `Showing ${shown} of ${total} works`,
    loadMore: 'Load More (+12)',
    showAll: (total) => `Show All (${total})`,
  },
  ar: {
    showing: (shown, total) => `عرض ${shown} من أصل ${total} عمل`,
    loadMore: 'عرض المزيد (+12)',
    showAll: (total) => `عرض الكل (${total})`,
  },
  ru: {
    showing: (shown, total) => `Показано ${shown} из ${total}`,
    loadMore: 'Показать ещё (+12)',
    showAll: (total) => `Показать все (${total})`,
  },
};

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => {
    const saved = window.localStorage.getItem('youssef_lang');
    return saved === 'ar' || saved === 'ru' || saved === 'en' ? saved : 'en';
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = window.localStorage.getItem('youssef_theme');
    return saved !== 'light';
  });
  const [blueprintMode, setBlueprintMode] = useState<boolean>(false);
  const [sculptureMode, setSculptureMode] = useState<SculptureMode>('orbital');
  const [dockExpanded, setDockExpanded] = useState<boolean>(true);
  const [resetTrigger, setResetTrigger] = useState<number>(0);

  const [activeCategory, setActiveCategory] = useState<DisciplineCategory>('all');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_BATCH);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [artworkViewModes, setArtworkViewModes] = useState<Record<string, 'mockup' | 'flat'>>({});
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryDiscipline, setInquiryDiscipline] = useState<string | undefined>(undefined);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const loadMoreSentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('youssef_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('youssef_lang', lang);
  }, [lang]);

  const t = TRANSLATIONS[lang];
  const categoryTabs = useMemo(() => getCategoryTabs(lang), [lang]);
  const heroMetrics = useMemo(() => getHeroMetrics(lang), [lang]);
  const portfolioProjects = useMemo(() => getPortfolioProjects(lang), [lang]);
  const disciplines = useMemo(() => getDisciplines(lang), [lang]);
  const experienceTimeline = useMemo(() => getExperienceTimeline(lang), [lang]);
  const skillMatrix = useMemo(() => getSkillMatrix(lang), [lang]);
  const webBuilds = useMemo(() => getWebBuildsArchive(lang), [lang]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return portfolioProjects;
    const matched = portfolioProjects.filter((project) => project.category === activeCategory);
    if (activeCategory === 'editorial-print') {
      const featuredCatalogOrder = [
        'emite-industrial-racking-catalog',
        'stars-metal-forming-catalog',
        'wahib-print-profile-catalog',
        'babcock-brown-poultry-catalog',
        'alqatr-almalaki-food-catalog',
        'zeina-behaviors-magazine',
      ];
      const featuredSet = new Set(featuredCatalogOrder);
      const featured = featuredCatalogOrder
        .map((id) => matched.find((item) => item.id === id))
        .filter((item): item is (typeof matched)[number] => Boolean(item));
      return [...featured, ...matched.filter((project) => !featuredSet.has(project.id))];
    }
    if (activeCategory === 'packaging') {
      const featuredPackagingOrder = [
        'yjf-best-chocolate-carton',
        'yjf-best-crema-carton',
        'nanoplast-fridge-jug-packaging',
        'egybest-juice-label-series',
        'lactoiron-supplement-bottle-label',
        'baby-vit-pro-dropper-label',
        'baby-vit-pro-pharma-packaging',
      ];
      const featuredSet = new Set(featuredPackagingOrder);
      const featured = featuredPackagingOrder
        .map((id) => matched.find((item) => item.id === id))
        .filter((item): item is (typeof matched)[number] => Boolean(item));
      return [...featured, ...matched.filter((project) => !featuredSet.has(project.id))];
    }
    return matched;
  }, [activeCategory, portfolioProjects]);

  const displayedProjects = useMemo(() => {
    if (activeCategory !== 'all' || viewMode !== 'grid') return filteredProjects;
    return filteredProjects.slice(0, visibleCount);
  }, [activeCategory, viewMode, filteredProjects, visibleCount]);

  const hasMoreInBatch =
    activeCategory === 'all' && viewMode === 'grid' && visibleCount < filteredProjects.length;

  useEffect(() => {
    if (activeCategory === 'all') {
      setVisibleCount(INITIAL_VISIBLE_BATCH);
    }
  }, [activeCategory]);

  useEffect(() => {
    if (!hasMoreInBatch) return;
    const sentinel = loadMoreSentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredProjects.length));
        }
      },
      { rootMargin: '500px 0px' },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMoreInBatch, filteredProjects.length]);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const warmInitialThumbnails = () => {
      for (const project of portfolioProjects.slice(0, 18)) {
        const primaryUrl = project.mockupUrl || project.imageUrl;
        const thumb = toGridThumbUrl(primaryUrl);
        if (thumb) prefetchImage(thumb);
      }
    };
    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(warmInitialThumbnails, { timeout: 1500 });
      return () => win.cancelIdleCallback?.(idleId);
    }
    const timer = window.setTimeout(warmInitialThumbnails, 800);
    return () => window.clearTimeout(timer);
  }, [portfolioProjects]);

  const selectedProject = useMemo(
    () => portfolioProjects.find((p) => p.id === selectedProjectId) ?? null,
    [portfolioProjects, selectedProjectId],
  );

  const activePreviewProject = useMemo(() => {
    if (hoveredProjectId) {
      const found = filteredProjects.find((p) => p.id === hoveredProjectId);
      if (found) return found;
    }
    return filteredProjects[0] ?? portfolioProjects[0];
  }, [hoveredProjectId, filteredProjects, portfolioProjects]);

  const categoryCounts = useMemo(() => {
    const counts: Record<DisciplineCategory, number> = {
      all: portfolioProjects.length,
      'brand-identity': 0,
      'editorial-print': 0,
      packaging: 0,
      'digital-visuals': 0,
    };
    for (const item of portfolioProjects) {
      counts[item.category] += 1;
    }
    return counts;
  }, [portfolioProjects]);

  const getArtworkMode = (projectId: string): 'mockup' | 'flat' =>
    artworkViewModes[projectId] ?? 'mockup';

  const handleChangeArtworkMode = (projectId: string, mode: 'mockup' | 'flat') => {
    setArtworkViewModes((prev) => ({ ...prev, [projectId]: mode }));
  };

  const handleOpenInquiry = (disciplineId?: string) => {
    setInquiryDiscipline(disciplineId);
    setInquiryOpen(true);
    setMobileNavOpen(false);
  };

  const handleSelectProject = (project: ProjectCaseStudy) => {
    setSelectedProjectId(project.id);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
    } catch {
      // Clipboard fallback silently handled via confirmation indicator
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1800);
  };

  const designerDisplayName = DESIGNER_PROFILE.nameByLang[lang];
  const designerLocation = DESIGNER_PROFILE.locationByLang[lang];
  const designerLanguages = DESIGNER_PROFILE.languagesByLang[lang];

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#0F172A] dark:bg-[#07090E] dark:text-[#F1F5F9] transition-colors duration-200"
    >
      {/* Strict 3-Zone Single-Row Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F4F6FA]/92 dark:bg-[#07090E]/92 backdrop-blur-md border-b border-slate-200 dark:border-[#1E293B]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06B6D4]"
          >
            {designerDisplayName}
          </a>

          {/* Zone 2: 4 Single-line Text Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-[#94A3B8]"
            aria-label="Primary navigation"
          >
            <a
              href="#work"
              className="hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.work}
            </a>
            <a
              href="#disciplines"
              className="hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.disciplines}
            </a>
            <a
              href="#experience"
              className="hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.experience}
            </a>
            <a
              href="#contact"
              className="hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenInquiry()}
              className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] hover:bg-[#0369A1] dark:hover:bg-[#0891B2] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.startProject}
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] text-slate-900 dark:text-[#F1F5F9] cursor-pointer"
              aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] px-5 py-4 space-y-3">
            <nav className="flex flex-col divide-y divide-slate-200 dark:divide-[#1E293B]">
              <a
                href="#work"
                onClick={() => setMobileNavOpen(false)}
                className="py-3 text-sm font-medium text-slate-900 dark:text-[#F1F5F9]"
              >
                {t.nav.work}
              </a>
              <a
                href="#disciplines"
                onClick={() => setMobileNavOpen(false)}
                className="py-3 text-sm font-medium text-slate-900 dark:text-[#F1F5F9]"
              >
                {t.nav.disciplines}
              </a>
              <a
                href="#experience"
                onClick={() => setMobileNavOpen(false)}
                className="py-3 text-sm font-medium text-slate-900 dark:text-[#F1F5F9]"
              >
                {t.nav.experience}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileNavOpen(false)}
                className="py-3 text-sm font-medium text-slate-900 dark:text-[#F1F5F9]"
              >
                {t.nav.contact}
              </a>
            </nav>
            <button
              type="button"
              onClick={() => handleOpenInquiry()}
              className="w-full py-3 px-4 rounded-lg text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] transition-colors cursor-pointer"
            >
              {t.nav.startProject}
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Interactive 3D Space-Engineering Studio Hero */}
        <section className="relative border-b border-slate-200 dark:border-[#1E293B] bg-[#F4F6FA] dark:bg-[#07090E] overflow-hidden">
          <OrbitalHeroBackdrop blueprintMode={blueprintMode} />

          {/* Hero Split Content */}
          <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left 5 Columns: Architectural Typography & Studio Narrative */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 flex flex-col justify-between gap-7 py-2"
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#0284C7] dark:text-[#06B6D4]">
                    <Compass className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.hero.kicker}</span>
                  </div>

                  <h1 className="font-display text-[clamp(2.2rem,4vw,3.65rem)] font-bold tracking-[-0.03em] leading-[1.06] text-slate-900 dark:text-[#F1F5F9] text-balance">
                    {t.hero.headline}
                  </h1>

                  <p className="text-base leading-[1.68] text-slate-600 dark:text-[#94A3B8]">
                    {t.hero.lead}
                  </p>

                  {/* Personal Philosophy Block (clean hairline border, zero thick left edge) */}
                  <div className="p-4 rounded-xl bg-white/85 dark:bg-[#0D121B]/85 border border-slate-200 dark:border-[#1E293B] space-y-1.5">
                    <div className="font-mono text-[11px] font-medium text-[#0284C7] dark:text-[#06B6D4]">
                      {t.hero.philosophyTitle}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                      {t.hero.philosophyText}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#work"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] hover:bg-[#0369A1] dark:hover:bg-[#0891B2] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.hero.exploreWork}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={DESIGNER_PROFILE.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-xs font-medium border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#06B6D4]" />
                      <span>{t.hero.masterCv}</span>
                    </a>
                  </div>

                  {/* Quick Work Jump Index */}
                  <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B]">
                    <div className="font-mono text-[10px] text-slate-500 dark:text-[#94A3B8] mb-2">
                      {t.hero.quickInspect}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      {portfolioProjects.slice(0, 4).map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => handleSelectProject(project)}
                          className="group inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span className="font-mono text-[#0284C7] dark:text-[#06B6D4]">
                            {project.indexNumber}
                          </span>
                          <span className="group-hover:underline underline-offset-4">
                            {project.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right 7 Columns: Unobstructed 3D Sculpture Stage + Collapsible Bottom Studio Dock */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="relative flex-1 min-h-[430px] sm:min-h-[520px] lg:min-h-[560px] rounded-2xl border border-slate-200 dark:border-[#1E293B] bg-[#EEF2F8] dark:bg-[#07090E] overflow-hidden">
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center bg-[#EEF2F8] dark:bg-[#07090E]">
                        <span className="font-mono text-[11px] text-[#0284C7] dark:text-[#06B6D4]">
                          3D STAGE · YOUSSEF STUDIO
                        </span>
                      </div>
                    }
                  >
                    <SpaceEngineeringStage
                      isDark={isDark}
                      mode={sculptureMode}
                      blueprintGrid={blueprintMode}
                      resetTrigger={resetTrigger}
                      dragPrompt={t.controls.dragPrompt}
                    />
                  </Suspense>

                  {/* Collapsible Bottom Control Dock (Zero floating side panels, solid surface over WebGL) */}
                  <div className="absolute bottom-4 inset-x-4 flex flex-col items-center pointer-events-none z-20">
                    <button
                      type="button"
                      onClick={() => setDockExpanded((prev) => !prev)}
                      className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg border border-b-0 border-slate-200 dark:border-[#1E293B] bg-[#F8FAFC]/95 dark:bg-[#0D121B]/95 text-[11px] font-mono text-slate-700 dark:text-[#94A3B8] hover:text-[#0284C7] dark:hover:text-[#06B6D4] cursor-pointer transition-colors"
                    >
                      {dockExpanded ? (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          <span>{t.controls.hideDock}</span>
                        </>
                      ) : (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span>{t.controls.showDock}</span>
                        </>
                      )}
                    </button>

                    {dockExpanded && (
                      <div className="pointer-events-auto w-full max-w-[820px] rounded-xl border border-slate-200 dark:border-[#1E293B] bg-[#F8FAFC]/95 dark:bg-[#0D121B]/95 px-3 py-2 flex flex-wrap items-center justify-between gap-2 shadow-sm">
                        {/* 3D Mode Presets */}
                        <div
                          className="flex items-center gap-1"
                          role="group"
                          aria-label="3D sculpture modes"
                        >
                          {(
                            [
                              { id: 'orbital', label: t.controls.modeOrbital, icon: Sparkles },
                              { id: 'exploded', label: t.controls.modeExploded, icon: Layers },
                              { id: 'wireframe', label: t.controls.modeWireframe, icon: Box },
                            ] as const
                          ).map((preset) => {
                            const Icon = preset.icon;
                            const active = sculptureMode === preset.id;
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => setSculptureMode(preset.id)}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                  active
                                    ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                                    : 'text-slate-600 dark:text-[#94A3B8] hover:bg-slate-200/70 dark:hover:bg-[#131B29] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                                <span>{preset.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Utility Toggles: Reset · Grid · Theme · Language */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setResetTrigger((n) => n + 1)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#94A3B8] hover:border-[#0284C7] dark:hover:border-[#06B6D4] hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>{t.controls.resetView}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setBlueprintMode((prev) => !prev)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                              blueprintMode
                                ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] border-[#0284C7] dark:border-[#06B6D4]'
                                : 'bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#94A3B8] border-slate-200 dark:border-[#1E293B] hover:border-[#0284C7] dark:hover:border-[#06B6D4]'
                            }`}
                            aria-pressed={blueprintMode}
                          >
                            <Grid className="w-3 h-3" />
                            <span>
                              {blueprintMode ? t.controls.blueprintOn : t.controls.blueprintOff}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsDark((prev) => !prev)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4] transition-colors cursor-pointer whitespace-nowrap"
                            aria-pressed={!isDark}
                          >
                            {isDark ? (
                              <>
                                <Sun className="w-3 h-3 text-[#F59E0B]" />
                                <span>{t.controls.themeLight}</span>
                              </>
                            ) : (
                              <>
                                <Moon className="w-3 h-3 text-[#0284C7]" />
                                <span>{t.controls.themeDark}</span>
                              </>
                            )}
                          </button>

                          <div
                            className="inline-flex items-center rounded-lg border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#07090E] p-0.5"
                            role="group"
                            aria-label="Language switcher"
                          >
                            <span className="px-1.5 text-slate-400 dark:text-[#64748B]" aria-hidden="true">
                              <Globe className="w-3 h-3" />
                            </span>
                            {(['en', 'ar', 'ru'] as LanguageCode[]).map((code) => {
                              const active = lang === code;
                              return (
                                <button
                                  key={code}
                                  type="button"
                                  onClick={() => setLang(code)}
                                  className={`px-2 py-1 rounded-md font-mono text-[10px] font-medium uppercase transition-colors cursor-pointer whitespace-nowrap ${
                                    active
                                      ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                                  }`}
                                >
                                  {code.toUpperCase()}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Proof Strip */}
          <div className="relative z-10 border-t border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B]">
            <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1E293B]">
              {heroMetrics.map((metric, idx) => (
                <div
                  key={metric.value}
                  className={`py-5 ${
                    idx % 2 === 1 ? 'ps-5 lg:ps-6' : 'pe-5 lg:pe-6'
                  } ${idx > 0 ? 'lg:px-6' : ''}`}
                >
                  <div className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-[#94A3B8] mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Technical Divider Ribbon */}
        <div
          className="border-b border-slate-200 dark:border-[#1E293B] bg-[#F4F6FA] dark:bg-[#07090E] overflow-hidden py-3"
          dir="ltr"
          aria-hidden="true"
        >
          <div className="animate-marquee font-mono text-[11px] tracking-wider text-slate-500 dark:text-[#94A3B8] whitespace-nowrap">
            {Array.from({ length: 6 }).map((_, index) => (
              <span key={index} className="mx-6">
                {t.marquee}
              </span>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Exhibition Gallery & Interactive Index */}
        <section id="work" className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col gap-6 pb-8 border-b border-slate-200 dark:border-[#1E293B]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
                  {t.work.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9]">
                  {t.work.title}
                </h2>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="font-mono text-xs text-slate-600 dark:text-[#94A3B8] tabular-nums">
                  {String(filteredProjects.length).padStart(2, '0')} {t.work.projectsLabel}
                </span>
                <div
                  className="inline-flex rounded-lg border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] p-0.5"
                  role="group"
                  aria-label="Gallery display mode"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'grid'
                        ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                        : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>{t.work.galleryView}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'list'
                        ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                        : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>{t.work.indexView}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Discipline Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by design discipline"
            >
              {categoryTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] border-[#0284C7] dark:border-[#06B6D4]'
                        : 'bg-white dark:bg-[#0D121B] text-slate-600 dark:text-[#94A3B8] border-slate-200 dark:border-[#1E293B] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/60 hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive
                          ? 'text-white/85 dark:text-[#07090E]/80'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {String(categoryCounts[tab.id]).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Bento Grid OR Split Index Table with Live Plate Preview */}
          {viewMode === 'grid' ? (
            <>
              <div
                className={`pt-8 grid gap-6 ${
                  activeCategory === 'all'
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[270px] grid-flow-dense'
                    : 'grid-cols-1 md:grid-cols-2 auto-rows-[340px]'
                }`}
              >
                {displayedProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    lang={lang}
                    isFiltered={activeCategory !== 'all'}
                    priority={index < 6}
                    caseStudyLabel={t.work.caseStudyAction}
                    artworkMode={getArtworkMode(project.id)}
                    mockupLabel={t.work.mockupView}
                    flatLabel={t.work.flatView}
                    onChangeArtworkMode={(mode) => handleChangeArtworkMode(project.id, mode)}
                    onSelect={handleSelectProject}
                  />
                ))}
              </div>

              {hasMoreInBatch && (
                <div
                  ref={loadMoreSentinelRef}
                  className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-[#1E293B] mt-8"
                >
                  <span className="font-mono text-xs text-slate-600 dark:text-[#94A3B8] tabular-nums">
                    {BATCH_CONTROLS_TEXT[lang].showing(
                      displayedProjects.length,
                      filteredProjects.length,
                    )}
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) =>
                          Math.min(prev + BATCH_INCREMENT, filteredProjects.length),
                        )
                      }
                      className="px-4 py-2 rounded-lg text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] hover:bg-[#0369A1] dark:hover:bg-[#0891B2] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {BATCH_CONTROLS_TEXT[lang].loadMore}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredProjects.length)}
                      className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] text-slate-700 dark:text-[#94A3B8] hover:border-[#0284C7] dark:hover:border-[#06B6D4] hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {BATCH_CONTROLS_TEXT[lang].showAll(filteredProjects.length)}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 overflow-x-auto">
                <table className="w-full border-collapse text-start">
                  <thead>
                    <tr className="border-b border-slate-900 dark:border-[#F1F5F9] font-mono text-[11px] text-slate-600 dark:text-[#94A3B8]">
                      <th className="py-3 pe-4 font-medium">{t.work.tableHeaders.no}</th>
                      <th className="py-3 px-4 font-medium">{t.work.tableHeaders.project}</th>
                      <th className="py-3 px-4 font-medium">{t.work.tableHeaders.tools}</th>
                      <th className="py-3 px-4 font-medium">{t.work.tableHeaders.discipline}</th>
                      <th className="py-3 px-4 font-medium">{t.work.tableHeaders.year}</th>
                      <th className="py-3 ps-4 font-medium text-end">
                        {t.work.tableHeaders.inspect}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B] text-sm">
                    {filteredProjects.map((project) => {
                      const isPreviewed = activePreviewProject.id === project.id;
                      return (
                        <tr
                          key={project.id}
                          onMouseEnter={() => {
                            setHoveredProjectId(project.id);
                            const mode = getArtworkMode(project.id);
                            const url =
                              project.mockupUrl && mode === 'mockup'
                                ? project.mockupUrl
                                : project.imageUrl;
                            prefetchImage(url);
                          }}
                          onFocus={() => setHoveredProjectId(project.id)}
                          onClick={() => handleSelectProject(project)}
                          className={`group transition-colors cursor-pointer ${
                            isPreviewed
                              ? 'bg-white dark:bg-[#0D121B]'
                              : 'hover:bg-white dark:hover:bg-[#0D121B]'
                          }`}
                        >
                          <td className="py-4 pe-4 font-mono text-xs text-[#0284C7] dark:text-[#06B6D4] tabular-nums">
                            {project.indexNumber}
                          </td>
                          <td className="py-4 px-4 font-display font-semibold text-slate-900 dark:text-[#F1F5F9]">
                            {project.title}
                          </td>
                          <td
                            className="py-4 px-4 text-slate-600 dark:text-[#94A3B8] font-mono text-xs"
                            dir="ltr"
                          >
                            {project.tools}
                          </td>
                          <td className="py-4 px-4 text-slate-600 dark:text-[#94A3B8]">
                            {project.categoryLabel}
                          </td>
                          <td className="py-4 px-4 font-mono text-xs text-slate-600 dark:text-[#94A3B8] tabular-nums">
                            {project.year}
                          </td>
                          <td className="py-4 ps-4 text-end">
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                handleSelectProject(project);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-900 dark:text-[#F1F5F9] group-hover:text-[#0284C7] dark:group-hover:text-[#06B6D4] whitespace-nowrap cursor-pointer"
                            >
                              <span>{t.work.openAction}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Sticky Live Plate Preview */}
              {(() => {
                const previewHasMockup = Boolean(activePreviewProject.mockupUrl);
                const previewShowingMockup =
                  previewHasMockup && getArtworkMode(activePreviewProject.id) === 'mockup';
                const previewSrc = toGridThumbUrl(
                  previewShowingMockup
                    ? activePreviewProject.mockupUrl
                    : activePreviewProject.imageUrl
                );
                const previewAlt =
                  previewShowingMockup && activePreviewProject.mockupAlt
                    ? activePreviewProject.mockupAlt
                    : activePreviewProject.imageAlt;

                return (
                  <div className="hidden lg:block lg:col-span-4 sticky top-24 rounded-2xl overflow-hidden bg-white dark:bg-[#0D121B] border border-slate-200 dark:border-[#1E293B]">
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#0B1019] flex items-center justify-center">
                      {activePreviewProject.isTypographicSpecimen ? (
                        <SwissSpecimenVisual compact lang={lang} />
                      ) : previewSrc ? (
                        <img
                          src={previewSrc}
                          alt={previewAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={
                            activePreviewProject.containArtwork
                              ? 'w-full h-full object-contain p-2'
                              : 'w-full h-full object-cover'
                          }
                        />
                      ) : null}
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                        <span className="text-[#0284C7] dark:text-[#06B6D4]" dir="ltr">
                          PLATE {activePreviewProject.indexNumber}
                        </span>
                        {previewHasMockup ? (
                          <div
                            role="group"
                            aria-label={`${t.work.mockupView} / ${t.work.flatView}`}
                            className="inline-flex items-center rounded-lg border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#07090E] p-0.5 font-sans"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                handleChangeArtworkMode(activePreviewProject.id, 'mockup')
                              }
                              aria-pressed={previewShowingMockup}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                previewShowingMockup
                                  ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                              }`}
                            >
                              {t.work.mockupView}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleChangeArtworkMode(activePreviewProject.id, 'flat')
                              }
                              aria-pressed={!previewShowingMockup}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                !previewShowingMockup
                                  ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                              }`}
                            >
                              {t.work.flatView}
                            </button>
                          </div>
                        ) : (
                          <span>{activePreviewProject.year}</span>
                        )}
                      </div>
                  <div className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    {activePreviewProject.title}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {activePreviewProject.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectProject(activePreviewProject)}
                    className="w-full mt-2 py-2.5 px-3 rounded-lg text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] hover:bg-[#0369A1] dark:hover:bg-[#0891B2] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {t.work.openFullAction}
                  </button>
                </div>
              </div>
                );
              })()}
            </div>
          )}
        </section>

        {/* 4-Column Graphic Design Disciplines */}
        <section
          id="disciplines"
          className="border-t border-b border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] py-14 sm:py-20"
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#1E293B]">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
                  {t.disciplines.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9]">
                  {t.disciplines.title}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-md">
                {t.disciplines.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden border border-slate-200 dark:border-[#1E293B] divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-[#1E293B]">
              {disciplines.map((discipline) => (
                <div
                  key={discipline.number}
                  className="p-6 flex flex-col justify-between gap-6 bg-[#F4F6FA] dark:bg-[#07090E]"
                >
                  <div className="space-y-3">
                    <div className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4] font-medium">
                      {discipline.number}
                    </div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-[#F1F5F9]">
                      {discipline.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                      {discipline.description}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-slate-200 dark:border-[#1E293B] space-y-2 text-xs text-slate-900 dark:text-[#F1F5F9]">
                    {discipline.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center justify-between">
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Designer Experience, Calibrated Skill Matrix & Live Web Builds */}
        <section
          id="experience"
          className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
                {t.experience.kicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] text-balance">
                {t.experience.title}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {t.experience.bio}
              </p>

              <div className="pt-2 space-y-2 text-xs font-mono text-slate-600 dark:text-[#94A3B8]">
                <div>
                  {t.experience.languagesLabel}: {designerLanguages}
                </div>
                <div>
                  {t.experience.locationLabel}: {designerLocation}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={DESIGNER_PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium bg-white dark:bg-[#0D121B] border border-slate-200 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#06B6D4]" />
                  <span>{t.experience.viewCv}</span>
                </a>
                <a
                  href={DESIGNER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium bg-white dark:bg-[#0D121B] border border-slate-200 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4] transition-colors"
                >
                  <span>
                    {t.experience.githubLabel}: {DESIGNER_PROFILE.githubHandle}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 dark:divide-[#1E293B] border-t border-b border-slate-200 dark:border-[#1E293B]">
              {experienceTimeline.map((item) => (
                <div
                  key={`${item.organization}-${item.period}`}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-4 space-y-1">
                    <div className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
                      {item.period}
                    </div>
                    <div className="font-display font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {item.organization}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
                      {item.location}
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-2.5">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {item.role}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
                      {item.highlights.map((point) => (
                        <li key={point} className="leading-relaxed">
                          — {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calibrated Software Matrix + Selected GitHub Web Projects */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-slate-200 dark:border-[#1E293B]">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between">
                <div className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
                  {t.experience.toolkitHeader}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]" dir="ltr">
                  {t.experience.toolkitSub}
                </div>
              </div>

              <div className="space-y-4">
                {skillMatrix.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">
                        {skill.name}
                      </span>
                      <span
                        className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4] tabular-nums"
                        dir="ltr"
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-[#131B29] border border-slate-300/60 dark:border-[#1E293B] overflow-hidden"
                      dir="ltr"
                    >
                      <div
                        className="h-full bg-[#0284C7] dark:bg-[#06B6D4]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]" dir="ltr">
                      {skill.tools}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
                  {t.experience.webBuildsHeader}
                </div>
                <a
                  href={DESIGNER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8] hover:text-[#0284C7] dark:hover:text-[#06B6D4] transition-colors"
                  dir="ltr"
                >
                  <span>@{DESIGNER_PROFILE.githubHandle}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] divide-y divide-slate-200 dark:divide-[#1E293B]">
                {webBuilds.map((build) => (
                  <a
                    key={build.title}
                    href={build.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 p-5 hover:bg-slate-50 dark:hover:bg-[#131B29] transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9] group-hover:text-[#0284C7] dark:group-hover:text-[#06B6D4] transition-colors truncate">
                        {build.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-[#94A3B8]">
                        <span>{build.type}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px]" dir="ltr">
                          {build.stack}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8] tabular-nums">
                        {build.year}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 dark:text-[#94A3B8] group-hover:text-[#0284C7] dark:group-hover:text-[#06B6D4] transition-colors" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Contact & Portfolio Footer */}
      <footer
        id="contact"
        className="border-t border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-slate-200 dark:border-[#1E293B]">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
                {t.footer.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] text-balance">
                {t.footer.headline}
              </h2>
              <p className="font-mono text-xs text-slate-600 dark:text-[#94A3B8]" dir="ltr">
                {t.footer.directPhone}: {DESIGNER_PROFILE.phone} · {DESIGNER_PROFILE.secondaryPhones}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-xs font-mono border border-slate-200 dark:border-[#1E293B] bg-[#F4F6FA] dark:bg-[#07090E] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/60 transition-colors cursor-pointer whitespace-nowrap"
                dir="ltr"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#06B6D4]" />
                    <span className="text-[#0284C7] dark:text-[#06B6D4]">
                      {t.footer.copiedPrefix} {DESIGNER_PROFILE.email}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{DESIGNER_PROFILE.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleOpenInquiry()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] hover:bg-[#0369A1] dark:hover:bg-[#0891B2] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.nav.startProject}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-600 dark:text-[#94A3B8]">
            <div className="font-mono">{t.footer.copyright}</div>
            <div className="flex items-center gap-6">
              <a
                href="#work"
                className="hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap"
              >
                {t.nav.work}
              </a>
              <a
                href="#disciplines"
                className="hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap"
              >
                {t.nav.disciplines}
              </a>
              <a
                href="#experience"
                className="hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap"
              >
                {t.nav.experience}
              </a>
              <a
                href={DESIGNER_PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0284C7] dark:hover:text-[#06B6D4] transition-colors whitespace-nowrap"
              >
                {t.hero.masterCv}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Full Case Study Viewer Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <CaseStudyModal
            project={selectedProject}
            projects={filteredProjects}
            lang={lang}
            t={t.modal}
            artworkMode={getArtworkMode(selectedProject.id)}
            mockupLabel={t.work.mockupView}
            flatLabel={t.work.flatView}
            onChangeArtworkMode={(mode) => handleChangeArtworkMode(selectedProject.id, mode)}
            onClose={() => setSelectedProjectId(null)}
            onSelectProject={handleSelectProject}
            onStartInquiry={handleOpenInquiry}
          />
        </Suspense>
      )}

      {/* Interactive Commission Inquiry Drawer */}
      {inquiryOpen && (
        <Suspense fallback={null}>
          <ProjectInquiryDrawer
            isOpen={inquiryOpen}
            initialDiscipline={inquiryDiscipline}
            lang={lang}
            t={t.drawer}
            onClose={() => setInquiryOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
