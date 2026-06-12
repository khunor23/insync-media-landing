import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProblemSection } from "@/components/ProblemSection";
import { CaseStudies } from "@/components/CaseStudies";
import { KetSrac } from "@/components/KetSrac";
import { Process } from "@/components/Process";
import { Qualification } from "@/components/Qualification";
import { Services } from "@/components/Services";
import { QuoteSection } from "@/components/QuoteSection";
import { MobileShowcase } from "@/components/MobileShowcase";
import { FAQ } from "@/components/FAQ";
import { FinalCTA, Footer } from "@/components/FinalCTA";

export default function PreviewV2() {
  return (
    <>
      <Nav />
      <main>
        <Hero version="v2" />
        <Marquee version="v2" />
        <ProblemSection version="v2" />
        <CaseStudies version="v2" />
        <Marquee version="v2" />
        <KetSrac version="v2" />
        <Process version="v2" />
        <Qualification version="v2" />
        <Services version="v2" />
        <QuoteSection version="v2" />
        <MobileShowcase version="v2" />
        <FAQ version="v2" />
        <FinalCTA version="v2" />
      </main>
      <Footer version="v2" />
    </>
  );
}
