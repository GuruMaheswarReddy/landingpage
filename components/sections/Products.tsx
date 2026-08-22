"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Founder {
  id: string;
  name: string;
  role: string;
  avatar: string;
  xOffset: number;
  yOffset: number;
  arcY: number;
  initialRotate: number;
  zIndex: number;
}

const founders: Founder[] = [
  {
    id: "1",
    name: "Manoj C R",
    role: "CMO and Co-Founder",
    avatar: "/services/Manoj_Sir.png",
    xOffset: -380,
    yOffset: 0,
    arcY: -40,
    initialRotate: -6,
    zIndex: 30,
  },
  {
    id: "2",
    name: "Daveedu Raju Akurathi",
    role: "CEO and Co-Founder",
    avatar: "/services/Raju_sir.png",
    xOffset: 380,
    yOffset: 0,
    arcY: 40,
    initialRotate: 6,
    zIndex: 20,
  },
];

export default function FoundersScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Center title animation
  const textOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.5],
    [0, 1]
  );

  const textScale = useTransform(
    scrollYProgress,
    [0.15, 0.5],
    [0.75, 1]
  );

  return (
    <section
      ref={containerRef}
      className="
        relative
        w-full
        bg-[#050507]
        text-white
        py-20
        lg:h-[220vh]
        lg:py-0
      "
    >
      {/* =====================================================
          DESKTOP VIEW
      ===================================================== */}

      <div
        className="
          sticky
          top-0
          hidden
          h-screen
          w-full
          items-center
          justify-center
          overflow-hidden
          lg:flex
        "
      >
        {/* Background Grid */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-[0.15]
          "
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Ambient Glow */}

        <motion.div
          style={{
            opacity: textOpacity,
          }}
          className="
            pointer-events-none
            absolute
            z-0
            h-[300px]
            w-[300px]
            rounded-full
            bg-[#ff5a00]/20
            blur-[100px]
          "
        />

        {/* =================================================
            CENTER TITLE
        ================================================= */}

        <motion.div
          style={{
            opacity: textOpacity,
            scale: textScale,
          }}
          className="
            relative
            z-10
            flex
            select-none
            flex-col
            items-center
            px-4
            text-center
          "
        >
          <span
            className="
              text-xl
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#ff5a00]
              drop-shadow-[0_0_12px_rgba(255,90,0,0.5)]
              sm:text-2xl
            "
          >
            Meet
          </span>

          <h2
            className="
              my-1
              bg-gradient-to-r
              from-white
              via-slate-100
              to-slate-300
              bg-clip-text
              text-6xl
              font-black
              italic
              text-transparent
              drop-shadow-[0_4px_20px_rgba(255,255,255,0.2)]
              sm:text-8xl
            "
          >
            Our
          </h2>

          <h3
            className="
              relative
              text-5xl
              font-black
              tracking-tight
              text-white
              sm:text-7xl
            "
          >
            <span
              className="
                bg-gradient-to-r
                from-white
                via-[#ff8800]
                to-[#ff5a00]
                bg-clip-text
                text-transparent
                drop-shadow-[0_0_25px_rgba(255,90,0,0.4)]
              "
            >
              Founders
            </span>

            <span
              className="
                mx-auto
                mt-2
                block
                h-1.5
                w-full
                rounded-full
                bg-gradient-to-r
                from-[#ff5a00]
                via-[#ff8800]
                to-transparent
                shadow-[0_0_15px_#ff5a00]
              "
            />
          </h3>
        </motion.div>

        {/* =================================================
            DESKTOP FOUNDER CARDS
        ================================================= */}

        {founders.map((founder) => {
          const x = useTransform(
            scrollYProgress,
            [0.1, 0.65],
            [0, founder.xOffset]
          );

          const y = useTransform(
            scrollYProgress,
            [0.1, 0.38, 0.65],
            [0, founder.arcY, founder.yOffset]
          );

          const scale = useTransform(
            scrollYProgress,
            [0.1, 0.65],
            [0.9, 1]
          );

          const rotate = useTransform(
            scrollYProgress,
            [0.1, 0.65],
            [founder.initialRotate, 0]
          );

          return (
            <motion.div
              key={founder.id}
              style={{
                x,
                y,
                scale,
                rotate,
                zIndex: founder.zIndex,
              }}
              className="
                group
                absolute
                flex
                h-[440px]
                w-[300px]
                cursor-pointer
                flex-col
                justify-end
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-[#121318]
                p-6
                shadow-2xl
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-[#ff5a00]
                hover:shadow-[0_0_35px_rgba(255,90,0,0.4)]
                hover:!z-40
              "
            >
              {/* Founder Image */}

              <div className="absolute inset-0 z-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={founder.avatar}
                  alt={founder.name}
                  className="
                    h-full
                    w-full
                    object-cover
                    object-top
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/95
                    via-black/40
                    to-transparent
                    transition-opacity
                    duration-300
                    group-hover:via-black/30
                  "
                />
              </div>

              {/* Founder Details */}

              <div
                className="
                  relative
                  z-10
                  flex
                  flex-col
                  items-center
                  text-center
                "
              >
                <h4
                  className="
                    text-2xl
                    font-bold
                    leading-tight
                    tracking-wide
                    text-white
                  "
                >
                  {founder.name}
                </h4>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    uppercase
                    tracking-wider
                    text-[#ff5a00]
                  "
                >
                  {founder.role}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* =====================================================
          MOBILE / TABLET VIEW
      ===================================================== */}

      <div
        className="
          flex
          flex-col
          items-center
          px-5
          lg:hidden
        "
      >
        {/* Mobile Heading */}

        <div
          className="
            mb-12
            flex
            select-none
            flex-col
            items-center
            text-center
          "
        >
          <span
            className="
              text-sm
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#ff5a00]
            "
          >
            Meet
          </span>

          <h2
            className="
              my-1
              bg-gradient-to-r
              from-white
              via-slate-100
              to-slate-300
              bg-clip-text
              text-5xl
              font-black
              italic
              text-transparent
            "
          >
            Our
          </h2>

          <h3
            className="
              relative
              text-4xl
              font-black
              tracking-tight
              text-white
            "
          >
            <span
              className="
                bg-gradient-to-r
                from-white
                via-[#ff8800]
                to-[#ff5a00]
                bg-clip-text
                text-transparent
              "
            >
              Founders
            </span>

            <span
              className="
                mx-auto
                mt-2
                block
                h-1
                w-20
                rounded-full
                bg-gradient-to-r
                from-[#ff5a00]
                to-[#ff8800]
              "
            />
          </h3>
        </div>

        {/* Mobile Cards */}

        <div
          className="
            flex
            w-full
            max-w-[850px]
            flex-col
            items-center
            justify-center
            gap-6

            sm:flex-row
          "
        >
          {founders.map((founder) => (
            <div
              key={founder.id}
              className="
                group
                relative
                flex
                h-[400px]
                w-full
                max-w-[360px]
                cursor-pointer
                flex-col
                justify-end
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-[#121318]
                p-6
                shadow-xl
                transition-all
                duration-300
                hover:border-[#ff5a00]
                hover:shadow-[0_0_30px_rgba(255,90,0,0.3)]

                sm:h-[420px]
                sm:w-[280px]
              "
            >
              {/* Image */}

              <div className="absolute inset-0 z-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={founder.avatar}
                  alt={founder.name}
                  className="
                    h-full
                    w-full
                    object-cover
                    object-top
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/95
                    via-black/40
                    to-transparent
                  "
                />
              </div>

              {/* Details */}

              <div
                className="
                  relative
                  z-10
                  flex
                  flex-col
                  items-center
                  text-center
                "
              >
                <h4
                  className="
                    text-xl
                    font-bold
                    leading-tight
                    tracking-wide
                    text-white
                  "
                >
                  {founder.name}
                </h4>

                <p
                  className="
                    mt-1
                    text-xs
                    font-semibold
                    uppercase
                    tracking-wider
                    text-[#ff5a00]
                  "
                >
                  {founder.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}