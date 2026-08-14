"use client";

import { useState } from "react";

const alumni = [
  {
    name: "Vishnu",
    image: "/alumni/vishnu.png",
    companyLogo: "/alumni/google.png",
    role: "AdWords Strategist",
    type: "Fresher",
    package: "6 LPA",
    bg: "bg-[#81f3b8]",
  },
  {
    name: "Adarsh Gupta",
    image: "/alumni/adarsh.png",
    companyLogo: "/alumni/tula.png",
    role: "Digital Marketing Executive",
    type: "Fresher",
    package: "4.2 LPA",
    bg: "bg-[#e8b589]",
  },
  {
    name: "Pooja . M",
    image: "/alumni/pooja.png",
    companyLogo: "/alumni/anteriad.png",
    role: "Digital Marketing Analyst",
    type: "Fresher",
    package: "4.7 LPA",
    bg: "bg-[#b7e09f]",
  },
  {
    name: "Rahul Sharma",
    image: "/alumni/rahul.png",
    companyLogo: "/alumni/company.png",
    role: "Performance Marketer",
    type: "Fresher",
    package: "5.2 LPA",
    bg: "bg-[#fca5a5]",
  },
  {
    name: "Sneha Verma",
    image: "/alumni/sneha.png",
    companyLogo: "/alumni/company2.png",
    role: "SEO Executive",
    type: "Fresher",
    package: "4.5 LPA",
    bg: "bg-[#93c5fd]",
  },
  {
    name: "Karan Patel",
    image: "/alumni/karan.png",
    companyLogo: "/alumni/google.png",
    role: "Growth Marketer",
    type: "Fresher",
    package: "6.5 LPA",
    bg: "bg-[#fde047]",
  },
  {
    name: "Ananya Roy",
    image: "/alumni/ananya.png",
    companyLogo: "/alumni/tula.png",
    role: "Social Media Manager",
    type: "Fresher",
    package: "4.8 LPA",
    bg: "bg-[#c084fc]",
  },
  {
    name: "Vikram Malhotra",
    image: "/alumni/vikram.png",
    companyLogo: "/alumni/anteriad.png",
    role: "Media Buyer",
    type: "Fresher",
    package: "5.8 LPA",
    bg: "bg-[#6ee7b7]",
  },
];

export default function AlumniAchievements() {
  const [active, setActive] = useState(0);

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % (alumni.length - 2));
  };

  const previousSlide = () => {
    setActive((prev) => (prev - 1 + (alumni.length - 2)) % (alumni.length - 2));
  };

  return (
    <section className="w-full bg-[#f5f5f5] px-4 py-16 md:px-8">
      <div
        className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[24px] border-2 border-black bg-[#ffe957] px-5 py-10 md:px-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        {/* Orange curved line */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1050 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M -80 500 C 280 500 300 360 560 300 C 760 250 800 100 1100 -30"
            fill="none"
            stroke="#f45118"
            strokeWidth="24"
            strokeLinecap="round"
          />
        </svg>

        {/* Content above curve */}
        <div className="relative z-10">
          {/* Heading */}
          <div className="text-center">
            <h2 className="text-3xl font-extrabold italic text-[#151515] md:text-4xl">
              Our Alumni Achievements
            </h2>

            <p className="mt-2 text-xs font-bold text-[#222]">
              Real People, Real Transitions, Real Success
            </p>
          </div>

          {/* Alumni avatars */}
          <div className="mt-4 flex justify-center">
            <div className="flex -space-x-2">
              {alumni.slice(0, 5).map((person) => (
                <img
                  key={person.name}
                  src={person.image}
                  alt={person.name}
                  className="h-8 w-8 rounded-full border-2 border-white object-cover"
                />
              ))}

              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-black text-[8px] font-bold text-white">
                60,000+
              </div>
            </div>
          </div>

          {/* Cards Slider Container */}
          <div className="mt-8 overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${active * 33.333}%)`,
              }}
            >
              {alumni.map((person) => (
                <div
                  key={person.name}
                  className="w-[300px] sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] shrink-0"
                >
                  <div className="flex h-[420px] flex-col justify-between overflow-hidden rounded-[20px] border-[2.5px] border-black bg-white shadow-[4px_5px_0px_#000]">
                    
                    {/* Student Image Section */}
                    <div className={`relative h-[230px] w-full ${person.bg} flex items-end justify-center overflow-hidden`}>
                      <img
                        src={person.image}
                        alt={person.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col justify-between px-4 py-3 text-center">
                      <h3 className="text-base font-extrabold text-[#111827]">
                        {person.name}
                      </h3>

                      {/* Company Logo */}
                      <div className="my-1 flex h-7 items-center justify-center">
                        <img
                          src={person.companyLogo}
                          alt="Company"
                          className="max-h-7 max-w-[110px] object-contain"
                        />
                      </div>

                      {/* Role Details */}
                      <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-800">
                        <span>{person.type}</span>
                        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-black text-[9px] font-bold">
                          →
                        </span>
                        <span className="font-extrabold text-black">
                          {person.role}
                        </span>
                      </div>
                    </div>

                    {/* Package Footer */}
                    <div className="border-t border-gray-200 py-2.5 text-center text-xs text-gray-700">
                      Package:{" "}
                      <span className="font-extrabold text-black">
                        {person.package}
                      </span>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slider controls */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={previousSlide}
              className="flex h-7 w-7 items-center justify-center border-2 border-black bg-yellow-300 text-xs font-bold transition-colors hover:bg-white"
              aria-label="Previous alumni"
            >
              ←
            </button>

            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-black/30">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{
                  width: `${100 / (alumni.length - 2)}%`,
                  marginLeft: `${active * (100 / (alumni.length - 2))}%`,
                }}
              />
            </div>

            <button
              type="button"
              onClick={nextSlide}
              className="flex h-7 w-7 items-center justify-center border-2 border-black bg-yellow-300 text-xs font-bold transition-colors hover:bg-white"
              aria-label="Next alumni"
            >
              →
            </button>
          </div>

          {/* Download button */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              className="rounded-full border-2 border-black bg-[#ed1745] px-7 py-3 text-xs font-extrabold text-white shadow-[2px_3px_0px_#111] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Download Placement Report
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}