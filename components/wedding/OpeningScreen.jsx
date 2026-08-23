"use client";

import { useState, useEffect } from "react";
import { weddingData } from "@/data/wedding";
import WaxSeal from "./WaxSeal";

// Botanical SVG decorations
function BotanicalTopRight() {
  return (
    <svg
      viewBox="0 0 220 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute top-0 right-0 w-[200px] sm:w-[240px] pointer-events-none"
      style={{ transform: "translate(25%, -10%)" }}
      aria-hidden="true"
    >
      {/* Main flower center */}
      <circle cx="160" cy="80" r="18" fill="#5A171E" opacity="0.85" />
      <circle cx="160" cy="80" r="10" fill="#4B1118" opacity="0.9" />
      <circle cx="160" cy="80" r="4" fill="#C9A35B" opacity="0.6" />
      {/* Large petals */}
      {[0,45,90,135,180,225,270,315].map((deg, i) => (
        <ellipse
          key={i}
          cx={160 + Math.cos((deg * Math.PI) / 180) * 26}
          cy={80 + Math.sin((deg * Math.PI) / 180) * 26}
          rx="10"
          ry="6"
          fill="#5A171E"
          opacity="0.75"
          transform={`rotate(${deg} ${160 + Math.cos((deg * Math.PI) / 180) * 26} ${80 + Math.sin((deg * Math.PI) / 180) * 26})`}
        />
      ))}
      {/* Small accent petals */}
      {[22,67,112,157,202,247,292,337].map((deg, i) => (
        <ellipse
          key={i}
          cx={160 + Math.cos((deg * Math.PI) / 180) * 38}
          cy={80 + Math.sin((deg * Math.PI) / 180) * 38}
          rx="6"
          ry="3.5"
          fill="#641D22"
          opacity="0.55"
          transform={`rotate(${deg} ${160 + Math.cos((deg * Math.PI) / 180) * 38} ${80 + Math.sin((deg * Math.PI) / 180) * 38})`}
        />
      ))}
      {/* Branches */}
      <path d="M160 98 Q140 140 110 180" stroke="#3D1A10" strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M140 130 Q120 125 105 115" stroke="#3D1A10" strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M130 155 Q108 148 95 135" stroke="#3D1A10" strokeWidth="1.2" fill="none" opacity="0.5" />
      {/* Leaves along main branch */}
      <ellipse cx="135" cy="122" rx="12" ry="6" fill="#4B1118" opacity="0.5" transform="rotate(-30 135 122)" />
      <ellipse cx="118" cy="148" rx="14" ry="6" fill="#5A171E" opacity="0.45" transform="rotate(-50 118 148)" />
      <ellipse cx="108" cy="170" rx="10" ry="5" fill="#4B1118" opacity="0.4" transform="rotate(-65 108 170)" />
      {/* Small berries */}
      <circle cx="102" cy="116" r="4" fill="#641D22" opacity="0.65" />
      <circle cx="95" cy="112" r="3" fill="#5A171E" opacity="0.55" />
      <circle cx="99" cy="107" r="2.5" fill="#641D22" opacity="0.5" />
      <circle cx="92" cy="138" r="3.5" fill="#4B1118" opacity="0.6" />
      {/* Thin decorative branches top */}
      <path d="M160 62 Q170 40 185 20" stroke="#3D1A10" strokeWidth="1.2" fill="none" opacity="0.5" />
      <path d="M170 55 Q185 45 200 48" stroke="#3D1A10" strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M175 42 Q192 32 205 28" stroke="#3D1A10" strokeWidth="0.8" fill="none" opacity="0.35" />
      {/* Small flower bud top */}
      <circle cx="185" cy="20" r="6" fill="#5A171E" opacity="0.6" />
      <circle cx="185" cy="20" r="3" fill="#4B1118" opacity="0.7" />
      {/* Decorative small leaves at top right */}
      <ellipse cx="200" cy="48" rx="7" ry="3.5" fill="#4B1118" opacity="0.45" transform="rotate(20 200 48)" />
      <ellipse cx="206" cy="29" rx="6" ry="3" fill="#5A171E" opacity="0.4" transform="rotate(10 206 29)" />
    </svg>
  );
}

function BotanicalBottomLeft() {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute bottom-0 left-0 w-[180px] sm:w-[220px] pointer-events-none"
      style={{ transform: "translate(-20%, 15%)" }}
      aria-hidden="true"
    >
      {/* Main branch from bottom-left */}
      <path d="M30 260 Q60 210 90 170 Q120 130 150 90" stroke="#3D1A10" strokeWidth="2.5" fill="none" opacity="0.7" />
      {/* Side branches */}
      <path d="M55 225 Q40 210 28 200" stroke="#3D1A10" strokeWidth="1.5" fill="none" opacity="0.55" />
      <path d="M75 195 Q55 182 42 175" stroke="#3D1A10" strokeWidth="1.3" fill="none" opacity="0.5" />
      <path d="M100 162 Q80 148 68 140" stroke="#3D1A10" strokeWidth="1.2" fill="none" opacity="0.45" />
      <path d="M120 138 Q135 120 145 105" stroke="#3D1A10" strokeWidth="1" fill="none" opacity="0.4" />
      {/* Leaves */}
      <ellipse cx="42" cy="208" rx="13" ry="6" fill="#5A171E" opacity="0.5" transform="rotate(40 42 208)" />
      <ellipse cx="48" cy="182" rx="15" ry="6.5" fill="#4B1118" opacity="0.48" transform="rotate(55 48 182)" />
      <ellipse cx="74" cy="148" rx="13" ry="5.5" fill="#5A171E" opacity="0.45" transform="rotate(40 74 148)" />
      <ellipse cx="130" cy="118" rx="11" ry="5" fill="#4B1118" opacity="0.42" transform="rotate(30 130 118)" />
      {/* Small second flower */}
      <circle cx="150" cy="90" r="14" fill="#5A171E" opacity="0.8" />
      <circle cx="150" cy="90" r="8" fill="#4B1118" opacity="0.85" />
      <circle cx="150" cy="90" r="3.5" fill="#C9A35B" opacity="0.5" />
      {[0,60,120,180,240,300].map((deg, i) => (
        <ellipse
          key={i}
          cx={150 + Math.cos((deg * Math.PI) / 180) * 19}
          cy={90 + Math.sin((deg * Math.PI) / 180) * 19}
          rx="8"
          ry="4.5"
          fill="#641D22"
          opacity="0.65"
          transform={`rotate(${deg} ${150 + Math.cos((deg * Math.PI) / 180) * 19} ${90 + Math.sin((deg * Math.PI) / 180) * 19})`}
        />
      ))}
      {/* Berries */}
      <circle cx="28" cy="200" r="4" fill="#641D22" opacity="0.6" />
      <circle cx="22" cy="196" r="3" fill="#5A171E" opacity="0.5" />
      <circle cx="68" cy="140" r="3.5" fill="#641D22" opacity="0.55" />
      <circle cx="62" cy="135" r="2.5" fill="#5A171E" opacity="0.5" />
      {/* Thin accent branches */}
      <path d="M90 170 Q76 160 65 160" stroke="#3D1A10" strokeWidth="0.9" fill="none" opacity="0.4" />
      <path d="M108 150 Q98 138 88 140" stroke="#3D1A10" strokeWidth="0.8" fill="none" opacity="0.35" />
    </svg>
  );
}

function BotanicalBottomRight() {
  return (
    <svg
      viewBox="0 0 140 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute bottom-0 right-0 w-[120px] sm:w-[150px] pointer-events-none"
      style={{ transform: "translate(15%, 18%)" }}
      aria-hidden="true"
    >
      <path d="M140 160 Q110 130 80 100 Q60 78 50 50" stroke="#3D1A10" strokeWidth="2" fill="none" opacity="0.55" />
      <path d="M120 145 Q130 128 138 120" stroke="#3D1A10" strokeWidth="1.2" fill="none" opacity="0.4" />
      <ellipse cx="130" cy="130" rx="11" ry="5" fill="#5A171E" opacity="0.4" transform="rotate(-40 130 130)" />
      <ellipse cx="95" cy="105" rx="12" ry="5" fill="#4B1118" opacity="0.38" transform="rotate(-55 95 105)" />
      <ellipse cx="65" cy="75" rx="10" ry="4.5" fill="#5A171E" opacity="0.36" transform="rotate(-40 65 75)" />
      <circle cx="50" cy="50" r="10" fill="#5A171E" opacity="0.65" />
      <circle cx="50" cy="50" r="5" fill="#4B1118" opacity="0.75" />
      {[0,72,144,216,288].map((deg, i) => (
        <ellipse
          key={i}
          cx={50 + Math.cos((deg * Math.PI) / 180) * 14}
          cy={50 + Math.sin((deg * Math.PI) / 180) * 14}
          rx="6"
          ry="3.5"
          fill="#641D22"
          opacity="0.55"
          transform={`rotate(${deg} ${50 + Math.cos((deg * Math.PI) / 180) * 14} ${50 + Math.sin((deg * Math.PI) / 180) * 14})`}
        />
      ))}
    </svg>
  );
}

export default function OpeningScreen({ onOpen }) {
  const { opening, bride, groom } = weddingData;
  const [stage, setStage] = useState("idle"); 
  // stages: idle → btn-fade → env-expand → seal-fade → flap-open → card-rise → done

  const handleOpen = () => {
    if (stage !== "idle") return;

    // Stage 1: button fades
    setStage("btn-fade");

    setTimeout(() => {
      // Stage 2: envelope expands
      setStage("env-expand");
    }, 250);

    setTimeout(() => {
      // Stage 3: seal fades
      setStage("seal-fade");
    }, 500);

    setTimeout(() => {
      // Stage 4: flap opens
      setStage("flap-open");
    }, 800);

    setTimeout(() => {
      // Stage 5: card rises
      setStage("card-rise");
    }, 1300);

    setTimeout(() => {
      // Stage 6: transition to main
      setStage("done");
      onOpen();
    }, 1900);
  };

  const isOpening = stage !== "idle";

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: "var(--paper)",
        opacity: stage === "done" ? 0 : 1,
        transition: stage === "done" ? "opacity 0.6s ease-out" : "none",
        pointerEvents: stage === "done" ? "none" : "auto",
      }}
    >
      {/* Botanical Decorations */}
      <BotanicalTopRight />
      <BotanicalBottomLeft />
      <BotanicalBottomRight />

      {/* Very subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(55,30,15,0.18) 100%)",
        }}
      />

      {/* Content area — vertical flex */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6 py-8 gap-8"
        style={{ maxWidth: 480 }}>

        {/* TAP TO OPEN button */}
        <button
          onClick={handleOpen}
          disabled={isOpening}
          className="pulse-glow"
          style={{
            opacity: stage === "btn-fade" || isOpening ? 0 : 1,
            transition: "opacity 0.3s ease-out",
            pointerEvents: isOpening ? "none" : "auto",
          }}
          aria-label="Open the wedding invitation"
          id="open-invitation-btn"
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "10px 28px",
              borderRadius: 9999,
              background: "rgba(232, 221, 197, 0.9)",
              border: "1px solid rgba(169, 135, 77, 0.5)",
              color: "#5A171E",
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "9px",
              fontWeight: 500,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              boxShadow: "0 2px 12px rgba(90,23,30,0.12), inset 0 1px 0 rgba(255,255,255,0.4)",
            }}
          >
            {opening.buttonText || "TAP HERE TO OPEN"}
          </span>
        </button>

        {/* ENVELOPE */}
        <div
          className="envelope-container relative w-full flex justify-center"
          style={{ flex: "0 0 auto" }}
        >
          <div
            className="relative"
            style={{
              width: "min(82vw, 360px)",
              transform:
                stage === "env-expand" || stage === "seal-fade" || stage === "flap-open" || stage === "card-rise"
                  ? "scale(1.04)"
                  : "scale(1)",
              transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {/* Envelope shadow */}
            <div
              style={{
                position: "absolute",
                bottom: "-18px",
                left: "8%",
                right: "8%",
                height: "30px",
                borderRadius: "50%",
                background: "rgba(55,25,10,0.35)",
                filter: "blur(10px)",
                transform:
                  stage === "env-expand" || stage === "flap-open"
                    ? "scaleX(1.06) translateY(4px)"
                    : "scaleX(1)",
                transition: "transform 0.5s ease-out",
              }}
            />

            {/* ENVELOPE BODY */}
            <div
              style={{
                background: "linear-gradient(160deg, #4F5B3C 0%, #414B31 40%, #333D26 100%)",
                borderRadius: "6px",
                overflow: "hidden",
                boxShadow:
                  "inset 0 -3px 8px rgba(0,0,0,0.25), inset 0 1px 2px rgba(255,255,255,0.06), 0 8px 28px rgba(33,23,20,0.5)",
                position: "relative",
              }}
            >
              {/* Envelope texture lines */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)",
                  pointerEvents: "none",
                }}
              />

              {/* FLAP (top triangle) */}
              <div
                className={`envelope-flap ${stage === "flap-open" || stage === "card-rise" ? "opening" : ""}`}
                style={{
                  position: "relative",
                  height: "min(18vw, 80px)",
                  overflow: "hidden",
                }}
              >
                {/* Triangle flap shape */}
                <svg
                  viewBox="0 0 100 50"
                  preserveAspectRatio="none"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <defs>
                    <linearGradient id="flapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#4F5B3C" />
                      <stop offset="100%" stopColor="#3A4429" />
                    </linearGradient>
                  </defs>
                  {/* Triangle pointing down */}
                  <polygon points="0,0 100,0 50,100" fill="url(#flapGrad)" />
                  {/* Gold edge accent */}
                  <polyline
                    points="0,0 50,100 100,0"
                    fill="none"
                    stroke="#C9A35B"
                    strokeWidth="0.8"
                    strokeOpacity="0.35"
                  />
                </svg>
              </div>

              {/* ENVELOPE BODY (below flap) */}
              <div
                style={{
                  padding: "16px 20px 24px",
                  minHeight: "min(30vw, 140px)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  position: "relative",
                }}
              >
                {/* Envelope decorative lines */}
                <svg
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                  }}
                  viewBox="0 0 300 140"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  {/* Bottom-left triangle fold */}
                  <polyline
                    points="0,140 150,70 300,140"
                    stroke="#C9A35B"
                    strokeWidth="0.6"
                    strokeOpacity="0.25"
                  />
                  {/* Gold border */}
                  <rect
                    x="8"
                    y="4"
                    width="284"
                    height="130"
                    stroke="#C9A35B"
                    strokeWidth="0.5"
                    strokeOpacity="0.2"
                    rx="2"
                    fill="none"
                  />
                </svg>

                {/* Couple name on envelope */}
                <div
                  style={{
                    textAlign: "center",
                    position: "relative",
                    zIndex: 1,
                    marginBottom: "8px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                      fontSize: "8px",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      color: "#C9A35B",
                      opacity: 0.75,
                      marginBottom: "4px",
                    }}
                  >
                    {opening.envelopeText || "The Wedding of"}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-script), cursive",
                      fontSize: "clamp(18px, 5vw, 24px)",
                      color: "#E8DDC5",
                      opacity: 0.9,
                      lineHeight: 1.3,
                    }}
                  >
                    {bride.name} &amp; {groom.name}
                  </p>
                </div>

                {/* WAX SEAL — centered at flap junction */}
                {opening.waxSeal?.enabled && (
                  <div
                    style={{
                      opacity: stage === "seal-fade" || stage === "flap-open" || stage === "card-rise" ? 0 : 1,
                      transform:
                        stage === "seal-fade" ? "scale(0.75) translateY(-12px)" : "scale(1) translateY(0)",
                      transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
                      position: "absolute",
                      top: "-40px",
                      left: "50%",
                      transform: `translateX(-50%) ${stage === "seal-fade" ? "translateY(-12px) scale(0.75)" : "translateY(0) scale(1)"}`,
                    }}
                  >
                    <WaxSeal brideName={bride.name} groomName={groom.name} size={80} />
                  </div>
                )}
              </div>
            </div>

            {/* Invitation card rising from inside */}
            {(stage === "card-rise" || stage === "done") && (
              <div
                style={{
                  position: "absolute",
                  top: "8px",
                  left: "4%",
                  right: "4%",
                  borderRadius: "4px",
                  background: "linear-gradient(160deg, #F0E6CE, #E8DDC5)",
                  boxShadow: "0 -4px 20px rgba(201,163,91,0.15), 0 4px 12px rgba(0,0,0,0.2)",
                  padding: "20px",
                  textAlign: "center",
                  animation: "cardRise 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
                  zIndex: 2,
                }}
              >
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "7px", letterSpacing: "0.3em", color: "#5A171E", opacity: 0.7, marginBottom: 4 }}>
                  YOU ARE INVITED
                </p>
                <p style={{ fontFamily: "var(--font-script), cursive", fontSize: "20px", color: "#5A171E" }}>
                  {bride.name} &amp; {groom.name}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Small date hint below envelope */}
        <p
          style={{
            fontFamily: "var(--font-inter), system-ui",
            fontSize: "8px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#8A6E3E",
            opacity: isOpening ? 0 : 0.8,
            transition: "opacity 0.3s ease-out",
          }}
        >
          {new Date(weddingData.wedding.date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          }).toUpperCase()}
        </p>
      </div>
    </div>
  );
}
