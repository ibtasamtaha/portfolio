import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import Projects from "@/components/Projects";
import Capabilities from "@/components/Capabilities";
import Timeline from "@/components/Timeline";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main className="w-full">
        <Hero />
        <TechMarquee />
        <Projects />
        <SectionDivider />
        <Capabilities />
        <SectionDivider />
        <Timeline />
        <SectionDivider />
        <Process />
        <SectionDivider />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
