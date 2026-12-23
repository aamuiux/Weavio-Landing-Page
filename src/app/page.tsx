import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problems } from "@/components/Problems";
import { Adapts } from "@/components/Adapts";
import { Bangladesh, Credibility, Faq, Footer, Modules, Pricing, Solution, Steps, Stories } from "@/components/Sections";
import { Calculator, Finale, ScrollEngine, Showcase } from "@/components/Interactive";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Credibility />
        <Problems />
        <Solution />
        <Modules />
        <Adapts />
        <Bangladesh />
        <Showcase />
        <Calculator />
        <Pricing />
        <Stories />
        <Steps />
        <Faq />
        <Finale />
      </main>
      <Footer />
      <ScrollEngine />
    </>
  );
}
