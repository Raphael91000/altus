import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Parfum from "@/components/parfum";
import Experience from "@/components/experience";
import Cta from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Parfum />
        <Experience />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
