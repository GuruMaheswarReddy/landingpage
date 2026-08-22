import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Footer } from "@/components/layout";

import {
  Hero,
  WhatWeDo,
  Products,
  VideoShowcase,
  Contact,
  ClientLogos,
  WebsiteShowcase,
  DMPortfolio,
  ProjectCTA,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <main
        id="main-content"
        className="flex-1 scroll-smooth"
      >
        {/* 1. Hero */}
        <section id="hero">
          <Hero />
        </section>

        {/* 2. What We Do */}
        <section id="services">
          <WhatWeDo />
        </section>

        {/* 3. Client Logos */}
        <section id="clients">
          <ClientLogos />
        </section>

        {/* 4. Website Showcase */}
        <section id="website-showcase">
          <WebsiteShowcase />
        </section>

        {/* 5. Products */}
        <section id="products">
          <Products />
        </section>

        {/* 6. Digital Marketing Portfolio */}
        <section id="dm-portfolio">
          <DMPortfolio />
        </section>

        {/* 7. Videos */}
        <section id="videos">
          <VideoShowcase />
        </section>

        {/* 8. Contact */}
        <section id="contact">
          <Contact />
        </section>

        {/* 10. Project CTA */}
        <ProjectCTA />
      </main>

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Footer */}
      <Footer />
    </>
  );
}