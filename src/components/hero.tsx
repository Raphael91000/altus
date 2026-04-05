"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".story-wrapper",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      // PHASE 1 : gauche + droite montent dans la scene
      tl.to(".gauche", { bottom: "0vh", duration: 0.35 }, 0);
      tl.to(".droite", { bottom: "0vh", duration: 0.35 }, 0.05);

      // PHASE 2 : texte disparaît + scene + cloud montent ensemble
      tl.to(".title-altus",    { y: -100, opacity: 0, duration: 0.2 }, 0.35);
      tl.to(".subtitle-altus", { y: -80,  opacity: 0, duration: 0.2 }, 0.35);
      tl.to(".scene",          { y: "-55vh", duration: 0.35 }, 0.4);
      tl.to(".cloud",          { bottom: "35vh", duration: 0.35 }, 0.4);

      // PHASE 3 : texte manifeste apparaît tôt
      tl.to(".title-manifeste", { opacity: 1, y: 0, duration: 0.2 }, 0.55);
      tl.to(".text-manifeste",  { opacity: 1, y: 0, duration: 0.2 }, 0.62);
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="story-wrapper" style={{ position: "relative", height: "500vh" }}>
      <div
        className="story-sticky"
        style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", backgroundImage: "url('/back.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        {/* Scene : gauche + droite + center bougent ensemble */}
        <div
          className="scene"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* gauche.png */}
          <img
            src="/gauche.png"
            alt=""
            className="gauche"
            style={{
              position: "absolute",
              height: "80vh",
              width: "60vw",
              bottom: "-80vh",
              left: 0,
              zIndex: 2,
              objectFit: "contain",
              objectPosition: "bottom left",
            }}
          />

          {/* droite.png */}
          <img
            src="/droite.png"
            alt=""
            className="droite"
            style={{
              position: "absolute",
              height: "80vh",
              width: "60vw",
              bottom: "-80vh",
              right: 0,
              zIndex: 2,
              objectFit: "contain",
              objectPosition: "bottom right",
            }}
          />

          {/* center.png */}
          <div
            className="center"
            style={{
              position: "absolute",
              height: "135vh",
              bottom: "-35vh",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 4,
            }}
          >
            <img
              src="/center.png"
              alt="Altus — Flacon"
              style={{ height: "100%", objectFit: "contain", display: "block" }}
            />
          </div>
        </div>

        {/* cloud.png — monte depuis le bas et pousse la scene */}
        <img
          src="/cloud.png"
          alt=""
          className="cloud"
          style={{
            position: "absolute",
            width: "100%",
            height: "55vh",
            objectFit: "cover",
            objectPosition: "top",
            bottom: "-20vh",
            left: 0,
            zIndex: 5,
            pointerEvents: "none",
          }}
        />

        {/* ALTUS + sous-titre + CTA */}
        <div
          style={{
            position: "absolute",
            top: "14%",
            width: "100%",
            textAlign: "center",
            zIndex: 6,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          <div className="title-altus">
            <h1 style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 300,
              color: "#C1E8FF",
              lineHeight: 1,
              textTransform: "uppercase",
              fontSize: "clamp(2.5rem, 8vw, 8rem)",
              letterSpacing: "0.8em",
              margin: 0,
            }}>
              Altus
            </h1>
          </div>

          <div className="subtitle-altus">
            <p style={{
              fontFamily: "var(--font-inter)",
              color: "#7DA0CA",
              textTransform: "uppercase",
              fontSize: "clamp(0.6rem, 1.2vw, 0.8rem)",
              letterSpacing: "0.45em",
              margin: 0,
            }}>
              Né des sommets.&nbsp;&nbsp;Fait pour les rares.
            </p>
          </div>

        </div>

        {/* Titre manifeste */}
        <div
          className="title-manifeste"
          style={{
            position: "absolute",
            top: "68%",
            width: "100%",
            textAlign: "center",
            zIndex: 7,
            opacity: 0,
            transform: "translateY(20px)",
          }}
        >
          <h2 style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 300,
            color: "#C1E8FF",
            fontSize: "clamp(1.8rem, 4vw, 3.5rem)",
            letterSpacing: "0.1em",
          }}>
            Au dessus du monde.
          </h2>
        </div>

        {/* Texte manifeste */}
        <div
          className="text-manifeste"
          style={{
            position: "absolute",
            top: "80%",
            width: "60%",
            left: "20%",
            textAlign: "center",
            zIndex: 7,
            opacity: 0,
            transform: "translateY(20px)",
          }}
        >
          <p style={{
            fontFamily: "var(--font-inter)",
            color: "#7DA0CA",
            fontSize: "clamp(0.75rem, 1.2vw, 0.9rem)",
            letterSpacing: "0.08em",
            lineHeight: 2,
            whiteSpace: "pre-line",
          }}>
            {`Il existe des endroits où le bruit s'arrête. Où l'air devient matière.`}
            <br />
            {`Où chaque souffle est une décision. Altus est né là-haut.`}
          </p>
        </div>
      </div>
    </div>
  );
}
