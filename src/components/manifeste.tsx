"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Manifeste() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="histoire"
      className="bg-[#021024] py-48 md:py-72 px-10 md:px-20 flex items-center"
      style={{ position: "relative", zIndex: 10 }}
    >
      <img
        src="/cloud.png"
        alt=""
        style={{
          position: "absolute",
          width: "100%",
          top: "-200px",
          left: 0,
          pointerEvents: "none",
        }}
      />
      <div ref={contentRef} className="max-w-3xl mx-auto text-center opacity-0 w-full">
        <h2
          className="font-[family-name:var(--font-cormorant)] font-light text-[#C1E8FF] leading-none mb-16"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "0.1em" }}
        >
          Au dessus du monde.
        </h2>
        <p
          className="font-[family-name:var(--font-inter)] text-[#7DA0CA] leading-loose"
          style={{ fontSize: "clamp(0.85rem, 1.4vw, 1rem)", letterSpacing: "0.08em", whiteSpace: "pre-line" }}
        >
          {`Il existe des endroits où le bruit s'arrête.
Où l'air devient matière.
Où chaque souffle est une décision.

Altus est né là-haut.`}
        </p>
      </div>
    </section>
  );
}
