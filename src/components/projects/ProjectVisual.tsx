import type { EvidenceVisual } from "@/types/content";
import { cx } from "@/lib/cx";

/**
 * Designed conceptual illustrations. Every use is labelled as conceptual in
 * the surrounding UI — these are never presented as product screenshots.
 */
export function ProjectVisual({
  variant,
  className,
}: {
  variant: EvidenceVisual;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 480 300"
      aria-hidden="true"
      focusable="false"
      className={cx("h-full w-full", className)}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`az-pv-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1c1928" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0b0a12" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill={`url(#az-pv-${variant})`} />
      <g stroke="#D6F7E8" strokeOpacity="0.06">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((col) => (
          <line
            key={`gv-${col}`}
            x1={col * 40}
            y1="0"
            x2={col * 40}
            y2="300"
            strokeWidth="0.5"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
          <line
            key={`gh-${row}`}
            x1="0"
            y1={row * 40}
            x2="480"
            y2={row * 40}
            strokeWidth="0.5"
          />
        ))}
      </g>

      {variant === "architecture" ? <ArchitectureShape /> : null}
      {variant === "workflow" ? <WorkflowShape /> : null}
      {variant === "layers" ? <LayersShape /> : null}
    </svg>
  );
}

function ArchitectureShape() {
  return (
    <g>
      <rect
        x="52"
        y="52"
        width="376"
        height="196"
        rx="18"
        fill="none"
        stroke="#5BE9B7"
        strokeOpacity="0.18"
      />
      <rect
        x="88"
        y="86"
        width="304"
        height="128"
        rx="14"
        fill="none"
        stroke="#5BE9B7"
        strokeOpacity="0.3"
        strokeDasharray="3 6"
      />
      <rect
        x="196"
        y="128"
        width="88"
        height="44"
        rx="10"
        fill="#5BE9B7"
        fillOpacity="0.14"
        stroke="#5BE9B7"
        strokeOpacity="0.55"
      />
      <g stroke="#5BE9B7" strokeOpacity="0.28">
        <line x1="88" y1="86" x2="196" y2="140" />
        <line x1="392" y1="86" x2="284" y2="140" />
        <line x1="88" y1="214" x2="196" y2="160" />
        <line x1="392" y1="214" x2="284" y2="160" />
      </g>
      <g fill="#5BE9B7" fillOpacity="0.6">
        <circle cx="88" cy="86" r="4" />
        <circle cx="392" cy="86" r="4" />
        <circle cx="88" cy="214" r="4" />
        <circle cx="392" cy="214" r="4" />
      </g>
      <g fill="#D6F7E8" fillOpacity="0.25">
        <rect x="212" y="142" width="20" height="3" rx="1.5" />
        <rect x="212" y="151" width="34" height="3" rx="1.5" />
      </g>
      <circle cx="268" cy="150" r="4" fill="#5BE9B7" />
    </g>
  );
}

function WorkflowShape() {
  const rows = [46, 94, 142, 190, 238];
  return (
    <g>
      <line
        x1="96"
        y1="64"
        x2="96"
        y2="256"
        stroke="#5BE9B7"
        strokeOpacity="0.25"
        strokeDasharray="2 6"
      />
      {rows.map((y, index) => {
        const active = index === 2;
        return (
          <g key={y}>
            <rect
              x="120"
              y={y}
              width={index === 2 ? 268 : 300}
              height="36"
              rx="9"
              fill={active ? "#5BE9B7" : "#D6F7E8"}
              fillOpacity={active ? 0.12 : 0.04}
              stroke={active ? "#5BE9B7" : "#D6F7E8"}
              strokeOpacity={active ? 0.5 : 0.12}
            />
            <circle
              cx="96"
              cy={y + 18}
              r="5"
              fill="#0b0a12"
              stroke={active ? "#5BE9B7" : "#D6F7E8"}
              strokeOpacity={active ? 0.9 : 0.3}
            />
            <rect
              x="136"
              y={y + 16}
              width={index === 2 ? 92 : 116}
              height="3"
              rx="1.5"
              fill="#5BE9B7"
              fillOpacity={active ? 0.6 : 0.25}
            />
          </g>
        );
      })}
    </g>
  );
}

function LayersShape() {
  const layers = [
    { y: 74, x: 96, w: 288, o: 0.14 },
    { y: 126, x: 72, w: 336, o: 0.22 },
    { y: 178, x: 120, w: 240, o: 0.4 },
  ];
  return (
    <g>
      {layers.map((layer) => (
        <g key={layer.y}>
          <rect
            x={layer.x}
            y={layer.y}
            width={layer.w}
            height="34"
            rx="9"
            fill="#5BE9B7"
            fillOpacity={layer.o * 0.35}
            stroke="#5BE9B7"
            strokeOpacity={layer.o}
          />
          <rect
            x={layer.x + 18}
            y={layer.y + 15}
            width={layer.w * 0.28}
            height="3"
            rx="1.5"
            fill="#D6F7E8"
            fillOpacity="0.35"
          />
        </g>
      ))}
      <line
        x1="240"
        y1="60"
        x2="240"
        y2="226"
        stroke="#5BE9B7"
        strokeOpacity="0.18"
        strokeDasharray="2 8"
      />
    </g>
  );
}
