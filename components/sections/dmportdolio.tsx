"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

const caseStudies = [
  {
    id: 1,
    title: "Pharmaclinix",
    domain: "pharmaclinix.com",
    liveDate: "27 Aug 2025",
    category: "SKINCARE E-COMMERCE",
    metrics: [
      { label: "CLICKS", value: "4,39,500" },
      { label: "IMPR.", value: "18,50,000" },
      { label: "CTR", value: "23.8%" },
      { label: "AVG POS", value: "4.2" },
    ],
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Jalaparva",
    domain: "jalaparva.in",
    liveDate: "13 Apr 2025",
    category: "TRAVEL & TREKS",
    metrics: [
      { label: "CLICKS", value: "2,10,000" },
      { label: "IMPR.", value: "6,20,000" },
      { label: "CTR", value: "33.9%" },
      { label: "AVG POS", value: "2.8" },
    ],
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "VScrapIt",
    domain: "vscrapit.com",
    liveDate: "29 Oct 2025",
    category: "VEHICLE SCRAPPING SERVICE",
    metrics: [
      { label: "CLICKS", value: "1,95,000" },
      { label: "IMPR.", value: "7,80,000" },
      { label: "CTR", value: "25.0%" },
      { label: "AVG POS", value: "3.6" },
    ],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Souvenirs of India",
    domain: "souvenirsofindia.com",
    liveDate: "14 Jun 2026",
    category: "GIFTING E-COMMERCE",
    metrics: [
      { label: "CLICKS", value: "1,68,000" },
      { label: "IMPR.", value: "6,40,000" },
      { label: "CTR", value: "26.2%" },
      { label: "AVG POS", value: "3.9" },
    ],
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "SND Masala",
    domain: "sndmasala.in",
    liveDate: "13 Apr 2025",
    category: "SPICES & FMCG",
    metrics: [
      { label: "CLICKS", value: "78,000" },
      { label: "IMPR.", value: "3,10,000" },
      { label: "CTR", value: "25.2%" },
      { label: "AVG POS", value: "5.1" },
    ],
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function MarketingPortfolioShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="font-sans bg-[#F8FAFC] text-slate-900 selection:bg-[#FF5A00] selection:text-white">
      {/* Tightened container height to completely remove trailing white space */}
      <section ref={containerRef} className="relative h-[130vh] sm:h-[145vh] pt-12 pb-0">
        
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center px-4 mb-8">
          <p className="text-xs font-bold text-[#FF5A00] uppercase tracking-widest mb-2">
            Case Studies
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Proven results for growing brands
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            A look at how we combine data-driven strategies and performance marketing to scale revenue predictably.
          </p>
        </div>

        {/* Sticky Container */}
        <div className="sticky top-16 flex flex-col items-center justify-start px-4 md:px-8 overflow-hidden">
          <div className="relative w-full max-w-5xl h-[520px] sm:h-[440px] lg:h-[390px]">
            {caseStudies.map((caseStudy, index) => (
              <Card
                key={caseStudy.id}
                caseStudy={caseStudy}
                index={index}
                total={caseStudies.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F8FAFC] py-12 flex flex-col justify-center items-center gap-3">
        <p className="text-slate-700 text-sm font-medium">Ready to accelerate your revenue?</p>
        <button className="bg-slate-900 hover:bg-[#FF5A00] text-white font-medium text-sm px-7 py-3.5 rounded-full shadow-lg flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 group">
          <span>Read More</span>
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </section>
    </div>
  );
}

interface CardProps {
  caseStudy: (typeof caseStudies)[0];
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function Card({ caseStudy, index, total, progress }: CardProps) {
  const step = 1 / total;
  const startIn = index * step;
  const endIn = (index + 0.8) * step;

  const translateY = useTransform(
    progress,
    [startIn, endIn],
    [index === 0 ? "0%" : "100vh", "0%"]
  );

  const scale = useTransform(
    progress,
    [endIn, endIn + step],
    [1, 0.96]
  );

  return (
    <motion.div
      style={{
        y: index === 0 ? 0 : translateY,
        scale: scale,
        top: `${index * 14}px`,
        zIndex: index + 10,
        transformOrigin: "top center",
      }}
      className="absolute inset-x-0 w-full bg-white text-slate-900 rounded-[24px] border border-slate-200/80 shadow-[0_15px_30px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col lg:flex-row justify-between group"
    >
      {/* Image Container */}
      <div className="w-full lg:w-[38%] h-32 sm:h-40 lg:h-full relative overflow-hidden bg-slate-100 order-1 lg:order-2">
        <img
          src={caseStudy.image}
          alt={caseStudy.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-white via-transparent to-transparent opacity-90" />
      </div>

      {/* Content Area */}
      <div className="w-full lg:w-[62%] p-4 sm:p-6 flex flex-col justify-between z-10 order-2 lg:order-1">
        <div>
          {/* Header Tag & Category Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {caseStudy.title}
              </h3>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                {caseStudy.domain} · live since {caseStudy.liveDate}
              </p>
            </div>
            <span className="px-2.5 py-1 text-[10px] font-semibold text-[#FF5A00] bg-[#FF5A00]/10 rounded-full tracking-wider">
              {caseStudy.category}
            </span>
          </div>

          {/* Progress Bar Component */}
          <div className="my-2.5">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden relative">
              <div className="bg-[#FF5A00] h-full w-[65%] rounded-full" />
            </div>
            <div className="flex justify-between items-center mt-1 text-[11px] font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 inline-block" /> Earlier clicks
              </span>
              <span className="flex items-center gap-1.5 text-slate-900 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00] inline-block" /> Last 90 days
              </span>
            </div>
          </div>

          {/* Performance Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-2 border-y border-slate-100">
            {caseStudy.metrics.map((metric, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  {metric.value}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold tracking-wider mt-0.5">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer / Open the Case Link */}
        <div className="flex items-center justify-between pt-2 lg:pt-1">
          <a
            href="#case-study"
            className="text-xs font-semibold text-slate-900 hover:text-[#FF5A00] transition-colors flex items-center gap-1.5 group/link"
          >
            <span>Open case study</span>
            <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>
      </div>
    </motion.div>
  );
}