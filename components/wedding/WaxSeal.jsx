/**
 * WaxSeal — Realistic CSS+SVG wax seal with dynamic initials
 */

function getInitials(brideName, groomName) {
  const b = brideName ? brideName.trim()[0].toUpperCase() : "?";
  const g = groomName ? groomName.trim()[0].toUpperCase() : "?";
  return { bride: b, groom: g };
}

export default function WaxSeal({
  brideName = "Ayesha",
  groomName = "Ahmed",
  size = 90,
  animating = false,
  style = {},
  className = "",
}) {
  const { bride, groom } = getInitials(brideName, groomName);
  const r = size / 2;

  return (
    <div
      className={`relative flex-shrink-0 ${animating ? "" : ""} ${className}`}
      style={{
        width: size,
        height: size,
        ...style,
      }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: "drop-shadow(0px 4px 12px rgba(0,0,0,0.45)) drop-shadow(0px 2px 4px rgba(0,0,0,0.3))",
        }}
      >
        {/* Wax base — slightly irregular circle for authenticity */}
        <defs>
          <radialGradient id="waxGrad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#8B1C26" />
            <stop offset="40%" stopColor="#5A171E" />
            <stop offset="100%" stopColor="#3D0D13" />
          </radialGradient>
          <radialGradient id="waxHighlight" cx="30%" cy="28%" r="50%">
            <stop offset="0%" stopColor="#C0404E" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#C0404E" stopOpacity="0" />
          </radialGradient>
          <filter id="waxRough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        {/* Main wax circle */}
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="url(#waxGrad)"
          filter="url(#waxRough)"
        />

        {/* Highlight reflection — makes it look 3D */}
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="url(#waxHighlight)"
        />

        {/* Outer embossed ring */}
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke="#C9A35B"
          strokeWidth="0.8"
          strokeOpacity="0.6"
          fill="none"
        />

        {/* Second inner ring */}
        <circle
          cx="50"
          cy="50"
          r="36"
          stroke="#C9A35B"
          strokeWidth="0.5"
          strokeOpacity="0.45"
          fill="none"
        />

        {/* Initials */}
        <text
          x="50"
          y="43"
          textAnchor="middle"
          fontFamily="var(--font-cormorant), Georgia, serif"
          fontSize="15"
          fontWeight="400"
          fill="#C9A35B"
          fillOpacity="0.9"
          letterSpacing="1"
        >
          {bride}
        </text>

        {/* Ampersand */}
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fontFamily="var(--font-cormorant), Georgia, serif"
          fontSize="9"
          fill="#C9A35B"
          fillOpacity="0.65"
          fontStyle="italic"
        >
          &amp;
        </text>

        {/* Groom initial */}
        <text
          x="50"
          y="66"
          textAnchor="middle"
          fontFamily="var(--font-cormorant), Georgia, serif"
          fontSize="15"
          fontWeight="400"
          fill="#C9A35B"
          fillOpacity="0.9"
          letterSpacing="1"
        >
          {groom}
        </text>

        {/* Top specular highlight — white glint */}
        <ellipse
          cx="38"
          cy="32"
          rx="10"
          ry="6"
          fill="white"
          fillOpacity="0.08"
          transform="rotate(-20 38 32)"
        />
      </svg>
    </div>
  );
}
