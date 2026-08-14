"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Service {
  slug: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradientBg: string;
  url: string;
  image?: string;
}

const servicesData: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "We build responsive websites with design, domain, hosting, security, and maintenance – all in one complete solution.",
    gradientBg:
      "radial-gradient(circle at 80% 20%, #e11d48 0%, #1e1b4b 60%, #09090b 100%)",
    image: "/services/twmser.png",
    url: "https://thewebsitemakers.in/website-development/",
    icon: (
      <svg
        className="w-8 h-8 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        />
      </svg>
    ),
  },
  {
    slug: "app-development",
    title: "App Development",
    description:
      "We build high-performance Apps with modern UI, secure development, Play Store deployment, and ongoing maintenance – all in one complete solution.",
    gradientBg:
      "radial-gradient(circle at 50% 30%, #d97706 0%, #451a03 50%, #09090b 100%)",
    url: "https://thewebsitemakers.in/app-development/",
    icon: (
      <svg
        className="w-8 h-8 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    slug: "software-development",
    title: "Software Development",
    description:
      "We develop custom software solutions including ERP systems, management systems, CRM, and business applications with secure architecture, scalable development, and ongoing support.",
    gradientBg:
      "radial-gradient(circle at 70% 30%, #3b82f6 0%, #1e1b4b 60%, #09090b 100%)",
    url: "https://thewebsitemakers.in/software-development/",
    icon: (
      <svg
        className="w-8 h-8 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "We deliver strategic digital marketing services focused on social media growth, content creation, brand building, and audience engagement.",
    gradientBg:
      "radial-gradient(circle at 60% 40%, #c026d3 0%, #4c1d95 60%, #09090b 100%)",
    url: "https://thewebsitemakers.in/digital-marketing/",
    icon: (
      <svg
        className="w-8 h-8 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
        />
      </svg>
    ),
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    description:
      "We run powerful Meta ad campaigns that bring you qualified leads, real inquiries, and consistent sales, we turn ad spend into measurable revenue growth.",
    gradientBg:
      "radial-gradient(circle at 50% 50%, #0284c7 0%, #311b92 60%, #09090b 100%)",
    url: "https://thewebsitemakers.in/meta-ads/",
    icon: (
      <svg
        className="w-8 h-8 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071a10 10 0 0114.142 0M1.05 8.05a15 15 0 0121.9 0"
        />
      </svg>
    ),
  },
  {
    slug: "seo",
    title: "SEO Services",
    description:
      "Improve rankings, visibility, and traffic with proven SEO strategies tailored to your business goals, get found faster, and generate real results.",
    gradientBg:
      "radial-gradient(circle at 70% 30%, #a855f7 0%, #1e1b4b 60%, #09090b 100%)",
    url: "https://thewebsitemakers.in/seo/",
    icon: (
      <svg
        className="w-8 h-8 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
  },
];

// Motion Variants for Staggered Down-to-Up Animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const riseUpItemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 16,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    y: -25,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

export function WhatWeDo() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, servicesData.length - 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const cardWidth = 1260;
  const gap = 48;

  return (
    <section className="relative overflow-hidden bg-[#DCE4EC] py-10 md:py-12 font-sans select-none">
      <div className="w-full">
        {/* =======================================================
            HEADER CONTROLS
        ======================================================== */}
        <div className="mx-auto flex w-full max-w-[1620px] items-center justify-between px-8 md:px-14 lg:px-16 mb-6 md:mb-8">
          <h2 className="font-sans text-[20px] md:text-[22px] font-semibold tracking-[0.05em] text-[#061233] uppercase">
            WHAT WE DO
          </h2>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous service"
              className={`
                flex h-11 w-11 items-center justify-center
                rounded-xl border transition-all duration-300
                ${
                  currentIndex === 0
                    ? "border-[#9BAAC7]/50 text-[#9BAAC7] cursor-not-allowed bg-transparent"
                    : "border-[#061233] text-[#061233] bg-transparent hover:bg-white/60 active:scale-95 shadow-sm"
                }
              `}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="min-w-[60px] text-center font-sans">
              <span className="font-sans text-[16px] font-bold text-[#061233]">
                {currentIndex + 1}
              </span>
              <span className="mx-1.5 font-sans text-[#061233]/40">/</span>
              <span className="font-sans text-[16px] font-medium text-[#061233]/70">
                {servicesData.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === servicesData.length - 1}
              aria-label="Next service"
              className={`
                flex h-11 w-11 items-center justify-center
                rounded-xl border transition-all duration-300
                ${
                  currentIndex === servicesData.length - 1
                    ? "border-[#9BAAC7]/50 text-[#9BAAC7] cursor-not-allowed bg-transparent"
                    : "border-[#061233] text-[#061233] bg-transparent hover:bg-white/60 active:scale-95 shadow-sm"
                }
              `}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* =======================================================
            CAROUSEL TRACK (HORIZONTAL SCROLL + DOWN-TO-UP LIFT)
        ======================================================== */}
        <div className="relative w-full overflow-hidden px-8 md:px-14 lg:px-16 pt-2 pb-4">
          <motion.div
            className="flex gap-12 will-change-transform"
            animate={{
              x: -currentIndex * (cardWidth + gap),
            }}
            transition={{
              type: "spring",
              stiffness: 75,
              damping: 18,
              mass: 0.85,
            }}
          >
            {servicesData.map((service, index) => {
              const isActive = index === currentIndex;

              return (
                <motion.article
                  key={service.slug}
                  onClick={() => !isActive && setCurrentIndex(index)}
                  initial={false}
                  animate={{
                    y: isActive ? 0 : 24,
                    scale: isActive ? 1 : 0.96,
                    opacity: isActive ? 1 : 0.55,
                    filter: isActive ? "blur(0px)" : "blur(0.6px)",
                  }}
                  whileHover={{
                    y: isActive ? -4 : 12,
                    scale: isActive ? 1 : 0.975,
                    opacity: isActive ? 1 : 0.8,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 90,
                    damping: 18,
                    mass: 0.9,
                  }}
                  className={`
                    relative h-[320px] w-[90vw] md:w-[1100px] lg:w-[1260px] shrink-0
                    overflow-hidden rounded-[22px] border border-white/80
                    bg-[#EBF1F6] shadow-[0_16px_45px_rgba(6,18,51,0.07)] font-sans
                    ${!isActive ? "cursor-pointer" : ""}
                  `}
                >
                  <div className="flex h-full w-full font-sans">
                    {/* =================================================
                        LEFT PANEL (VISUAL, IMAGE & GRADIENT)
                    ================================================== */}
                    <div
                      className="relative h-full w-[38%] shrink-0 overflow-hidden"
                      style={{ background: service.gradientBg }}
                    >
                      {/* Image Preview (if present) */}
                      {service.image && (
                        <>
                          <img
                            src={service.image}
                            alt={service.title}
                            className="absolute inset-0 h-full w-full object-cover object-center"
                          />
                          {/* Gradient Overlay for Text/Icon Contrast */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 pointer-events-none" />
                        </>
                      )}

                      {/* Floating ambient orb */}
                      <motion.div
                        animate={{
                          scale: isActive ? [1, 1.3, 1] : 1,
                          opacity: isActive ? [0.35, 0.65, 0.35] : 0.2,
                        }}
                        transition={{
                          duration: 7,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/20 blur-3xl pointer-events-none"
                      />

                      {/* Icon Container with Down-to-Up Reveal */}
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.div
                            key={`icon-${service.slug}`}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{
                              type: "spring",
                              stiffness: 120,
                              damping: 17,
                              delay: 0.05,
                            }}
                            className="
                              absolute left-8 top-8 flex h-[62px] w-[62px]
                              items-center justify-center rounded-2xl border
                              border-white/30 bg-white/15 backdrop-blur-md
                              shadow-lg
                            "
                          >
                            {service.icon}

                            {/* Accent Pulse Ring */}
                            <motion.div
                              initial={{ scale: 0.8, opacity: 0.8 }}
                              animate={{ scale: 1.45, opacity: 0 }}
                              transition={{
                                duration: 2.4,
                                repeat: Infinity,
                                ease: "easeOut",
                              }}
                              className="absolute inset-0 rounded-2xl border border-white/40 pointer-events-none"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Bottom Label with Down-to-Up Reveal */}
                      <div className="absolute bottom-8 left-8 overflow-hidden font-sans z-10">
                        <AnimatePresence mode="wait">
                          {isActive && (
                            <motion.div
                              key={`label-${service.slug}`}
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -15 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 18,
                                delay: 0.12,
                              }}
                            >
                              <p className="mb-1 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
                                SERVICE 0{index + 1}
                              </p>
                              <p className="font-sans text-[19px] font-semibold text-white drop-shadow-sm">
                                {service.title}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* =================================================
                        RIGHT PANEL (DOWN-TO-UP STAGGERED CONTENT)
                    ================================================== */}
                    <div className="relative flex h-full flex-1 flex-col justify-between bg-[#EBF1F6] px-10 md:px-14 py-10 font-sans">
                      <div className="max-w-[700px] overflow-hidden">
                        <AnimatePresence mode="wait">
                          {isActive && (
                            <motion.div
                              key={`content-${service.slug}`}
                              variants={containerVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              className="flex flex-col font-sans"
                            >
                              {/* Title glides down-to-up */}
                              <motion.h3
                                variants={riseUpItemVariants}
                                className="font-sans text-[26px] md:text-[28px] font-semibold leading-[1.2] text-[#061233]"
                              >
                                {service.title}
                              </motion.h3>

                              {/* Description glides down-to-up after title */}
                              <motion.p
                                variants={riseUpItemVariants}
                                className="mt-4 font-sans text-[16px] md:text-[17px] leading-[1.65] text-[#1D2B4D]/80 font-normal"
                              >
                                {service.description}
                              </motion.p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Action Button glides down-to-up */}
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.div
                            key={`cta-${service.slug}`}
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              type: "spring",
                              stiffness: 100,
                              damping: 18,
                              delay: 0.22,
                            }}
                          >
                            <motion.a
                              href={service.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover="hover"
                              className="group inline-flex w-fit items-center gap-2.5 font-sans text-[16px] font-semibold text-[#061233]"
                            >
                              <span className="relative font-sans">
                                View Service
                                <span className="absolute -bottom-1 left-0 h-[1.5px] w-full bg-[#061233] origin-left transition-transform duration-300 group-hover:scale-x-0" />
                              </span>

                              <motion.span
                                variants={{
                                  hover: { x: 5, y: -4 },
                                }}
                                transition={{
                                  type: "spring",
                                  stiffness: 300,
                                  damping: 15,
                                }}
                                className="font-sans text-[18px]"
                              >
                                ↗
                              </motion.span>
                            </motion.a>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Non-active overlay tint */}
                  {!isActive && (
                    <div className="pointer-events-none absolute inset-0 bg-[#DCE4EC]/25 transition-opacity duration-300" />
                  )}
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}