"use client";

import { useEffect, useRef } from "react";
import { weddingData } from "@/data/wedding";
import OrnamentalDivider from "./OrnamentalDivider";
import GoldCorners from "./GoldCorners";
import TextileBackground from "./TextileBackground";

function RevealOnScroll({ children, delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}

export default function StorySection() {
  const { story } = weddingData;
  const { timeline, intro, title = "Our Story", subtitle = "How We Got Here" } = story;

  return (
    <TextileBackground id="story">
      <section
        style={{
          paddingTop: "clamp(80px, 14vw, 120px)",
          paddingBottom: "clamp(80px, 14vw, 120px)",
          paddingLeft: "clamp(16px, 5vw, 32px)",
          paddingRight: "clamp(16px, 5vw, 32px)",
        }}
      >
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          {/* Section heading */}
          <RevealOnScroll>
            <div style={{ textAlign: "center", marginBottom: "clamp(48px, 10vw, 72px)" }}>
              <p
                style={{
                  fontFamily: "var(--font-inter), system-ui",
                  fontSize: "9px",
                  letterSpacing: "0.4em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  opacity: 0.85,
                  marginBottom: "12px",
                }}
              >
                {subtitle}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "clamp(36px, 10vw, 56px)",
                  fontWeight: 300,
                  color: "var(--cream)",
                  lineHeight: 1.15,
                  marginBottom: "20px",
                }}
              >
                {title}
              </h2>
              <OrnamentalDivider variant="ornate" color="#C9A35B" opacity={0.6} />
            </div>
          </RevealOnScroll>

          {/* Intro paragraph */}
          {intro && (
            <RevealOnScroll delay={100}>
              <p
                style={{
                  fontFamily: "var(--font-inter), system-ui",
                  fontSize: "clamp(13px, 3.5vw, 15px)",
                  lineHeight: 1.85,
                  color: "var(--cream-muted)",
                  textAlign: "center",
                  marginBottom: "clamp(48px, 10vw, 64px)",
                  fontWeight: 300,
                }}
              >
                {intro}
              </p>
            </RevealOnScroll>
          )}

          {/* Timeline */}
          {timeline && timeline.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "clamp(24px, 6vw, 36px)" }}>
              {timeline.map((item, index) => (
                <RevealOnScroll key={index} delay={index * 120}>
                  <div
                    style={{
                      position: "relative",
                      background: "rgba(61, 13, 19, 0.75)",
                      border: "1px solid rgba(201, 163, 91, 0.38)",
                      borderRadius: "6px",
                      padding: "clamp(24px, 6vw, 36px)",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    <GoldCorners size={22} inset={8} opacity={0.5} />

                    {/* Year */}
                    <span
                      style={{
                        display: "block",
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        fontSize: "clamp(36px, 10vw, 52px)",
                        fontWeight: 300,
                        color: "var(--gold)",
                        lineHeight: 1,
                        marginBottom: "8px",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {item.year}
                    </span>

                    {/* Title */}
                    <h3
                      style={{
                        fontFamily: "var(--font-inter), system-ui",
                        fontSize: "clamp(9px, 2.5vw, 11px)",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "var(--cream)",
                        fontWeight: 500,
                        marginBottom: "clamp(12px, 3vw, 16px)",
                      }}
                    >
                      {item.title}
                    </h3>

                    {/* Thin gold line */}
                    <div
                      style={{
                        width: "40px",
                        height: "0.5px",
                        background: "var(--gold)",
                        opacity: 0.5,
                        marginBottom: "clamp(12px, 3vw, 16px)",
                      }}
                    />

                    {/* Description */}
                    <p
                      style={{
                        fontFamily: "var(--font-inter), system-ui",
                        fontSize: "clamp(13px, 3.5vw, 14px)",
                        lineHeight: 1.8,
                        color: "var(--cream-muted)",
                        fontWeight: 300,
                      }}
                    >
                      {item.text}
                    </p>

                    {/* Optional story image */}
                    {item.image && (
                      <div
                        style={{
                          marginTop: "20px",
                          borderRadius: "4px",
                          overflow: "hidden",
                          border: "1px solid rgba(201,163,91,0.3)",
                          aspectRatio: "4/3",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>
                    )}
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          )}

          <div style={{ marginTop: "clamp(48px, 10vw, 64px)" }}>
            <OrnamentalDivider variant="floral" color="#C9A35B" opacity={0.45} />
          </div>
        </div>
      </section>
    </TextileBackground>
  );
}
