export default function Footer() {
  return (
    <footer className="bg-[#000000] py-16 px-6 flex flex-col items-center text-center gap-6">
      <span
        className="font-[family-name:var(--font-cormorant)] font-light text-[#5483B3]"
        style={{ fontSize: "clamp(1.2rem, 3vw, 2rem)", letterSpacing: "0.6em" }}
      >
        Altus
      </span>
      <div
        className="h-px w-16 bg-[#5483B3]/30"
      />
      <p
        className="font-[family-name:var(--font-inter)] text-[#5483B3]/60"
        style={{ fontSize: "clamp(0.6rem, 0.9vw, 0.68rem)", letterSpacing: "0.2em" }}
      >
        © 2026 Altus Parfums — Édition Fictive
      </p>
      <p
        className="font-[family-name:var(--font-inter)] text-[#5483B3]/40"
        style={{ fontSize: "clamp(0.55rem, 0.8vw, 0.62rem)", letterSpacing: "0.15em" }}
      >
        Mentions légales · Politique de confidentialité · CGV
      </p>
    </footer>
  );
}
