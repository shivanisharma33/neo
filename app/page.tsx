import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Motion } from "@/components/Motion";
import { Build } from "@/components/sections/Build";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Infra } from "@/components/sections/Infra";
import { Pricing } from "@/components/sections/Pricing";
import { Stats } from "@/components/sections/Stats";
import { Steps } from "@/components/sections/Steps";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <Build />
        <Pricing />
        <Steps />
        <Infra />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
      <Motion />
    </>
  );
}
