// app/page.tsx
import { Footer } from "@/components/layout";

import {
  Hero,
  WhatWeDo,
  ServicesShowcase,
  Products,
  CaseStudies,
  DigitalMarketingCourses,
  AlumniAchievements,
  VideoShowcase,
  Comparison,
  Contact,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <main id="main-content" className="flex-1 scroll-smooth">
        <section id="hero">
          <Hero />
        </section>

        <section id="services">
          <WhatWeDo />
          <ServicesShowcase />
        </section>

        <section id="courses">
          <DigitalMarketingCourses />
        </section>

        <section id="products">
          <Products />
        </section>

        <section id="videos">
          <VideoShowcase />
        </section>

        <section id="alumni">
          <AlumniAchievements />
        </section>

        <section id="comparison">
          <Comparison />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <section id="case-studies">
          <CaseStudies />
        </section>
      </main>

      <Footer />
    </>
  );
}