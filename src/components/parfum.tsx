"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const notes = [
  {
    label: "Notes de tête",
    titre: "Eau de source alpine",
    description: "Fraîcheur cristalline des glaciers.",
  },
  {
    label: "Notes de cœur",
    titre: "Bois noir, pierre humide",
    description: "La profondeur de la roche.",
  },
  {
    label: "Notes de fond",
    titre: "Musc glacial, ambre sombre",
    description: "La mémoire de la montagne.",
  },
];

export default function Parfum() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="parfum" style={{ background: "#000000" }}>
      <div
        ref={sectionRef}
        style={{
          padding: "120px 8%",
          display: "flex",
          gap: "80px",
          alignItems: "center",
          opacity: 0,
        }}
      >
        {/* Colonne gauche */}
        <div style={{ flex: 1 }}>
          <img
            src="/altus.jpg"
            alt="Altus — Le Parfum"
            style={{
              width: "100%",
              height: "600px",
              objectFit: "cover",
              borderRadius: "4px",
              display: "block",
            }}
          />
        </div>

        {/* Colonne droite */}
        <div style={{ flex: 1 }}>
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.75rem",
            letterSpacing: "0.4em",
            color: "#5483B3",
            textTransform: "uppercase",
            marginBottom: "24px",
          }}>
            Le Parfum
          </p>

          <h2 style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 300,
            fontSize: "3rem",
            color: "#C1E8FF",
            marginBottom: "48px",
            lineHeight: 1.2,
          }}>
            Une fragrance taillée dans la roche.
          </h2>

          {/* Notes */}
          <div>
            {notes.map((note, i) => (
              <div key={note.label}>
                {i > 0 && (
                  <div style={{ height: "1px", background: "#5483B3", opacity: 0.3 }} />
                )}
                <div style={{ padding: "24px 0" }}>
                  <p style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.3em",
                    color: "#5483B3",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                  }}>
                    {note.label}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-cormorant)",
                    fontWeight: 300,
                    fontSize: "1.5rem",
                    color: "#C1E8FF",
                    lineHeight: 1.2,
                    marginBottom: 0,
                  }}>
                    {note.titre}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.9rem",
                    color: "#7DA0CA",
                    marginTop: "6px",
                    lineHeight: 1.6,
                  }}>
                    {note.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
