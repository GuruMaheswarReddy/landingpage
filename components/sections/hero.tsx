"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative h-[100vh] min-h-[680px] overflow-hidden bg-[#060c14]"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover object-center"
          >
            <source
              src="/videos/0_Visualization_Flowing_3840x2160.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>
      </div>

      {/* Floating Navbar */}
      <Navbar />

      {/* Fixed Vertical "Start a project" CTA Tab */}
      <Link
        href="/contact"
        className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 items-center justify-center bg-[#ff5a00] px-3 py-6 text-[11px] font-bold tracking-[0.2em] text-white uppercase transition-opacity hover:opacity-90 lg:flex"
        style={{
          writingMode: "vertical-rl",
          textOrientation: "mixed",
        }}
        aria-label="Start a project"
      >
        Start a project
      </Link>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4 pt-16 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className={cn(
            /* Glass Card Container */
            "relative mx-auto w-full max-w-[920px]",
            "rounded-[24px] sm:rounded-[32px] overflow-hidden",

            /* Light glass border & styling */
            "border border-white/10",
            "bg-[#0d1526]/20",
            "backdrop-blur-2xl",
            "shadow-[0_30px_90px_rgba(0,0,0,0.5)]",

            /* Balanced Padding */
            "p-8 sm:p-12 lg:p-14",
            "flex flex-col items-start text-left"
          )}
        >
          {/* Eyebrow / Services Tag */}
          <span className="mb-4 text-[11px] font-bold tracking-[0.25em] text-[#ff5a00] uppercase sm:mb-5 sm:text-xs">
            WEBSITE • MARKETING • SEO
          </span>

          {/* Main Headline */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: EASE,
              delay: 0.1,
            }}
            className="mb-5 max-w-[780px] text-[36px] leading-[1.12] font-bold tracking-tight text-white sm:text-[52px] lg:text-[62px]"
            style={{
              fontFamily:
                "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            Building digital experiences that drive{" "}
            <span className="text-[#ff5a00]">real growth.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: EASE,
              delay: 0.2,
            }}
            className="mb-8 max-w-[640px] text-base leading-relaxed font-normal text-slate-200/90 sm:text-lg"
          >
            The Website Makers builds high-performing websites and result-driven digital strategies designed to grow your brand, increase visibility, and generate leads.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: EASE,
              delay: 0.3,
            }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[4px] bg-[#ff5a00] px-7 py-4 text-[11px] font-bold tracking-[0.15em] text-white uppercase transition-colors duration-200 hover:bg-[#e04e00]"
            >
              START A PROJECT
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}