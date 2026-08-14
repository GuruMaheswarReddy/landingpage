"use client";

import Image from "next/image";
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
      {/* Background Image & Split Overlay Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Image
            src="/services/webbbbbb.png"
            alt="Web and mobile app development"
            fill
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* 1ST HALF: Dark/Cool Directional Gradient (Shades the left side like Image 1) */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#060c14]/85 via-[#060c14]/45 to-[#060c14]/20"
        />

        {/* 2ND HALF: Dual Radial Glow (Warm Orange top-right glow like Image 2 + Cyan bottom-left tone) */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,90,0,0.28),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(167,226,228,0.18),transparent_40%)]"
        />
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
            /* TRANSPARENT GLASS CARD STYLING */
            "relative mx-auto w-full max-w-[1140px]",
            "rounded-[28px] sm:rounded-[36px] overflow-hidden",
            "border border-white/10", 
            "bg-[#0d1526]/45",        
            "backdrop-blur-2xl",      
            "shadow-[0_30px_90px_rgba(0,0,0,0.5)]",
            "p-8 sm:p-12 lg:p-16 flex flex-col items-start text-left"
          )}
        >
          {/* Eyebrow */}
          <span className="mb-5 text-[11px] font-bold tracking-[0.25em] text-[#ff5a00] uppercase sm:mb-7 sm:text-xs">
            DIGITAL PLATFORMS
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
            className="mb-6 max-w-[860px] text-[42px] leading-[1.08] font-bold tracking-tight text-white sm:mb-8 sm:text-[62px] lg:text-[76px]"
            style={{
              fontFamily:
                "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            Web and mobile apps{" "}
            <br className="hidden sm:block" />
            built for{" "}
            <span className="text-[#ff5a00]">
              launch and scale
            </span>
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
            className="mb-8 max-w-2xl text-base leading-relaxed font-normal text-slate-200/90 sm:mb-10 sm:text-lg lg:text-xl"
          >
            From customer-facing products to internal business tools, we
            design and build applications that are fast, reliable, and ready
            for serious growth.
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