"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  type Variants,
} from "framer-motion";

interface Service {
  slug: string;
  title: string;
  description: string;
  gradientBg: string;
  url: string;
  image?: string;
}

const servicesData: Service[] = [
  {
    slug: "seo",
    title: "SEO Services",
    description:
      "Improve rankings, visibility, and traffic with proven SEO strategies tailored to your business goals, get found faster, and generate real results.",
    gradientBg:
      "radial-gradient(circle at 70% 30%, #a855f7 0%, #1e1b4b 60%, #09090b 100%)",
    image: "/services/seo11.png",
    url: "https://portfolio.thewebsitemakers.in/seo",
  },
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "We build responsive websites with design, domain, hosting, security, and maintenance – all in one complete solution.",
    gradientBg:
      "radial-gradient(circle at 80% 20%, #e11d48 0%, #1e1b4b 60%, #09090b 100%)",
    image: "/services/webbbbbb.png",
    url: "https://thewebsitemakers.in/website-development",
  },
  {
    slug: "app-development",
    title: "App Development",
    description:
      "We build high-performance Apps with modern UI, secure development, Play Store deployment, and ongoing maintenance – all in one complete solution.",
    gradientBg:
      "radial-gradient(circle at 50% 30%, #d97706 0%, #451a03 50%, #09090b 100%)",
    image: "/services/appdevelopment.png",
    url: "https://thewebsitemakers.in/app-development/",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "We deliver strategic digital marketing services focused on social media growth, content creation, brand building, and audience engagement.",
    gradientBg:
      "radial-gradient(circle at 60% 40%, #c026d3 0%, #4c1d95 60%, #09090b 100%)",
    image: "/services/digitalmarketing.png",
    url: "https://thewebsitemakers.in/digital-marketing",
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    description:
      "We run powerful Meta ad campaigns that bring you qualified leads, real inquiries, and consistent sales, we turn ad spend into measurable revenue growth.",
    gradientBg:
      "radial-gradient(circle at 50% 50%, #0284c7 0%, #311b92 60%, #09090b 100%)",
    image: "/services/metaads.png",
    url: "https://thewebsitemakers.in/meta-ads/",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const riseUpItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 16,
      mass: 0.8,
    },
  },

  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

export function WhatWeDo() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardOffset, setCardOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      if (cardRef.current) {
        const cardWidth = cardRef.current.getBoundingClientRect().width;
        const gap = window.innerWidth < 768 ? 16 : 32;
        setCardOffset(cardWidth + gap);
      }
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, servicesData.length - 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section className="relative overflow-hidden bg-[#D1DCEB] pt-8 md:pt-14 pb-8 md:pb-16 font-sans select-none">
      <div className="w-full">
        {/* HEADER CONTROLS */}
        <div className="mx-auto flex w-full max-w-[1620px] items-center justify-between px-4 sm:px-8 md:px-14 lg:px-16 mb-4 md:mb-6">
          <h2 className="font-sans text-[16px] sm:text-[18px] md:text-[20px] font-semibold tracking-[0.05em] text-[#061233] uppercase">
            WHAT WE DO
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous service"
              className={`
                flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center
                rounded-lg border transition-all duration-300
                ${
                  currentIndex === 0
                    ? "border-[#9BAAC7]/50 text-[#9BAAC7] cursor-not-allowed bg-transparent"
                    : "border-[#061233] text-[#061233] bg-transparent hover:bg-white/60 active:scale-95 shadow-sm"
                }
              `}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="min-w-[45px] sm:min-w-[55px] text-center font-sans">
              <span className="font-sans text-[14px] sm:text-[15px] font-bold text-[#061233]">
                {currentIndex + 1}
              </span>
              <span className="mx-1 font-sans text-[#061233]/40">/</span>
              <span className="font-sans text-[14px] sm:text-[15px] font-medium text-[#061233]/70">
                {servicesData.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === servicesData.length - 1}
              aria-label="Next service"
              className={`
                flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center
                rounded-lg border transition-all duration-300
                ${
                  currentIndex === servicesData.length - 1
                    ? "border-[#9BAAC7]/50 text-[#9BAAC7] cursor-not-allowed bg-transparent"
                    : "border-[#061233] text-[#061233] bg-transparent hover:bg-white/60 active:scale-95 shadow-sm"
                }
              `}
            >
              <svg
                width="16"
                height="16"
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

        {/* CAROUSEL TRACK */}
        <div ref={containerRef} className="relative w-full overflow-hidden px-4 sm:px-8 md:px-14 lg:px-16 py-2">
          <motion.div
            className="flex gap-4 md:gap-8 will-change-transform cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: -cardOffset * (servicesData.length - 1), right: 0 }}
            dragElastic={0.1}
            onDragEnd={(_, info) => {
              const swipeThreshold = 50;
              if (info.offset.x < -swipeThreshold && currentIndex < servicesData.length - 1) {
                handleNext();
              } else if (info.offset.x > swipeThreshold && currentIndex > 0) {
                handlePrev();
              }
            }}
            animate={{
              x: -currentIndex * cardOffset,
            }}
            transition={{
              type: "spring",
              stiffness: 85,
              damping: 18,
              mass: 0.8,
            }}
          >
            {servicesData.map((service, index) => {
              const isActive = index === currentIndex;

              return (
                <motion.article
                  key={service.slug}
                  ref={index === 0 ? cardRef : null}
                  onClick={() => !isActive && setCurrentIndex(index)}
                  initial={false}
                  animate={{
                    y: isActive ? 0 : 10,
                    scale: isActive ? 1 : 0.97,
                    opacity: isActive ? 1 : 0.6,
                  }}
                  whileHover={{
                    y: isActive ? -2 : 5,
                    scale: isActive ? 1 : 0.985,
                    opacity: isActive ? 1 : 0.85,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 18,
                  }}
                  className={`
                    relative min-h-[420px] md:min-h-[300px] w-[86vw] sm:w-[80vw] md:w-[75vw] lg:w-[1100px] shrink-0
                    overflow-hidden rounded-[16px] md:rounded-[24px] border border-white/80
                    bg-[#EBF1F6] shadow-[0_8px_25px_rgba(6,18,51,0.05)] font-sans
                    ${!isActive ? "cursor-pointer" : ""}
                  `}
                >
                  <div className="flex flex-col md:flex-row h-full w-full font-sans">
                    {/* LEFT / TOP PANEL */}
                    <div
                      className="relative h-[160px] md:h-full w-full md:w-[35%] shrink-0 overflow-hidden"
                      style={{ background: service.gradientBg }}
                    >
                      {service.image && (
                        <>
                          <img
                            src={service.image}
                            alt={service.title}
                            className="absolute inset-0 h-full w-full object-cover object-center"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 pointer-events-none" />
                        </>
                      )}

                      <motion.div
                        animate={{
                          scale: isActive ? [1, 1.25, 1] : 1,
                          opacity: isActive ? [0.3, 0.6, 0.3] : 0.2,
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -right-16 -top-16 h-48 w-48 md:h-56 md:w-56 rounded-full bg-white/20 blur-3xl pointer-events-none"
                      />

                      <div className="absolute bottom-4 left-5 md:bottom-8 md:left-8 overflow-hidden font-sans z-10">
                        <AnimatePresence mode="wait">
                          {isActive && (
                            <motion.div
                              key={`label-${service.slug}`}
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 18,
                                delay: 0.1,
                              }}
                            >
                              <p className="mb-1 font-sans text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-white/80">
                                SERVICE 0{index + 1}
                              </p>
                              <p className="font-sans text-[16px] md:text-[20px] font-bold text-white leading-tight drop-shadow-sm">
                                {service.title}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* RIGHT / BOTTOM PANEL */}
                    <div className="relative flex flex-1 flex-col justify-between bg-[#EBF1F6] p-6 sm:p-8 md:p-10 font-sans">
                      <div className="max-w-[720px]">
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
                              <motion.h3
                                variants={riseUpItemVariants}
                                className="font-sans text-[22px] sm:text-[26px] md:text-[30px] font-bold tracking-tight leading-[1.2] text-[#061233]"
                              >
                                {service.title}
                              </motion.h3>

                              <motion.p
                                variants={riseUpItemVariants}
                                className="mt-3 md:mt-4 font-sans text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] text-[#1D2B4D]/85 font-normal tracking-normal"
                              >
                                {service.description}
                              </motion.p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.div
                            key={`cta-${service.slug}`}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              type: "spring",
                              stiffness: 100,
                              damping: 18,
                              delay: 0.18,
                            }}
                            className="mt-6 md:mt-8 pt-2"
                          >
                            <motion.a
                              href={service.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover="hover"
                              className="group inline-flex items-center gap-3 rounded-full bg-[#061233] px-6 py-3 font-sans text-[14px] md:text-[15px] font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#0c225c] hover:shadow-lg active:scale-95"
                            >
                              <span className="font-sans tracking-wide">
                                View Service
                              </span>

                              <motion.span
                                variants={{
                                  hover: { x: 3, y: -2 },
                                }}
                                transition={{
                                  type: "spring",
                                  stiffness: 300,
                                  damping: 15,
                                }}
                                className="font-sans text-[16px] md:text-[17px] leading-none"
                              >
                                ↗
                              </motion.span>
                            </motion.a>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {!isActive && (
                    <div className="pointer-events-none absolute inset-0 bg-[#D1DCEB]/25 transition-opacity duration-300" />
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