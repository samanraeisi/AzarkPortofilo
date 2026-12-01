/**
 * Abstract, clearly non-photographic system motif. It stands in for a portrait
 * until an authentic image is supplied — it never implies a real person.
 */
export function HeroVisual({ label }: { label: string }) {
  const outerNodes = [
    [516, 280],
    [352.9, 504.4],
    [89.1, 418.8],
    [89.1, 141.2],
    [352.9, 55.6],
  ];
  const innerNodes = [
    [392, 280],
    [280, 392],
    [168, 280],
    [280, 168],
  ];

  return (
    <div className="relative mx-auto w-full max-w-[27rem] lg:max-w-[31rem]">
      <div
        aria-hidden="true"
        className="ambient-glow absolute inset-6 rounded-full opacity-70 blur-3xl"
      />
      <svg
        viewBox="0 0 560 560"
        role="img"
        aria-label={label}
        className="relative h-auto w-full"
      >
        <defs>
          <radialGradient id="az-hero-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5BE9B7" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#5BE9B7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="az-hero-link" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5BE9B7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2E7D5B" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <circle cx="280" cy="280" r="190" fill="url(#az-hero-core)" />

        <g fill="none" stroke="#D6F7E8" strokeOpacity="0.1">
          <circle cx="280" cy="280" r="238" />
          <circle cx="280" cy="280" r="180" strokeDasharray="1 9" />
          <circle cx="280" cy="280" r="112" />
        </g>

        <g stroke="url(#az-hero-link)" strokeWidth="1">
          {outerNodes.map(([x, y]) => (
            <line key={`o-${x}-${y}`} x1="280" y1="280" x2={x} y2={y} />
          ))}
          {innerNodes.map(([x, y]) => (
            <line key={`i-${x}-${y}`} x1="280" y1="280" x2={x} y2={y} />
          ))}
        </g>

        <g fill="#071D16" stroke="#5BE9B7" strokeOpacity="0.55">
          {outerNodes.map(([x, y]) => (
            <circle key={`on-${x}-${y}`} cx={x} cy={y} r="5" />
          ))}
        </g>

        <g fill="#5BE9B7" fillOpacity="0.7">
          {innerNodes.map(([x, y]) => (
            <circle key={`in-${x}-${y}`} cx={x} cy={y} r="3" />
          ))}
        </g>

        <rect
          x="236"
          y="252"
          width="88"
          height="56"
          rx="14"
          fill="#0E3B2E"
          stroke="#5BE9B7"
          strokeOpacity="0.45"
        />
        <g fill="#5BE9B7" fillOpacity="0.55">
          <rect x="252" y="270" width="20" height="3" rx="1.5" />
          <rect x="252" y="281" width="34" height="3" rx="1.5" />
          <rect x="252" y="292" width="14" height="3" rx="1.5" />
        </g>
        <circle cx="310" cy="282" r="4" fill="#5BE9B7" />
      </svg>
      <div
        aria-hidden="true"
        className="grain-layer pointer-events-none absolute inset-0 rounded-full"
      />
    </div>
  );
}
