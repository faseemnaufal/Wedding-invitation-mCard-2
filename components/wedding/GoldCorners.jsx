/**
 * GoldCorners — Absolutely-positioned decorative corner ornaments
 * Wrap a relative-positioned container with this inside it.
 * Props:
 *   size: number (default 28) — corner ornament size in px
 *   color: string — gold color
 *   opacity: number
 *   inset: number — distance from edge in px
 */
export default function GoldCorners({
  size = 28,
  color = "#C9A35B",
  opacity = 0.7,
  inset = 8,
  className = "",
}) {
  const s = size;
  const CornerSVG = ({ flip }) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 28 28"
      fill="none"
      style={{
        transform: flip,
        opacity,
      }}
    >
      {/* Outer L-shape */}
      <path
        d={`M2 26 L2 2 L26 2`}
        stroke={color}
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner L-shape */}
      <path
        d={`M6 22 L6 6 L22 6`}
        stroke={color}
        strokeWidth="0.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.6"
      />
      {/* Corner diamond */}
      <rect
        x="0.5"
        y="0.5"
        width="3"
        height="3"
        transform="rotate(45 2 2)"
        fill={color}
        opacity="0.8"
      />
      {/* Small dot */}
      <circle cx="6" cy="6" r="1" fill={color} opacity="0.5" />
    </svg>
  );

  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      {/* Top-left */}
      <div className="absolute" style={{ top: inset, left: inset }}>
        <CornerSVG flip="none" />
      </div>
      {/* Top-right */}
      <div className="absolute" style={{ top: inset, right: inset }}>
        <CornerSVG flip="scaleX(-1)" />
      </div>
      {/* Bottom-left */}
      <div className="absolute" style={{ bottom: inset, left: inset }}>
        <CornerSVG flip="scaleY(-1)" />
      </div>
      {/* Bottom-right */}
      <div className="absolute" style={{ bottom: inset, right: inset }}>
        <CornerSVG flip="scale(-1,-1)" />
      </div>
    </div>
  );
}
