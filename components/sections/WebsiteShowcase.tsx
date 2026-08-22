"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const websites = [
  {
    id: "web-1",
    title: "FM Styles E-Commerce Website",
    description:
      "A modern fashion and lifestyle e-commerce website designed with a clean interface, intuitive navigation, and a seamless shopping experience.",
    image: "/fashion.png",
    url: "#",
    category: "E-Commerce",
  },
  {
    id: "web-2",
    title: "Padma Silks & Sarees E-Commerce Website",
    description:
      "A premium saree and fashion e-commerce website designed to showcase traditional collections with an elegant shopping experience, intuitive navigation, and a modern responsive interface.",
    image: "/padma-website.png",
    url: "#",
    category: "E-Commerce",
  },
  {
    id: "web-3",
    title: "PropertyBazr Real Estate Platform",
    description:
      "A feature-rich real estate platform created to simplify property discovery, property listings, and connections between buyers and sellers.",
    image: "/propertybazr.png",
    url: "#",
    category: "Real Estate",
  },
  {
    id: "web-4",
    title: "SWAG E-Commerce Website",
    description:
      "A modern e-commerce experience focused on product discovery, clean UI, smooth navigation, and an engaging online shopping journey.",
    image: "/swag.png",
    url: "#",
    category: "E-Commerce",
  },
  {
    id: "web-5",
    title: "Vandana Shopify Store",
    description:
      "A conversion-focused Shopify store with a premium storefront, responsive design, product-focused layouts, and a smooth customer journey.",
    image: "/vandana shopify.png",
    url: "#",
    category: "Shopify",
  },
];

export function WebsiteShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  /* ==========================================
     AUTO SLIDE
  ========================================== */

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % websites.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  /* ==========================================
     NEXT SLIDE
  ========================================== */

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % websites.length);
  };

  /* ==========================================
     PREVIOUS SLIDE
  ========================================== */

  const previousSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + websites.length) % websites.length
    );
  };

  /* ==========================================
     CARD POSITION
  ========================================== */

  const getCardStyles = (offset: number) => {
    // CENTER
    if (offset === 0) {
      return {
        x: "0%",
        scale: 1,
        rotateY: 0,
        opacity: 1,
        zIndex: 30,
      };
    }

    // LEFT / RIGHT
    if (offset === -1 || offset === 1) {
      return {
        x: offset < 0 ? "-108%" : "108%",
        scale: 0.78,
        rotateY: offset < 0 ? 35 : -35,
        opacity: 0.8,
        zIndex: 20,
      };
    }

    // FAR LEFT / RIGHT
    return {
      x: offset < 0 ? "-205%" : "205%",
      scale: 0.55,
      rotateY: offset < 0 ? 60 : -60,
      opacity: 0,
      zIndex: 10,
    };
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 font-sans md:py-24">
      {/* ==========================================
          SECTION HEADER
      ========================================== */}

      <div className="mx-auto mb-10 max-w-[900px] px-6 text-center md:mb-14">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#ff5a00] sm:text-[11px]"
        >
          OUR WORK
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="text-[32px] font-semibold leading-[1.12] tracking-tight text-[#061233] sm:text-[40px] md:text-[48px]"
        >
          Websites Built to Make an Impact
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="mx-auto mt-4 max-w-[680px] text-sm leading-relaxed text-gray-500 sm:text-base"
        >
          Explore our latest digital experiences, e-commerce stores,
          business websites, and custom platforms built for modern brands.
        </motion.p>
      </div>

      {/* ==========================================
          3D CAROUSEL
      ========================================== */}

      <div
        className="
          relative
          mx-auto
          flex
          h-[420px]
          w-full
          max-w-[1450px]
          items-center
          justify-center
          overflow-hidden
          sm:h-[480px]
          md:h-[570px]
        "
        style={{
          perspective: "1400px",
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {websites.map((website, index) => {
          let offset = index - currentIndex;

          /*
           * Infinite carousel calculation
           */

          if (offset < -2) {
            offset += websites.length;
          }

          if (offset > 2) {
            offset -= websites.length;
          }

          const cardStyle = getCardStyles(offset);
          const isCenter = offset === 0;

          return (
            <motion.div
              key={website.id}
              className="
                absolute
                h-[280px]
                w-[330px]
                cursor-pointer
                overflow-hidden
                rounded-2xl
                border
                border-gray-200
                bg-white
                shadow-[0_20px_60px_rgba(0,0,0,0.15)]

                sm:h-[350px]
                sm:w-[500px]

                md:h-[430px]
                md:w-[650px]
              "
              initial={false}
              animate={{
                x: cardStyle.x,
                scale: cardStyle.scale,
                rotateY: cardStyle.rotateY,
                opacity: cardStyle.opacity,
              }}
              transition={{
                duration: 1.3,
                ease: [0.25, 1, 0.35, 1],
              }}
              style={{
                zIndex: cardStyle.zIndex,
                transformStyle: "preserve-3d",
              }}
              onClick={() => setCurrentIndex(index)}
            >
              {/* ======================================
                  IMAGE CONTAINER
              ====================================== */}

              <div className="relative h-full w-full overflow-hidden bg-white">
                <img
                  src={website.image}
                  alt={website.title}
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-contain
                    object-top
                    bg-white
                  "
                  onError={() => {
                    console.error(
                      `Unable to load image: ${website.image}`
                    );
                  }}
                />

                {/* ==================================
                    CENTER DARK GRADIENT
                ================================== */}

                {isCenter && (
                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/90
                      via-black/35
                      to-transparent
                    "
                  />
                )}

                {/* ==================================
                    PROJECT INFORMATION
                ================================== */}

                <AnimatePresence mode="wait">
                  {isCenter && (
                    <motion.div
                      key={website.id}
                      initial={{
                        opacity: 0,
                        y: 25,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 15,
                      }}
                      transition={{
                        duration: 0.5,
                        delay: 0.25,
                      }}
                      className="
                        absolute
                        inset-x-0
                        bottom-0
                        p-5
                        text-white
                        sm:p-7
                        md:p-8
                      "
                    >
                      {/* CATEGORY */}

                      <span
                        className="
                          mb-2
                          inline-block
                          rounded-full
                          bg-[#ff5a00]
                          px-3
                          py-1
                          text-[9px]
                          font-semibold
                          uppercase
                          tracking-wider
                          text-white
                          sm:text-[10px]
                        "
                      >
                        {website.category}
                      </span>

                      {/* TITLE */}

                      <h3
                        className="
                          max-w-[580px]
                          text-xl
                          font-bold
                          leading-snug
                          sm:text-2xl
                          md:text-3xl
                        "
                      >
                        {website.title}
                      </h3>

                      {/* DESCRIPTION */}

                      <p
                        className="
                          mt-2
                          max-w-[600px]
                          text-xs
                          leading-relaxed
                          text-white/80
                          sm:text-sm
                        "
                      >
                        {website.description}
                      </p>

                      {/* VIEW PROJECT */}

                      <a
                        href={website.url}
                        onClick={(event) => {
                          event.stopPropagation();
                        }}
                        className="
                          mt-4
                          inline-flex
                          items-center
                          gap-2
                          text-xs
                          font-semibold
                          uppercase
                          tracking-wider
                          text-[#ff5a00]
                          transition-all
                          duration-300
                          hover:gap-3
                          sm:text-sm
                        "
                      >
                        View Project

                        <span className="text-base">
                          ↗
                        </span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ==========================================
          CONTROLS
      ========================================== */}

      <div className="mt-6 flex items-center justify-center gap-3">
        {/* PREVIOUS BUTTON */}

        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous project"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-gray-200
            bg-white
            text-gray-700
            shadow-sm
            transition-all
            duration-300
            hover:border-[#ff5a00]
            hover:bg-[#ff5a00]
            hover:text-white
          "
        >
          ←
        </button>

        {/* DOTS */}

        <div className="flex items-center gap-2 px-2">
          {websites.map((website, index) => (
            <button
              key={website.id}
              type="button"
              aria-label={`View ${website.title}`}
              onClick={() => setCurrentIndex(index)}
              className={`
                h-2.5
                rounded-full
                transition-all
                duration-500

                ${
                  currentIndex === index
                    ? "w-8 bg-[#ff5a00]"
                    : "w-2.5 bg-[#ff5a00]/25 hover:bg-[#ff5a00]/60"
                }
              `}
            />
          ))}
        </div>

        {/* NEXT BUTTON */}

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next project"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-gray-200
            bg-white
            text-gray-700
            shadow-sm
            transition-all
            duration-300
            hover:border-[#ff5a00]
            hover:bg-[#ff5a00]
            hover:text-white
          "
        >
          →
        </button>
      </div>

      {/* ==========================================
          PROJECT NUMBER
      ========================================== */}

      <div className="mt-4 text-center">
        <span className="text-xs font-medium tracking-wider text-gray-400">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(websites.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}