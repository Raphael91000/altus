"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imgRef.current,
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
      id="acquerir"
      style={{
        background: "#000000",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 8%",
        gap: "80px",
      }}
    >
      {/* Colonne gauche */}
      <div
        ref={textRef}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          opacity: 0,
        }}
      >
        <p style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.75rem",
          letterSpacing: "0.4em",
          color: "#5483B3",
          textTransform: "uppercase",
          marginBottom: "24px",
        }}>
          Édition limitée
        </p>

        <h2 style={{
          fontFamily: "var(--font-cormorant)",
          fontWeight: 300,
          fontSize: "4.5rem",
          color: "#C1E8FF",
          marginBottom: "16px",
          letterSpacing: "0.05em",
          lineHeight: 1,
        }}>
          Prêt à vous élever&nbsp;?
        </h2>

        <p style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.95rem",
          color: "#7DA0CA",
          letterSpacing: "0.2em",
          marginBottom: "48px",
        }}>
          200 flacons numérotés.
        </p>

        <div>
          <a
            href="#"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "0.8rem",
              letterSpacing: "0.4em",
              color: "#C1E8FF",
              textDecoration: "none",
              textTransform: "uppercase",
              padding: "18px 56px",
              border: "1px solid #5483B3",
              background: hovered ? "#052659" : "transparent",
              borderRadius: "2px",
              transition: "all 0.3s ease",
              display: "inline-block",
            }}
          >
            Acquérir Altus →
          </a>

          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.7rem",
            color: "#5483B3",
            letterSpacing: "0.2em",
            marginTop: "24px",
          }}>
            Livraison mondiale — Emballage premium — Gravure offerte
          </p>
        </div>
      </div>

      {/* Colonne droite */}
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <img
          ref={imgRef}
          src="/pk.jpg"
          alt="Altus — Acquérir"
          style={{
            width: "100%",
            height: "70vh",
            objectFit: "cover",
            objectPosition: "center",
            borderRadius: "2px",
            opacity: 0,
            display: "block",
          }}
        />
      </div>
    </section>
  );
}
