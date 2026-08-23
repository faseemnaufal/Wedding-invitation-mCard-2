import { weddingData } from "@/data/wedding";
import OrnamentalDivider from "./OrnamentalDivider";
import GoldCorners from "./GoldCorners";

export default function Hero() {
  const dateObj = new Date(weddingData.wedding.date);
  const formattedDate = dateObj
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();

  return (
    <section className="relative w-full flex items-end justify-center overflow-hidden pb-16"
      style={{ minHeight: "100svh" }}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={weddingData.media.mainPhoto}
          alt={`${weddingData.bride.name} and ${weddingData.groom.name}`}
          className="w-full h-full object-cover"
          style={{ animation: "scaleIn 20s ease-out forwards" }}
        />
        {/* Multi-layer gradient overlay for readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(75,17,24,0.55) 0%, rgba(75,17,24,0.2) 30%, rgba(75,17,24,0.1) 50%, rgba(75,17,24,0.65) 75%, rgba(33,23,20,0.92) 100%)",
          }}
        />
        {/* Burgundy vignette sides */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(75,17,24,0.4) 100%)",
          }}
        />
      </div>

      {/* Decorative gold frame overlay */}
      <div className="absolute inset-4 sm:inset-6 pointer-events-none z-10">
        <GoldCorners size={32} inset={0} opacity={0.55} />
        {/* Top horizontal gold line */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: "10%",
            right: "10%",
            height: "0.5px",
            background: "linear-gradient(to right, transparent, rgba(201,163,91,0.5), rgba(201,163,91,0.5), transparent)",
          }}
        />
        {/* Bottom horizontal gold line */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            left: "10%",
            right: "10%",
            height: "0.5px",
            background: "linear-gradient(to right, transparent, rgba(201,163,91,0.4), rgba(201,163,91,0.4), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative z-20 w-full px-6 flex flex-col items-center text-center fade-up"
        style={{ color: "var(--cream)" }}
      >
        {/* Thin vertical line above */}
        <div
          style={{
            width: "0.5px",
            height: "48px",
            background: "linear-gradient(to bottom, transparent, rgba(201,163,91,0.7))",
            marginBottom: "20px",
          }}
        />

        {/* Label */}
        <p
          style={{
            fontFamily: "var(--font-inter), system-ui",
            fontSize: "9px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--gold)",
            opacity: 0.9,
            marginBottom: "20px",
          }}
        >
          The Wedding Of
        </p>

        {/* Bride name — script font */}
        <h1
          style={{
            fontFamily: "var(--font-script), cursive",
            fontSize: "clamp(52px, 15vw, 88px)",
            color: "var(--cream)",
            lineHeight: 1.1,
            marginBottom: "8px",
          }}
        >
          {weddingData.bride.name}
        </h1>

        {/* Ampersand */}
        <OrnamentalDivider variant="simple" color="#C9A35B" opacity={0.7} className="my-3 max-w-[160px] mx-auto" />

        {/* Groom name — script font */}
        <h2
          style={{
            fontFamily: "var(--font-script), cursive",
            fontSize: "clamp(52px, 15vw, 88px)",
            color: "var(--cream)",
            lineHeight: 1.1,
            marginBottom: "28px",
          }}
        >
          {weddingData.groom.name}
        </h2>

        {/* Gold ornamental divider */}
        <OrnamentalDivider variant="floral" color="#C9A35B" opacity={0.65} className="mb-6 max-w-[240px] mx-auto" />

        {/* Date */}
        <p
          style={{
            fontFamily: "var(--font-inter), system-ui",
            fontSize: "9px",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "var(--cream-muted)",
          }}
        >
          {formattedDate}
        </p>

        {/* Venue */}
        <p
          style={{
            fontFamily: "var(--font-inter), system-ui",
            fontSize: "8px",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--gold-muted)",
            marginTop: "6px",
          }}
        >
          {weddingData.wedding.venueName} · {weddingData.wedding.venueAddress}
        </p>
      </div>
    </section>
  );
}
