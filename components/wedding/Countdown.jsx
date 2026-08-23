"use client";

import { useState, useEffect } from "react";
import { weddingData } from "@/data/wedding";
import OrnamentalDivider from "./OrnamentalDivider";
import TextileBackground from "./TextileBackground";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const targetDate = new Date(
      `${weddingData.wedding.date}T${weddingData.wedding.ceremonyTime || "10:00:00"}`
    );

    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft(null);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const CountdownPanel = ({ value, label }) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "clamp(64px, 21vw, 90px)",
        paddingTop: "clamp(10px, 3vw, 16px)",
        paddingBottom: "clamp(10px, 3vw, 16px)",
        background: "rgba(61, 13, 19, 0.7)",
        border: "1px solid rgba(201, 163, 91, 0.45)",
        borderRadius: "4px",
        backdropFilter: "blur(4px)",
        gap: "4px",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(26px, 7vw, 40px)",
          fontWeight: 300,
          color: "var(--cream)",
          lineHeight: 1,
          letterSpacing: "0.02em",
        }}
      >
        {String(value).padStart(2, "0")}
      </span>
      <span
        style={{
          fontFamily: "var(--font-inter), system-ui",
          fontSize: "clamp(7px, 1.8vw, 9px)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--gold-muted)",
          lineHeight: 1,
        }}
      >
        {label}
      </span>
    </div>
  );

  if (!isClient) {
    return (
      <div style={{ minHeight: 160, backgroundColor: "var(--burg-deep)" }} />
    );
  }

  return (
    <TextileBackground>
      <section
        className="fade-up"
        style={{
          paddingTop: "clamp(60px, 10vw, 96px)",
          paddingBottom: "clamp(60px, 10vw, 96px)",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          textAlign: "center",
        }}
      >
        {/* Label */}
        <p
          style={{
            fontFamily: "var(--font-inter), system-ui",
            fontSize: "9px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--gold)",
            opacity: 0.8,
            marginBottom: "28px",
          }}
        >
          Counting Down To The Celebration
        </p>

        {timeLeft ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "stretch",
              gap: "clamp(8px, 2.5vw, 16px)",
              flexWrap: "nowrap",
            }}
          >
            <CountdownPanel value={timeLeft.days} label="Days" />
            <CountdownPanel value={timeLeft.hours} label="Hours" />
            <CountdownPanel value={timeLeft.minutes} label="Mins" />
            <CountdownPanel value={timeLeft.seconds} label="Secs" />
          </div>
        ) : (
          <div
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(28px, 7vw, 44px)",
              color: "var(--gold)",
              letterSpacing: "0.15em",
              animation: "pulseGlow 2s ease-in-out infinite",
            }}
          >
            Today Is The Day
          </div>
        )}

        <OrnamentalDivider variant="floral" color="#C9A35B" opacity={0.5} className="mt-10 max-w-[260px] mx-auto" />
      </section>
    </TextileBackground>
  );
}
