"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setVisible(currentY < lastY || currentY < 50);
      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  return (
    <nav
      className="fixed top-4 z-50"
      style={{
        left: "50%",
        opacity: visible ? 1 : 0,
        transform: `translateX(-50%) translateY(${visible ? "0" : "-1rem"})`,
        transition: "opacity 0.3s ease, transform 0.3s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        className="flex items-center justify-center rounded-full"
        style={{
          background: "rgba(8, 8, 8, 0.55)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(193, 232, 255, 0.08)",
          gap: "2.5rem",
          padding: "1.1rem 3rem",
        }}
      >
        <a
          href="#"
          className="text-[#C1E8FF]/60 hover:text-[#C1E8FF] transition-colors font-[family-name:var(--font-inter)] tracking-[0.25em] uppercase"
          style={{ fontSize: "0.7rem" }}
        >
          Accueil
        </a>
        <a
          href="#parfum"
          className="text-[#C1E8FF]/60 hover:text-[#C1E8FF] transition-colors font-[family-name:var(--font-inter)] tracking-[0.25em] uppercase"
          style={{ fontSize: "0.7rem" }}
        >
          Le Parfum
        </a>
        <a
          href="#histoire"
          className="text-[#C1E8FF]/60 hover:text-[#C1E8FF] transition-colors font-[family-name:var(--font-inter)] tracking-[0.25em] uppercase"
          style={{ fontSize: "0.7rem" }}
        >
          L&apos;Histoire
        </a>
        <a
          href="#acquerir"
          className="text-[#C1E8FF]/60 hover:text-[#C1E8FF] transition-colors font-[family-name:var(--font-inter)] tracking-[0.25em] uppercase"
          style={{ fontSize: "0.7rem" }}
        >
          Acquérir
        </a>
      </div>
    </nav>
  );
}
