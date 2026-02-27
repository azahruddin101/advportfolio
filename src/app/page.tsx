"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "@/components/Navbar";
import GuidedTour from "@/components/GuidedTour";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import PracticeAreas from "@/components/sections/PracticeAreas";
import WhyChoose from "@/components/sections/WhyChoose";
import CaseExperience from "@/components/sections/CaseExperience";
import ConsultationProcess from "@/components/sections/ConsultationProcess";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ScrollTrigger.refresh();
    },
    { scope: mainRef }
  );

  return (
    <div ref={mainRef}>
      <GuidedTour />
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <WhyChoose />
        <CaseExperience />
        <ConsultationProcess />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
