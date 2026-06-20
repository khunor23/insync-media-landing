import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProblemSection } from "@/components/ProblemSection";
import { Process } from "@/components/Process";
import { Qualification } from "@/components/Qualification";
import { Services } from "@/components/Services";
import { QuoteSection } from "@/components/QuoteSection";
import { MobileShowcase } from "@/components/MobileShowcase";
import { FAQ } from "@/components/FAQ";
import { FinalCTA, Footer } from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero version="v1" />
        <Marquee version="v1" />
        <ProblemSection version="v1" />
        <Marquee version="v1" />
        <Process version="v1" />
        <Qualification version="v1" />
        <Services version="v1" />
        <QuoteSection version="v1" />
        <MobileShowcase version="v1" />
        <FAQ version="v1" />
        <FinalCTA version="v1" />
      </main>
      <Footer version="v1" />
    </>
  );
}
