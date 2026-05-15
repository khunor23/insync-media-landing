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

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <ProblemSection />
        <CaseStudies />
        <Marquee />
        <KetSrac />
        <Process />
        <Qualification />
        <Services />
        <QuoteSection />
        <MobileShowcase />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
