import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { BentoLayoutSlot, ProjectCaseStudy } from '../data/portfolioData';
import type { LanguageCode } from '../data/translations';
import { prefetchImage, toGridThumbUrl } from '../utils/imageUrl';
import { SwissSpecimenVisual } from './SwissSpecimenVisual';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  lang: LanguageCode;
  caseStudyLabel: string;
  artworkMode: 'mockup' | 'flat';
  mockupLabel: string;
  flatLabel: string;
  onChangeArtworkMode: (mode: 'mockup' | 'flat') => void;
  isFiltered: boolean;
  priority?: boolean;
  onSelect: (project: ProjectCaseStudy) => void;
}

const BENTO_SPAN_CLASSES: Record<BentoLayoutSlot, string> = {
  hero: 'lg:col-span-2 lg:row-span-2',
  tall: 'lg:col-span-1 lg:row-span-2',
  wide: 'lg:col-span-2 lg:row-span-1',
  standard: 'lg:col-span-1 lg:row-span-1',
  panoramic: 'lg:col-span-3 lg:row-span-1',
};

export function ProjectCard({
  project,
  lang,
  caseStudyLabel,
  artworkMode,
  mockupLabel,
  flatLabel,
  onChangeArtworkMode,
  isFiltered,
  priority = false,
  onSelect,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const hasMockup = Boolean(project.mockupUrl);
  const showingMockup = hasMockup && artworkMode === 'mockup';
  const displayedImageUrl = showingMockup ? project.mockupUrl : project.imageUrl;
  const alternateThumbUrl = hasMockup
    ? toGridThumbUrl(showingMockup ? project.imageUrl : project.mockupUrl)
    : undefined;
  const thumbImageUrl = toGridThumbUrl(displayedImageUrl);
  const displayedImageAlt =
    showingMockup && project.mockupAlt ? project.mockupAlt : project.imageAlt;

  useEffect(() => {
    setImageError(false);
    setImageLoaded(Boolean(imgRef.current?.complete && imgRef.current?.naturalWidth > 0));
  }, [thumbImageUrl]);

  const warmAssets = () => {
    prefetchImage(displayedImageUrl);
    if (alternateThumbUrl) prefetchImage(alternateThumbUrl);
  };

  const gridSpanClass = isFiltered
    ? project.bentoSlot === 'panoramic'
      ? 'lg:col-span-2'
      : 'lg:col-span-1'
    : BENTO_SPAN_CLASSES[project.bentoSlot];

  const isTallOrHero = !isFiltered && (project.bentoSlot === 'hero' || project.bentoSlot === 'tall');

  return (
    <article
      onMouseEnter={warmAssets}
      onFocus={warmAssets}
      className={`group relative flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0D121B] border border-slate-200 dark:border-[#1E293B] transition-all duration-200 hover:-translate-y-1 hover:border-[#0284C7] dark:hover:border-[#06B6D4]/80 ${gridSpanClass}`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(project);
          }
        }}
        className="relative flex flex-col h-full w-full text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] cursor-pointer"
        aria-label={`${caseStudyLabel}: ${project.title}`}
      >
        {project.containArtwork && thumbImageUrl && !imageError ? (
          <>
            <div className="relative flex-1 w-full bg-[#ECEFF4] dark:bg-[#0B1019] pt-13 pb-3 px-3 sm:px-4 flex items-center justify-center min-h-[280px]">
              {!imageLoaded && (
                <div
                  className="absolute inset-x-4 top-13 bottom-3 rounded-lg bg-slate-200/70 dark:bg-[#131B29] animate-pulse"
                  aria-hidden="true"
                />
              )}
              <img
                ref={imgRef}
                src={thumbImageUrl}
                alt={displayedImageAlt}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={priority ? 'high' : 'low'}
                referrerPolicy="no-referrer"
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                className={`relative z-0 w-full h-full object-contain rounded-lg transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                } ${
                  project.bentoSlot === 'panoramic'
                    ? 'max-h-[460px]'
                    : project.bentoSlot === 'tall'
                      ? 'max-h-[460px] lg:max-h-[510px]'
                      : 'max-h-[380px]'
                }`}
              />

              {/* Top-left coordinate index overlay */}
              <div
                className="pointer-events-none absolute top-3.5 left-3.5 rounded-md bg-white/95 dark:bg-[#07090E]/92 border border-slate-200 dark:border-[#1E293B] px-2.5 py-1 font-mono text-[10px] text-slate-900 dark:text-[#F1F5F9]"
                dir="ltr"
                aria-hidden="true"
              >
                <span className="text-[#0284C7] dark:text-[#06B6D4]">{project.indexNumber}</span> ·{' '}
                {project.year}
              </div>

              {/* Color Palette Swatch Bar */}
              <div
                className="pointer-events-none absolute top-3.5 right-3.5 flex items-center gap-1 rounded-md bg-white/95 dark:bg-[#07090E]/92 border border-slate-200 dark:border-[#1E293B] px-2 py-1.5"
                aria-hidden="true"
              >
                {project.palette.map((swatch) => (
                  <span
                    key={swatch.hex}
                    className="w-2.5 h-2.5 rounded-xs border border-black/15 dark:border-white/15"
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="w-full px-5 py-4 bg-white dark:bg-[#0D121B] border-t border-slate-200 dark:border-[#1E293B] flex flex-col justify-end gap-2 shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600 dark:text-[#94A3B8] min-w-0">
                  <span className="text-[#0284C7] dark:text-[#06B6D4] shrink-0">
                    {project.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{project.gridSpec.split('·')[0].trim()}</span>
                </div>

                {hasMockup && (
                  <div
                    role="group"
                    aria-label={`${mockupLabel} / ${flatLabel}`}
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => event.stopPropagation()}
                    className="inline-flex items-center rounded-lg border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#07090E] p-0.5 shrink-0"
                  >
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onChangeArtworkMode('mockup');
                      }}
                      aria-pressed={showingMockup}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        showingMockup
                          ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                          : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      {mockupLabel}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onChangeArtworkMode('flat');
                      }}
                      aria-pressed={!showingMockup}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        !showingMockup
                          ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E]'
                          : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      {flatLabel}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] text-lg sm:text-xl text-balance group-hover:text-[#0284C7] dark:group-hover:text-[#06B6D4] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-[#94A3B8] line-clamp-1">
                    {project.subtitle}
                  </p>
                </div>

                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#131B29] text-slate-900 dark:text-white group-hover:bg-[#0284C7] dark:group-hover:bg-[#06B6D4] group-hover:border-[#0284C7] dark:group-hover:border-[#06B6D4] group-hover:text-white dark:group-hover:text-[#07090E] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </>
        ) : (
          /* Full-Bleed Visual Media Frame */
          <div
            className={`relative w-full overflow-hidden bg-slate-100 dark:bg-[#131B29] flex-1 ${
              isTallOrHero
                ? 'min-h-[300px] lg:min-h-0'
                : project.bentoSlot === 'panoramic'
                  ? 'min-h-[240px]'
                  : 'min-h-[220px]'
            }`}
          >
            {project.isTypographicSpecimen ? (
              <div className="w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]">
                <SwissSpecimenVisual compact lang={lang} />
              </div>
            ) : thumbImageUrl && !imageError ? (
              <>
                {!imageLoaded && (
                  <div
                    className="absolute inset-0 bg-slate-200/70 dark:bg-[#131B29] animate-pulse"
                    aria-hidden="true"
                  />
                )}
                <img
                  ref={imgRef}
                  src={thumbImageUrl}
                  alt={displayedImageAlt}
                  loading={priority ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={priority ? 'high' : 'low'}
                  referrerPolicy="no-referrer"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`w-full h-full object-cover transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-start justify-end p-6 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#131B29] dark:to-[#07090E]">
                <span className="font-mono text-xs text-slate-600 dark:text-[#94A3B8]">
                  {project.indexNumber}
                </span>
                <span className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  {project.title}
                </span>
              </div>
            )}

            {/* Top-left coordinate index overlay */}
            <div
              className="pointer-events-none absolute top-4 left-4 rounded-md bg-white/92 dark:bg-[#07090E]/88 border border-slate-200 dark:border-[#1E293B] px-2.5 py-1 font-mono text-[10px] text-slate-900 dark:text-[#F1F5F9]"
              dir="ltr"
              aria-hidden="true"
            >
              <span className="text-[#0284C7] dark:text-[#06B6D4]">{project.indexNumber}</span> ·{' '}
              {project.year}
            </div>

            {/* Color Palette Swatch Bar (top-right subtle readout) */}
            <div
              className="pointer-events-none absolute top-4 right-4 flex items-center gap-1 rounded-md bg-white/92 dark:bg-[#07090E]/88 border border-slate-200 dark:border-[#1E293B] px-2 py-1.5"
              aria-hidden="true"
            >
              {project.palette.map((swatch) => (
                <span
                  key={swatch.hex}
                  className="w-2.5 h-2.5 rounded-xs border border-black/15 dark:border-white/15"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>

            {/* Measured Gradient Scrim Overlay with Kinetic Title & Details */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 pt-16 pb-5 px-5 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-transparent flex flex-col justify-end gap-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                <span className="text-[#38BDF8] dark:text-[#06B6D4]">{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.gridSpec.split('·')[0].trim()}</span>
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <h3
                    className={`font-display font-bold tracking-tight text-white text-balance group-hover:text-[#38BDF8] dark:group-hover:text-[#06B6D4] transition-colors ${
                      project.bentoSlot === 'hero' && !isFiltered
                        ? 'text-2xl sm:text-3xl'
                        : 'text-lg sm:text-xl'
                    }`}
                  >
                    {project.title}
                  </h3>
                  {(project.bentoSlot === 'hero' ||
                    project.bentoSlot === 'wide' ||
                    project.bentoSlot === 'panoramic') && (
                    <p className="mt-1 text-xs sm:text-sm text-slate-300 line-clamp-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/10 text-white group-hover:bg-[#06B6D4] group-hover:border-[#06B6D4] group-hover:text-[#07090E] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

