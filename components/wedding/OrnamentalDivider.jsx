/**
 * OrnamentalDivider — Reusable antique gold decorative separator
 * Variants: "thin" | "ornate" | "floral" | "simple"
 */
export default function OrnamentalDivider({ variant = "ornate", color = "#C9A35B", opacity = 1, className = "" }) {
  const c = color;

  if (variant === "thin") {
    return (
      <div className={`flex items-center gap-3 w-full ${className}`} style={{ opacity }}>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${c}80, ${c})` }} />
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <rect x="3.5" y="0" width="1" height="8" fill={c} />
          <rect x="0" y="3.5" width="8" height="1" fill={c} />
        </svg>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${c}80, ${c})` }} />
      </div>
    );
  }

  if (variant === "simple") {
    return (
      <div className={`flex items-center justify-center gap-4 w-full ${className}`} style={{ opacity }}>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${c}60)` }} />
        <svg width="20" height="6" viewBox="0 0 20 6" fill="none">
          <circle cx="3" cy="3" r="1.5" fill={c} />
          <circle cx="10" cy="3" r="2.5" fill={c} />
          <circle cx="17" cy="3" r="1.5" fill={c} />
        </svg>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${c}60)` }} />
      </div>
    );
  }

  if (variant === "floral") {
    return (
      <div className={`flex items-center justify-center w-full ${className}`} style={{ opacity }}>
        <svg width="240" height="24" viewBox="0 0 240 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Left line */}
          <line x1="0" y1="12" x2="88" y2="12" stroke={c} strokeWidth="0.5" strokeOpacity="0.7" />
          {/* Left small ornament */}
          <path d="M90 12 Q94 8 98 12 Q94 16 90 12Z" fill={c} opacity="0.6" />
          {/* Center floral motif */}
          <path d="M112 12 Q116 6 120 12 Q124 6 128 12" stroke={c} strokeWidth="0.8" fill="none" opacity="0.9" />
          <circle cx="120" cy="12" r="3" fill={c} />
          <circle cx="120" cy="12" r="1.5" fill="var(--burg-deep)" />
          {/* Left petal pair */}
          <path d="M106 12 Q110 7 114 12 Q110 17 106 12Z" fill={c} opacity="0.5" />
          {/* Right petal pair */}
          <path d="M126 12 Q130 7 134 12 Q130 17 126 12Z" fill={c} opacity="0.5" />
          {/* Right small ornament */}
          <path d="M142 12 Q146 8 150 12 Q146 16 142 12Z" fill={c} opacity="0.6" />
          {/* Right line */}
          <line x1="152" y1="12" x2="240" y2="12" stroke={c} strokeWidth="0.5" strokeOpacity="0.7" />
          {/* Small diamonds on lines */}
          <rect x="30" y="10.5" width="3" height="3" transform="rotate(45 31.5 12)" fill={c} opacity="0.4" />
          <rect x="205" y="10.5" width="3" height="3" transform="rotate(45 206.5 12)" fill={c} opacity="0.4" />
        </svg>
      </div>
    );
  }

  // Default: "ornate"
  return (
    <div className={`flex items-center justify-center w-full ${className}`} style={{ opacity }}>
      <svg width="280" height="32" viewBox="0 0 280 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Main lines */}
        <line x1="0" y1="16" x2="98" y2="16" stroke={c} strokeWidth="0.5" strokeOpacity="0.6" />
        <line x1="182" y1="16" x2="280" y2="16" stroke={c} strokeWidth="0.5" strokeOpacity="0.6" />
        {/* Secondary lines */}
        <line x1="0" y1="19" x2="88" y2="19" stroke={c} strokeWidth="0.3" strokeOpacity="0.3" />
        <line x1="192" y1="19" x2="280" y2="19" stroke={c} strokeWidth="0.3" strokeOpacity="0.3" />
        {/* Left ornamental cluster */}
        <path d="M100 16 Q106 8 112 16 Q106 24 100 16Z" fill={c} opacity="0.55" />
        {/* Right ornamental cluster */}
        <path d="M168 16 Q174 8 180 16 Q174 24 168 16Z" fill={c} opacity="0.55" />
        {/* Center star/diamond */}
        <path d="M140 6 L143.5 16 L140 26 L136.5 16 Z" fill={c} />
        <path d="M130 16 L140 12.5 L150 16 L140 19.5 Z" fill={c} />
        <circle cx="140" cy="16" r="3.5" fill="var(--burg-deep)" />
        <circle cx="140" cy="16" r="1.8" fill={c} />
        {/* Inner accent lines */}
        <line x1="115" y1="16" x2="134" y2="16" stroke={c} strokeWidth="0.5" strokeOpacity="0.8" />
        <line x1="146" y1="16" x2="165" y2="16" stroke={c} strokeWidth="0.5" strokeOpacity="0.8" />
        {/* Diamond accents */}
        <rect x="54" y="14.5" width="3" height="3" transform="rotate(45 55.5 16)" fill={c} opacity="0.35" />
        <rect x="221" y="14.5" width="3" height="3" transform="rotate(45 222.5 16)" fill={c} opacity="0.35" />
      </svg>
    </div>
  );
}
