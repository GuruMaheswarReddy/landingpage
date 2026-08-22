"use client";

import { motion } from "framer-motion";

const rowOne = [
  { name: "Client One", logo: "/clientlogs/1.png" },
  { name: "Client Two", logo: "/clientlogs/2.png" },
  { name: "Client Three", logo: "/clientlogs/3.png" },
  { name: "Client Four", logo: "/clientlogs/4.png" },
  { name: "Client Five", logo: "/clientlogs/5.png" },
  { name: "Client Six", logo: "/clientlogs/6.png" },
  { name: "Client Seven", logo: "/clientlogs/7.png" },
];

const rowTwo = [
  { name: "Client Eight", logo: "/clientlogs/8.png" },
  { name: "Client Nine", logo: "/clientlogs/9.png" },
  { name: "Client Ten", logo: "/clientlogs/10.png" },
  { name: "Client Eleven", logo: "/clientlogs/11.png" },
  { name: "Client Twelve", logo: "/clientlogs/12.png" },
  { name: "Client Thirteen", logo: "/clientlogs/13.png" },
];

// Duplicate items for seamless endless movement
const extendedRowOne = [...rowOne, ...rowOne, ...rowOne, ...rowOne];
const extendedRowTwo = [...rowTwo, ...rowTwo, ...rowTwo, ...rowTwo];

const LogoItem = ({
  name,
  logo,
}: {
  name: string;
  logo: string;
}) => (
  <div className="flex h-[130px] w-[280px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-5 backdrop-blur-sm sm:w-[300px]">
    {/* Logo wrapper keeps the zoom inside the card */}
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <img
        src={logo}
        alt={name}
        className="max-h-[85px] max-w-[230px] object-contain transition-transform duration-500 ease-out hover:scale-125"
      />
    </div>
  </div>
);

export function ClientLogos() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] py-20 font-sans sm:py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[120px]" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto mb-16 max-w-[800px] px-6 text-center"
      >
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40 sm:text-[11px]">
          OUR CLIENTS
        </p>

        <h2 className="text-[32px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[40px] md:text-[48px]">
          Trusted by Growing Brands
        </h2>
      </motion.div>

      {/* Outer Wrapper */}
      <div className="mx-auto max-w-7xl px-8 sm:px-12 md:px-20 lg:px-28">
        {/* Marquee Container */}
        <div className="relative overflow-hidden">
          {/* Left Fade */}
          <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-20 bg-gradient-to-r from-[#0b0b0b] to-transparent sm:w-32" />

          {/* Right Fade */}
          <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-20 bg-gradient-to-l from-[#0b0b0b] to-transparent sm:w-32" />

          <div className="flex flex-col gap-6">
            {/* =========================
                ROW 1 - MOVES LEFT
            ========================== */}
            <div className="flex select-none overflow-hidden">
              <motion.div
                className="flex shrink-0 gap-6 pr-6"
                animate={{
                  x: ["0%", "-50%"],
                }}
                transition={{
                  duration: 60,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {extendedRowOne.map((client, index) => (
                  <LogoItem
                    key={`row1-${client.name}-${index}`}
                    name={client.name}
                    logo={client.logo}
                  />
                ))}
              </motion.div>

              <motion.div
                className="flex shrink-0 gap-6 pr-6"
                aria-hidden="true"
                animate={{
                  x: ["0%", "-50%"],
                }}
                transition={{
                  duration: 60,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {extendedRowOne.map((client, index) => (
                  <LogoItem
                    key={`row1-duplicate-${client.name}-${index}`}
                    name={client.name}
                    logo={client.logo}
                  />
                ))}
              </motion.div>
            </div>

            {/* =========================
                ROW 2 - MOVES RIGHT
            ========================== */}
            <div className="flex select-none overflow-hidden">
              <motion.div
                className="flex shrink-0 gap-6 pr-6"
                animate={{
                  x: ["-50%", "0%"],
                }}
                transition={{
                  duration: 70,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {extendedRowTwo.map((client, index) => (
                  <LogoItem
                    key={`row2-${client.name}-${index}`}
                    name={client.name}
                    logo={client.logo}
                  />
                ))}
              </motion.div>

              <motion.div
                className="flex shrink-0 gap-6 pr-6"
                aria-hidden="true"
                animate={{
                  x: ["-50%", "0%"],
                }}
                transition={{
                  duration: 70,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {extendedRowTwo.map((client, index) => (
                  <LogoItem
                    key={`row2-duplicate-${client.name}-${index}`}
                    name={client.name}
                    logo={client.logo}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}