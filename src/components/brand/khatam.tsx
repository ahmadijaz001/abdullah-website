import { cn } from "@/lib/utils";

/**
 * KHATAM — the brand's single memorable motif.
 *
 * An eight-point Islamic star tessellation drawn as gold hairlines, rendered as
 * a tiling SVG <pattern>. Implemented in SVG (not WebGL) deliberately: it is
 * razor-sharp at any resolution, weighs almost nothing, and never blocks LCP —
 * which protects the Lighthouse 95+ budget. The slow drift animation is pure CSS
 * and is automatically disabled under `prefers-reduced-motion`.
 */

type KhatamProps = {
  className?: string;
  /** Hairline opacity (0–1). Keep low; this is a backdrop, not a feature. */
  opacity?: number;
  /** Tile size in px. Larger = sparser pattern. */
  scale?: number;
  /** Hairline color. Defaults to royal gold. */
  color?: string;
  /** Slowly drift the pattern (hero backdrop). */
  animated?: boolean;
};

export function Khatam({
  className,
  opacity = 0.14,
  scale = 88,
  color = "#D4AF37",
  animated = false,
}: KhatamProps) {
  const id = `khatam-${scale}`;
  // Eight-point star = two overlapping squares (one axis-aligned, one rotated 45°).
  const s = scale;
  const c = s / 2;
  const r = s * 0.42;
  const diamond = `${c},${c - r} ${c + r},${c} ${c},${c + r} ${c - r},${c}`;
  const sq = r * 0.72;
  const square = `${c - sq},${c - sq} ${c + sq},${c - sq} ${c + sq},${c + sq} ${c - sq},${c + sq}`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <svg
        className={cn(
          "h-[140%] w-[140%] -translate-x-[10%] -translate-y-[10%]",
          animated && "animate-khatam-drift"
        )}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={id}
            width={s}
            height={s}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(0)"
          >
            <g
              fill="none"
              stroke={color}
              strokeWidth="1"
              opacity={opacity}
            >
              <polygon points={diamond} />
              <polygon points={square} />
              {/* connecting hairlines for a continuous tessellation */}
              <line x1={c} y1="0" x2={c} y2={s} />
              <line x1="0" y1={c} x2={s} y2={c} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

/**
 * A single khatam star used as a section divider / decorative accent.
 */
export function KhatamMark({
  className,
  color = "#D4AF37",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-6 w-6", className)}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      aria-hidden="true"
    >
      <polygon points="24,4 44,24 24,44 4,24" />
      <rect x="10" y="10" width="28" height="28" />
      <circle cx="24" cy="24" r="3" fill={color} stroke="none" />
    </svg>
  );
}

/** Gold hairline divider with a centered khatam mark. */
export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)}>
      <span className="hairline-gold w-16 sm:w-28" />
      <KhatamMark className="h-5 w-5 opacity-80" />
      <span className="hairline-gold w-16 sm:w-28" />
    </div>
  );
}
