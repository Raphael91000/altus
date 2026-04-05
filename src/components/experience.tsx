"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          delay: 0.15,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="histoire"
      style={{
        height: "100vh",
        backgroundImage: "url('/sky.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)",
      }} />

      {/* Contenu */}
      <div style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}>
        <p style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.75rem",
          letterSpacing: "0.4em",
          color: "#7DA0CA",
          textTransform: "uppercase",
          marginBottom: "32px",
        }}>
          L&apos;Expérience
        </p>

        <h2
          ref={titleRef}
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 300,
            fontSize: "6rem",
            color: "#C1E8FF",
            marginBottom: "24px",
            lineHeight: 1,
            letterSpacing: "0.05em",
            opacity: 0,
          }}
        >
          Portez l&apos;altitude.
        </h2>

        <p
          ref={textRef}
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "1.1rem",
            color: "#AEC3B0",
            lineHeight: 2,
            marginBottom: "48px",
            opacity: 0,
          }}
        >
          Chaque spray est une ascension.<br />
          Une invitation à s&apos;élever au dessus du bruit.
        </p>

        <a
          href="#acquerir"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.85rem",
            letterSpacing: "0.3em",
            color: "#C1E8FF",
            textDecoration: "none",
            textTransform: "uppercase",
            padding: "16px 40px",
            border: `1px solid ${hovered ? "rgba(193,232,255,0.9)" : "rgba(125,160,202,0.4)"}`,
            background: hovered ? "rgba(193,232,255,0.08)" : "transparent",
            borderRadius: "999px",
            boxShadow: hovered ? "0 0 32px rgba(193,232,255,0.12)" : "none",
            transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
            display: "inline-block",
          }}
        >
          Acquérir Altus →
        </a>
      </div>
    </section>
  );
}
