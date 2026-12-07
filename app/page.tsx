import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Motion } from "@/components/Motion";
import { About } from "@/components/sections/About";
import { Footer } from "@/components/sections/Footer";
import { GetStarted } from "@/components/sections/GetStarted";
import { Hero } from "@/components/sections/Hero";
import { Models } from "@/components/sections/Models";
import { Steps } from "@/components/sections/Steps";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Models />
        <Steps />
        <GetStarted />
      </main>
      <Footer />
      <MobileBar />
      <Motion />
    </>
  );
}
