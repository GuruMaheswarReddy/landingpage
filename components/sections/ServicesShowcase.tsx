"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    id: 1,
    title: "Leadership in Digital Marketing, AI & Entrepreneurship",
    badge1: "12-Month Full Time Program",
    badge2: "Classroom",
    features: [
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        ),
        title: "1900+ hrs",
        subtitle: "Practical Training",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
        title: "50+",
        subtitle: "Case Studies",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        ),
        title: "70+",
        subtitle: "Tools",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        ),
        title: "25+",
        subtitle: "Certifications",
      },
    ],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "PGCP in Performance Marketing & Media Buying",
    badge1: "6-Month PG Program",
    badge2: "Online / Classroom",
    features: [
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        title: "240+ Hours",
        subtitle: "of Learning",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
        title: "20+",
        subtitle: "Case Studies",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        ),
        title: "20+",
        subtitle: "Tools",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        ),
        title: "15+",
        subtitle: "Certifications",
      },
    ],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Executive Diploma in Digital Marketing & Growth",
    badge1: "4-Month Intensive",
    badge2: "Live Industry Projects",
    features: [
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        title: "180+ Hours",
        subtitle: "Live Learning",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
        title: "15+",
        subtitle: "Live Projects",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        ),
        title: "25+",
        subtitle: "Tools",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        ),
        title: "100%",
        subtitle: "Placement Support",
      },
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "High-Performance Website Development & Architecture",
    badge1: "Custom Solutions",
    badge2: "Next.js & React",
    features: [
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        ),
        title: "100%",
        subtitle: "Custom Code",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
        title: "95+",
        subtitle: "PageSpeedScore",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        ),
        title: "Responsive",
        subtitle: "All Devices",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        ),
        title: "Ultra Secure",
        subtitle: "SSL & Protection",
      },
    ],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Search Engine Optimization & Organic Growth Strategy",
    badge1: "Data-Driven SEO",
    badge2: "Global & Local Rank",
    features: [
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        ),
        title: "3x - 10x",
        subtitle: "Traffic Growth",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        ),
        title: "#1 Page",
        subtitle: "Google Targets",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
        title: "Technical",
        subtitle: "SEO Audits",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          </svg>
        ),
        title: "Monthly",
        subtitle: "KPI Tracking",
      },
    ],
    image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Custom E-Commerce & Direct-To-Consumer Platforms",
    badge1: "Shopify / Headless",
    badge2: "Conversion Focused",
    features: [
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        ),
        title: "Seamless",
        subtitle: "Checkout Flow",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        ),
        title: "Global",
        subtitle: "Payment Gateways",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        ),
        title: "Scale Ready",
        subtitle: "High Traffic Ops",
      },
      {
        icon: (
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        title: "CRO",
        subtitle: "Revenue Boost",
      },
    ],
    image: "https://images.unsplash.com/photo-1556742049-0a67d5171d87?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ServicesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="font-sans">
      {/* Cards Sticky Showcase Section */}
      <section ref={containerRef} className="relative h-[420vh] bg-[#f4f5f7] pt-12 sm:pt-16">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center px-4 mb-4 sm:mb-6">
          <h2 className="text-4xl sm:text-5xl font-semibold text-black tracking-tight leading-tight">
            Crafting <span className="text-[#8B7BB8] font-normal">Intelligent</span> Experiences
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed font-normal">
            Whether you&apos;re building your own models, transforming your cloud strategy, or amplifying your marketing efforts, data remains the biggest enabler of AI.
          </p>
        </div>

        {/* Sticky Container */}
        <div className="sticky top-20 h-[calc(100vh-5rem)] flex flex-col items-center justify-start pt-2 px-4 md:px-8 overflow-hidden">
          <div className="relative w-full max-w-6xl h-[470px]">
            {services.map((service, index) => (
              <Card
                key={service.id}
                service={service}
                index={index}
                total={services.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Next Section - Explore Button */}
      <section className="bg-[#f4f5f7] pb-16 pt-0 flex justify-center items-center">
        <button className="bg-black hover:bg-neutral-800 text-white font-medium text-sm sm:text-base px-8 py-3 rounded-full shadow-md flex items-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95">
          <span>Explore Programs</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </section>
    </div>
  );
}

interface CardProps {
  service: (typeof services)[0];
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function Card({ service, index, total, progress }: CardProps) {
  const step = 1 / total;
  const startIn = index * step;
  const endIn = (index + 0.85) * step;

  const translateY = useTransform(
    progress,
    [startIn, endIn],
    [index === 0 ? "0%" : "120vh", "0%"]
  );

  return (
    <motion.div
      style={{
        y: index === 0 ? 0 : translateY,
        top: `${index * 18}px`,
        zIndex: index + 10,
        transformOrigin: "top center",
      }}
      className="absolute inset-x-0 w-full h-[450px] bg-white rounded-[24px] border border-gray-200/90 shadow-2xl overflow-hidden flex flex-col lg:flex-row justify-between"
    >
      {/* Left Content */}
      <div className="w-full lg:w-[60%] p-8 lg:p-12 flex flex-col justify-between">
        <div>
          <h3 className="text-3xl lg:text-4xl font-extrabold text-[#1a1a1a] tracking-tight leading-[1.25]">
            {service.title}
          </h3>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <span className="px-4 py-1.5 text-xs font-semibold text-gray-800 bg-gray-50 border border-gray-300 rounded-full">
              {service.badge1}
            </span>
            <span className="px-4 py-1.5 text-xs font-semibold text-gray-800 bg-gray-50 border border-gray-300 rounded-full">
              {service.badge2}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8">
            {service.features.map((feature, i) => (
              <div key={i} className="flex flex-col items-start gap-1">
                <div className="mb-1">{feature.icon}</div>
                <span className="text-sm font-bold text-gray-900 leading-tight">
                  {feature.title}
                </span>
                <span className="text-xs text-gray-500 font-normal leading-tight">
                  {feature.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <button className="px-7 py-2.5 rounded-full border border-gray-900 text-gray-900 text-sm font-bold hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center gap-2.5">
            View Course
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div className="hidden lg:block lg:w-[40%] h-full relative overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  );
}