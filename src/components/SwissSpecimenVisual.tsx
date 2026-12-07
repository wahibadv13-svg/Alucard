import { useState, type MouseEvent } from 'react';
import type { LanguageCode } from '../data/translations';

interface SwissSpecimenVisualProps {
  compact?: boolean;
  lang?: LanguageCode;
}

export function SwissSpecimenVisual({ compact = false, lang = 'en' }: SwissSpecimenVisualProps) {
  const [coords, setCoords] = useState<{ x: string; y: string; active: boolean }>({
    x: '048.50',
    y: '024.00',
    active: false,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width) * 100;
    const normY = ((event.clientY - rect.top) / rect.height) * 100;
    setCoords({
      x: normX.toFixed(2).padStart(6, '0'),
      y: normY.toFixed(2).padStart(6, '0'),
      active: true,
    });
  };

  const labels = {
    en: {
      top: 'YOUSSEF // VECTOR BRAND GRID 06',
      sub: 'OPTICAL PROPORTION · ORBITAL GEOMETRY',
      line1: 'YOUSSEF',
      line2: 'VISUAL GRID',
      exp: 'EXPERIENCE',
      expVal: '7+ Years',
      prec: 'RATIO',
      locked: 'COORDINATES LOCKED',
      move: 'MOVE CURSOR TO PROBE',
    },
    ar: {
      top: 'يوسف // شبكة التصميم الهندسية 06',
      sub: 'التناسب البصري · الهندسة المدارية',
      line1: 'يوسف',
      line2: 'الشبكة البصرية',
      exp: 'الخبرة',
      expVal: '+7 سنوات',
      prec: 'النسبة',
      locked: 'تم رصد الإحداثيات',
      move: 'حرّك المؤشر للمعاينة',
    },
    ru: {
      top: 'ЮССЕФ // ВЕКТОРНАЯ СЕТКА 06',
      sub: 'ОПТИЧЕСКИЕ ПРОПОРЦИИ · ОРБИТАЛЬНАЯ ГЕОМЕТРИЯ',
      line1: 'YOUSSEF',
      line2: 'VISUAL GRID',
      exp: 'ОПЫТ',
      expVal: '7+ лет',
      prec: 'ЗОЛОТОЕ СЕЧ.',
      locked: 'КООРДИНАТЫ ЗАХВАЧЕНЫ',
      move: 'НАВЕДИТЕ КУРСОР',
    },
  }[lang];

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className="relative w-full h-full bg-[#F8FAFC] text-[#0F172A] dark:bg-[#07090E] dark:text-[#F1F5F9] overflow-hidden select-none flex flex-col justify-between p-5 sm:p-7 cursor-crosshair transition-colors duration-200"
      aria-label="Youssef Studio Vector Construction Grid Artwork"
    >
      {/* Cartesian Design Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(14, 116, 144, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 116, 144, 0.22) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* Top Specimen Calibration Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-200 dark:border-[#1E293B] pb-3 text-[11px] font-mono text-slate-600 dark:text-[#94A3B8]">
        <span>{labels.top}</span>
        <span className="text-[#0284C7] dark:text-[#06B6D4]" dir="ltr">
          X:{coords.x} · Y:{coords.y}
        </span>
      </div>

      {/* Center Vector Geometry & Typographic Composition */}
      <div className="relative z-10 my-auto py-3 grid grid-cols-12 items-center gap-4">
        <div className="col-span-7 space-y-2">
          <div className="font-mono text-[10px] tracking-wider text-[#0284C7] dark:text-[#06B6D4]">
            {labels.sub}
          </div>
          <div
            className={`font-display font-bold tracking-tight leading-[0.94] text-[#0F172A] dark:text-[#F1F5F9] ${
              compact ? 'text-2xl sm:text-4xl' : 'text-4xl sm:text-5xl'
            }`}
          >
            <div>{labels.line1}</div>
            <div className="text-slate-500 dark:text-[#94A3B8]">{labels.line2}</div>
          </div>
          <div className="pt-2 grid grid-cols-2 gap-3 max-w-xs font-mono text-[11px]">
            <div className="border-t border-slate-200 dark:border-[#1E293B] pt-1.5">
              <div className="text-slate-500 dark:text-[#64748B]">{labels.exp}</div>
              <div className="text-[#0F172A] dark:text-[#F1F5F9]">{labels.expVal}</div>
            </div>
            <div className="border-t border-slate-200 dark:border-[#1E293B] pt-1.5">
              <div className="text-slate-500 dark:text-[#64748B]">{labels.prec}</div>
              <div className="text-[#0284C7] dark:text-[#06B6D4]" dir="ltr">
                1:1.618
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-5 flex justify-end">
          <svg
            viewBox="0 0 200 160"
            className={compact ? 'w-36 h-28 sm:w-44 sm:h-36' : 'w-52 h-40 sm:w-64 sm:h-48'}
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="80"
              r="68"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <circle
              cx="100"
              cy="80"
              r="42"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="1.5"
            />
            <circle
              cx="100"
              cy="80"
              r="26"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <line
              x1="16"
              y1="80"
              x2="184"
              y2="80"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <line
              x1="100"
              y1="8"
              x2="100"
              y2="152"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <line
              x1="42"
              y1="22"
              x2="158"
              y2="138"
              stroke="#06B6D4"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <rect
              x="58"
              y="38"
              width="84"
              height="84"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <circle cx="100" cy="80" r="6" fill="#F59E0B" />
            <circle cx="142" cy="80" r="3" fill="#06B6D4" />
            <circle cx="100" cy="38" r="3" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Bottom Engineering Spec Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-[#1E293B] pt-3 text-[11px] font-mono text-slate-600 dark:text-[#94A3B8]">
        <div dir="ltr">
          <span className="text-slate-400 dark:text-[#64748B]">STACK </span>
          <span className="text-[#0F172A] dark:text-[#F1F5F9]">AI · PS · ID · AE</span>
        </div>
        <div dir="ltr">
          <span className="text-slate-400 dark:text-[#64748B]">GRID </span>
          <span className="text-[#0F172A] dark:text-[#F1F5F9]">12-COL</span>
        </div>
        <div className="text-end text-[#0284C7] dark:text-[#06B6D4]">
          {coords.active ? labels.locked : labels.move}
        </div>
      </div>
    </div>
  );
}
