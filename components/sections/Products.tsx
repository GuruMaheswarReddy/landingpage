"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Partner {
  id: string;
  name: string;
  followers: string;
  avatar: string;
  // Position offsets relative to center text
  xOffset: number;
  yOffset: number;
}

const partners: Partner[] = [
  {
    id: "1",
    name: "The AI Dude",
    followers: "20,362 Followers",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    xOffset: -260,
    yOffset: -180,
  },
  {
    id: "2",
    name: "Anuj Bhaiya",
    followers: "500,956 Followers",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    xOffset: 120,
    yOffset: -210,
  },
  {
    id: "3",
    name: "The Testing Academy",
    followers: "160,896 Followers",
    avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300",
    xOffset: 340,
    yOffset: -120,
  },
  {
    id: "4",
    name: "Emeka Odo",
    followers: "10,629 Followers",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
    xOffset: -420,
    yOffset: -20,
  },
  {
    id: "5",
    name: "Lazy Assassin",
    followers: "900,546 Followers",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=300",
    xOffset: 380,
    yOffset: 110,
  },
  {
    id: "6",
    name: "Jonty Krishnani",
    followers: "4,968 Followers",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300",
    xOffset: -340,
    yOffset: 160,
  },
  {
    id: "7",
    name: "Shweenaworks",
    followers: "15,896 Followers",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300",
    xOffset: -100,
    yOffset: 190,
  },
  {
    id: "8",
    name: "Ross Welch",
    followers: "20,186 Followers",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300",
    xOffset: 140,
    yOffset: 210,
  },
];

export default function PartnersScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scale and opacity control for center title
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0.15, 0.45], [0.85, 1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[220vh] w-full bg-[#050507] text-white"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Subtle Background Dots */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Center Target Heading */}
        <motion.div
          style={{ opacity: textOpacity, scale: textScale }}
          className="relative z-10 flex flex-col items-center text-center select-none"
        >
          <span className="text-2xl font-light text-slate-400">Meet</span>
          <h2 className="text-6xl sm:text-7xl font-extrabold italic text-white my-0.5">
            Our
          </h2>
          <h3 className="text-5xl sm:text-6xl font-black underline decoration-[#ff5a00] underline-offset-8 text-white">
            Partners
          </h3>
        </motion.div>

        {/* Animated Stacked-to-Scatter Cards */}
        {partners.map((partner, index) => {
          const x = useTransform(scrollYProgress, [0.05, 0.65], [0, partner.xOffset]);
          const y = useTransform(scrollYProgress, [0.05, 0.65], [0, partner.yOffset]);
          const scale = useTransform(scrollYProgress, [0.05, 0.65], [0.9, 1]);
          const rotate = useTransform(
            scrollYProgress,
            [0.05, 0.65],
            [index % 2 === 0 ? (index + 1) * -2 : (index + 1) * 2, 0]
          );

          return (
            <motion.div
              key={partner.id}
              style={{
                x,
                y,
                scale,
                rotate,
              }}
              className="absolute z-20 flex w-[200px] flex-col items-center rounded-2xl border border-white/10 bg-[#121318] p-4 shadow-2xl backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:z-30"
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-white/20 shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.avatar}
                  alt={partner.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <h4 className="mt-3 text-center text-sm font-bold text-white leading-tight">
                {partner.name}
              </h4>
              <p className="mt-1 text-center text-xs font-medium text-slate-400">
                {partner.followers}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}