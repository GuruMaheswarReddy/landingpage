"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCTA() {
  return (
    <section
      id="project-cta"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#061233]
        font-sans
      "
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Orange glow */}
        <div
          className="
            absolute
            -right-24
            -top-32
            h-[300px]
            w-[300px]
            rounded-full
            bg-[#ff6600]/20
            blur-[100px]
            sm:h-[400px]
            sm:w-[400px]
          "
        />

        {/* Blue glow */}
        <div
          className="
            absolute
            -bottom-40
            left-10
            h-[300px]
            w-[300px]
            rounded-full
            bg-blue-500/10
            blur-[100px]
          "
        />

        {/* Subtle grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.06]
          "
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      {/* Content */}
      <div
        className="
          relative
          mx-auto
          flex
          min-h-[300px]
          max-w-[1500px]
          flex-col
          justify-center
          px-6
          py-14

          sm:px-10
          sm:py-16

          md:min-h-[340px]
          md:px-16
          md:py-20

          lg:px-20
        "
      >
        <div
          className="
            flex
            flex-col
            gap-8

            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:gap-16
          "
        >
          {/* LEFT CONTENT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.7,
            }}
            className="max-w-[700px]"
          >
            {/* Small label */}

            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#ff6600]" />

              <span
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.25em]
                  text-[#ff6600]

                  sm:text-xs
                "
              >
                LET'S WORK TOGETHER
              </span>
            </div>

            {/* Main heading */}

            <h2
              className="
                text-[34px]
                font-semibold
                leading-[1.08]
                tracking-tight
                text-white

                sm:text-[42px]

                md:text-[50px]

                lg:text-[56px]
              "
            >
              Let's Build Something
              <span className="block text-[#ff6600]">
                Great Together.
              </span>
            </h2>

            {/* Description */}

            <p
              className="
                mt-5
                max-w-[600px]
                text-sm
                leading-6
                text-white/60

                sm:text-base
                sm:leading-7
              "
            >
              Have an idea, a website project, or a digital
              challenge? We create modern digital experiences
              that help businesses grow, connect, and stand out.
            </p>
          </motion.div>

          {/* RIGHT CTA */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
            }}
            className="
              flex
              shrink-0

              lg:justify-end
            "
          >
            <a
              href="#contact"
              className="
                group
                inline-flex
                items-center
                justify-between
                gap-8
                rounded-none
                border
                border-white/20
                bg-white
                px-6
                py-4
                text-[#061233]
                transition-all
                duration-300

                hover:border-[#ff6600]
                hover:bg-[#ff6600]
                hover:text-white

                sm:min-w-[250px]
                sm:px-7
                sm:py-5
              "
            >
              <span
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.16em]

                  sm:text-sm
                "
              >
                Start a Project
              </span>

              <span
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  bg-[#ff6600]
                  text-white
                  transition-transform
                  duration-300
                  group-hover:rotate-45
                  group-hover:bg-white
                  group-hover:text-[#ff6600]
                "
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </motion.div>
        </div>

        {/* Bottom line */}

        <div
          className="
            mt-12
            h-px
            w-full
            bg-white/10

            sm:mt-14
          "
        />

        {/* Bottom information */}

        <div
          className="
            mt-5
            flex
            flex-col
            gap-2

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.18em]
              text-white/40

              sm:text-xs
            "
          >
            Websites • Apps • Digital Solutions
          </p>

          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.18em]
              text-white/40

              sm:text-xs
            "
          >
            The Website Makers
          </p>
        </div>
      </div>
    </section>
  );
}