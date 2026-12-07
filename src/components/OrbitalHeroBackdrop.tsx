interface OrbitalHeroBackdropProps {
  blueprintMode: boolean;
}

export function OrbitalHeroBackdrop({ blueprintMode }: OrbitalHeroBackdropProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Precision Engineering Grid */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          blueprintMode ? 'opacity-45 dark:opacity-35' : 'opacity-25 dark:opacity-20'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(6, 182, 212, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.22) 1px, transparent 1px)',
          backgroundSize: blueprintMode ? '32px 32px' : '64px 64px',
        }}
      />

      {/* Orbital Telemetry Rings SVG */}
      <svg
        viewBox="0 0 900 900"
        className="absolute -right-40 -top-32 w-[680px] h-[680px] sm:w-[820px] sm:h-[820px] opacity-30 dark:opacity-35 text-[#0284C7] dark:text-[#06B6D4]"
      >
        <circle
          cx="450"
          cy="450"
          r="390"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.35"
        />
        <g className="animate-orbit-slow">
          <circle
            cx="450"
            cy="450"
            r="320"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 8"
            strokeOpacity="0.45"
          />
          <circle cx="770" cy="450" r="4" fill="currentColor" />
          <circle cx="130" cy="450" r="2.5" fill="currentColor" fillOpacity="0.7" />
        </g>
        <g className="animate-orbit-reverse">
          <circle
            cx="450"
            cy="450"
            r="230"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 6"
            strokeOpacity="0.55"
          />
          <circle cx="450" cy="220" r="3.5" fill="#F59E0B" />
        </g>
        <ellipse
          cx="450"
          cy="450"
          rx="360"
          ry="135"
          transform="rotate(-22 450 450)"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.4"
        />
        <line
          x1="450"
          y1="30"
          x2="450"
          y2="870"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeOpacity="0.25"
        />
        <line
          x1="30"
          y1="450"
          x2="870"
          y2="450"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeOpacity="0.25"
        />
      </svg>
    </div>
  );
}
