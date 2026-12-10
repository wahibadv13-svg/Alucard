import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, FileText, Grid, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import type { LanguageCode, UITranslations } from '../data/translations';
import { prefetchImage, toGridThumbUrl } from '../utils/imageUrl';
import { SwissSpecimenVisual } from './SwissSpecimenVisual';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  projects: ProjectCaseStudy[];
  lang: LanguageCode;
  t: UITranslations['modal'];
  artworkMode: 'mockup' | 'flat';
  mockupLabel: string;
  flatLabel: string;
  onChangeArtworkMode: (mode: 'mockup' | 'flat') => void;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onStartInquiry: (disciplineLabel?: string) => void;
}

export function CaseStudyModal({
  project,
  projects,
  lang,
  t,
  artworkMode,
  mockupLabel,
  flatLabel,
  onChangeArtworkMode,
  onClose,
  onSelectProject,
  onStartInquiry,
}: CaseStudyModalProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [showGridOverlay, setShowGridOverlay] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);

  const currentIndex = project ? projects.findIndex((item) => item.id === project.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < projects.length - 1;

  const gallery = project?.galleryImages;
  const hasGallery = Boolean(gallery && gallery.length > 0);
  const hasMockup = Boolean(project?.mockupUrl);
  const showingMockup = hasMockup && artworkMode === 'mockup';

  useEffect(() => {
    if (!project) return;
    if (project.galleryImages && project.galleryImages.length > 0) {
      const targetIdx = showingMockup
        ? 0
        : Math.max(
            0,
            project.galleryImages.findIndex((item) => !item.isMockup),
          );
      setActiveGalleryIdx(targetIdx);
    } else {
      setActiveGalleryIdx(0);
    }
  }, [project?.id, showingMockup, project]);

  const activePlate =
    hasGallery && gallery
      ? gallery[Math.min(activeGalleryIdx, gallery.length - 1)]
      : undefined;

  const displayedImageUrl = activePlate
    ? activePlate.url
    : showingMockup
      ? project?.mockupUrl
      : project?.imageUrl;
  const displayedImageAlt = activePlate
    ? activePlate.alt
    : showingMockup && project?.mockupAlt
      ? project.mockupAlt
      : project?.imageAlt;

  useEffect(() => {
    setImageError(false);
    setCopiedHex(null);
    if (!project) return;
    if (hasMockup) {
      prefetchImage(showingMockup ? project.imageUrl : project.mockupUrl);
    }
    if (project.galleryImages) {
      for (const item of project.galleryImages) {
        prefetchImage(item.url);
      }
    }
    if (hasPrev) {
      const prev = projects[currentIndex - 1];
      prefetchImage(prev.mockupUrl || prev.imageUrl);
    }
    if (hasNext) {
      const next = projects[currentIndex + 1];
      prefetchImage(next.mockupUrl || next.imageUrl);
    }
  }, [project, displayedImageUrl, hasMockup, showingMockup, hasPrev, hasNext, projects, currentIndex]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasPrev) {
        onSelectProject(projects[currentIndex - 1]);
      } else if (event.key === 'ArrowRight' && hasNext) {
        onSelectProject(projects[currentIndex + 1]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, currentIndex, hasPrev, hasNext, projects, onClose, onSelectProject]);

  if (!project) return null;

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard fallback handled cleanly
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 bg-slate-950/80 dark:bg-[#04060A]/90 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[1260px] h-full sm:h-auto sm:max-h-[92vh] sm:rounded-2xl bg-[#F8FAFC] dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] flex flex-col overflow-hidden text-slate-900 dark:text-[#F1F5F9]"
      >
        {/* Sticky Lightbox Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-3.5 sm:py-4 bg-white dark:bg-[#0D121B] border-b border-slate-200 dark:border-[#1E293B] shrink-0">
          <div className="flex items-center gap-3 font-mono text-xs text-slate-600 dark:text-[#94A3B8] min-w-0">
            <span className="text-[#0284C7] dark:text-[#06B6D4] font-medium shrink-0" dir="ltr">
              {project.indexNumber} / {String(projects.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate text-slate-900 dark:text-[#F1F5F9]">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline shrink-0">{project.year}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {hasMockup && (
              <div
                role="group"
                aria-label={`${mockupLabel} / ${flatLabel}`}
                className="inline-flex items-center rounded-lg border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#131B29] p-0.5 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onChangeArtworkMode('mockup')}
                  aria-pressed={showingMockup}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    showingMockup
                      ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {mockupLabel}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeArtworkMode('flat')}
                  aria-pressed={!showingMockup}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    !showingMockup
                      ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {flatLabel}
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowGridOverlay((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showGridOverlay
                  ? 'border-[#0284C7] dark:border-[#06B6D4] bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                  : 'border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#131B29] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/60'
              }`}
              aria-pressed={showGridOverlay}
            >
              <Grid className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {showGridOverlay ? t.hideGrid : t.showGrid}
              </span>
            </button>
            <button
              type="button"
              onClick={() => hasPrev && onSelectProject(projects[currentIndex - 1])}
              disabled={!hasPrev}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#131B29] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/60 disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={t.prev}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.prev}</span>
            </button>
            <button
              type="button"
              onClick={() => hasNext && onSelectProject(projects[currentIndex + 1])}
              disabled={!hasNext}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#131B29] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/60 disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={t.next}
            >
              <span className="hidden sm:inline">{t.next}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 dark:bg-[#F1F5F9] text-white dark:text-[#07090E] hover:bg-[#0284C7] dark:hover:bg-[#06B6D4] transition-colors whitespace-nowrap shrink-0 cursor-pointer ms-1"
              aria-label={t.close}
            >
              <X className="w-3.5 h-3.5" />
              <span>{t.close}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Showcase Fullscreen Artwork Stage First for Immediate Visual Impact */}
          <div className="relative bg-slate-100 dark:bg-[#0B1019] border-b border-slate-200 dark:border-[#1E293B] overflow-hidden">
            <div className="max-h-[600px] w-full overflow-hidden flex items-center justify-center">
              {project.isTypographicSpecimen ? (
                <div className="aspect-[16/9] max-h-[560px] w-full">
                  <SwissSpecimenVisual lang={lang} />
                </div>
              ) : displayedImageUrl && !imageError ? (
                  <img
                  src={displayedImageUrl}
                  alt={displayedImageAlt}
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className={
                    project.containArtwork
                      ? 'max-h-[580px] w-auto max-w-full object-contain p-4 sm:p-8'
                      : 'w-full max-h-[580px] object-cover'
                  }
                />
              ) : (
                <div className="aspect-[16/9] flex items-center justify-center p-12 text-slate-500 dark:text-[#94A3B8] font-mono text-sm">
                  {project.title}
                </div>
              )}
            </div>

            {showGridOverlay && (
              <div
                className="pointer-events-none absolute inset-0 px-5 sm:px-8 grid grid-cols-12 gap-4"
                aria-hidden="true"
              >
                {Array.from({ length: 12 }).map((_, colIdx) => (
                  <div
                    key={colIdx}
                    className="h-full border-x border-[#06B6D4]/55 bg-[#06B6D4]/10"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Selected Catalog Pages Strip */}
          {hasGallery && gallery && (
            <div className="px-5 sm:px-8 py-4 bg-white dark:bg-[#0D121B] border-b border-slate-200 dark:border-[#1E293B]">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="font-mono text-[11px] text-slate-600 dark:text-[#94A3B8]">
                  {t.selectedPagesLabel}
                </span>
                <span className="font-mono text-[11px] text-[#0284C7] dark:text-[#06B6D4] tabular-nums" dir="ltr">
                  {String(activeGalleryIdx + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                </span>
              </div>
              <div
                className="flex items-stretch gap-3 overflow-x-auto pb-1"
                role="tablist"
                aria-label={t.selectedPagesLabel}
              >
                {gallery.map((item, idx) => {
                  const isActive = idx === activeGalleryIdx;
                  const thumbSrc = toGridThumbUrl(item.url) ?? item.url;
                  return (
                    <button
                      key={item.url}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveGalleryIdx(idx);
                        if (hasMockup) {
                          onChangeArtworkMode(item.isMockup ? 'mockup' : 'flat');
                        }
                      }}
                      className={`group flex flex-col shrink-0 w-32 sm:w-36 rounded-lg overflow-hidden border text-start transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#0284C7] dark:border-[#06B6D4] bg-slate-50 dark:bg-[#131B29]'
                          : 'border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#07090E] hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-[#0B1019] overflow-hidden">
                        <img
                          src={thumbSrc}
                          alt={item.label}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span
                        className={`px-2.5 py-1.5 text-[11px] font-medium truncate w-full ${
                          isActive
                            ? 'text-[#0284C7] dark:text-[#06B6D4]'
                            : 'text-slate-700 dark:text-[#94A3B8]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Title Header */}
          <div className="px-5 sm:px-8 py-8 sm:py-10 bg-white dark:bg-[#0D121B] border-b border-slate-200 dark:border-[#1E293B]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-mono text-slate-600 dark:text-[#94A3B8]">
                  {project.client} · {project.role}
                </p>
                <h2
                  id="case-study-title"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] text-balance"
                >
                  {project.title}
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-[#94A3B8] max-w-2xl leading-relaxed">
                  {project.subtitle} — {project.summary}
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-end space-y-1 text-xs font-mono text-slate-600 dark:text-[#94A3B8]">
                <div className="text-[#0284C7] dark:text-[#06B6D4]" dir="ltr">
                  {project.tools}
                </div>
                <div>{project.gridSpec}</div>
              </div>
            </div>
          </div>

          {/* Narrative & Specifications */}
          <div className="px-5 sm:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2.5">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    {t.briefTitle}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {project.challenge}
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    {t.approachTitle}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] space-y-2.5">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  {t.impactTitle}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-900 dark:text-[#F1F5F9]">
                  {project.outcome}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-8 lg:border-s lg:border-slate-200 dark:lg:border-[#1E293B] lg:ps-8">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  {t.deliverablesTitle}
                </h3>
                <ul className="divide-y divide-slate-200 dark:divide-[#1E293B] border-t border-b border-slate-200 dark:border-[#1E293B] text-sm text-slate-600 dark:text-[#94A3B8]">
                  {project.deliverables.map((item) => (
                    <li key={item} className="py-2.5 flex items-center justify-between">
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    {t.paletteTitle}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                    {t.clickToCopy}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {project.palette.map((swatch) => {
                    const isCopied = copiedHex === swatch.hex;
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => handleCopyHex(swatch.hex)}
                        className="flex items-center gap-2.5 p-2 rounded-lg bg-white dark:bg-[#0D121B] border border-slate-200 dark:border-[#1E293B] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/60 text-start transition-colors cursor-pointer"
                      >
                        <span
                          className="w-6 h-6 rounded-sm border border-black/15 dark:border-white/15 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-medium text-slate-900 dark:text-[#F1F5F9] truncate">
                            {swatch.name}
                          </span>
                          <span
                            className="flex items-center gap-1 font-mono text-[11px] text-slate-600 dark:text-[#94A3B8]"
                            dir="ltr"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 text-[#0284C7] dark:text-[#06B6D4]" />
                                <span className="text-[#0284C7] dark:text-[#06B6D4]">
                                  {t.copied}
                                </span>
                              </>
                            ) : (
                              <>
                                <span>{swatch.hex}</span>
                                <Copy className="w-2.5 h-2.5 opacity-60" />
                              </>
                            )}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                {project.liveUrl && (() => {
                  const isPdf = project.liveUrl.toLowerCase().endsWith('.pdf');
                  const buttonLabel = isPdf
                    ? hasGallery
                      ? t.openCatalogPdf
                      : t.openPrintPdf
                    : t.openLive;
                  return (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#0D121B] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4] transition-colors whitespace-nowrap"
                    >
                      {isPdf && <FileText className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#06B6D4]" />}
                      <span>{buttonLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  );
                })()}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartInquiry(project.category);
                  }}
                  className="w-full px-4 py-3 rounded-lg text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] hover:bg-[#0369A1] dark:hover:bg-[#0891B2] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.commissionSimilar}
                </button>
              </div>
            </aside>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
