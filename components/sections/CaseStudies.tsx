"use client";

import { useState } from "react";

const faqItems = [
  {
    number: "01",
    title: "What services do you offer?",
    description:
      "We provide website development, app and software development, SEO, digital marketing, social media marketing, and custom digital solutions designed around your business goals.",
    color: "#FDC391",
  },
  {
    number: "02",
    title: "How long does it take to build a website?",
    description:
      "Most websites can be completed within 1–4 weeks, depending on the project scope, number of pages, features, content, and customization required.",
    color: "#9DDEE2",
  },
  {
    number: "03",
    title: "Can you redesign my existing website?",
    description:
      "Absolutely. We can redesign your existing website with a modern interface, improved user experience, mobile responsiveness, faster performance, and a stronger visual identity.",
    color: "#A9BAF4",
  },
  {
    number: "04",
    title: "Do you provide SEO and digital marketing services?",
    description:
      "Yes. We provide SEO and digital marketing services focused on improving your online visibility, attracting qualified traffic, increasing engagement, and generating meaningful leads.",
    color: "#F2CDD3",
  },
  {
    number: "05",
    title: "Do you provide ongoing support and maintenance?",
    description:
      "Yes. We provide ongoing technical support, security updates, performance optimization, content updates, and maintenance to keep your digital presence running smoothly.",
    color: "#D2EBD4",
  },
];

export default function FAQSection() {
  // 0 means the FIRST item is open by default
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#f7f8fa] py-16 font-sans md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-12 md:mb-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end justify-between">
            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6600]">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="text-3xl font-normal text-[#0038A8] sm:text-4xl md:text-5xl lg:text-6xl">
                Questions & Answers
              </h2>
            </div>

            <p className="max-w-md text-sm text-[#475569] leading-relaxed md:text-base">
              Everything you need to know about our services, process, and long-term support.
            </p>
          </div>

          <div className="mt-8 h-px bg-[#dce1e8]" />
        </div>

        {/* Accordion */}
        <div className="overflow-hidden rounded-sm">
          {faqItems.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={item.number}
                style={{ backgroundColor: item.color }}
                className="transition-all duration-500"
              >
                <button
                  onClick={() => handleClick(index)}
                  className={`w-full text-left px-6 sm:px-8 md:px-12 transition-all duration-500 ${
                    isOpen ? "pt-8 md:pt-10 pb-4" : "py-6 md:py-8"
                  }`}
                >
                  <div className="grid grid-cols-[40px_30px_1fr_30px] items-center md:grid-cols-[55px_45px_1fr_50px]">
                    <span className="text-xs font-semibold tracking-widest text-[#263246] md:text-sm">
                      {item.number}
                    </span>

                    <span className="text-base text-[#263246] md:text-xl">→</span>

                    <h3
                      className={`pr-2 text-lg text-[#101827] sm:text-xl md:text-2xl lg:text-3xl ${
                        isOpen ? "font-semibold text-[#0038A8]" : "font-normal"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <span className="text-xl text-right text-[#101827] md:text-2xl">
                      {isOpen ? "×" : "→"}
                    </span>
                  </div>
                </button>

                {/* Open content */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    isOpen
                      ? "max-h-[300px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-8 sm:px-8 md:px-12 md:pb-10">
                    <p className="ml-[70px] max-w-[850px] text-sm leading-relaxed text-[#263246] sm:text-base md:ml-[100px] md:text-lg lg:text-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
} 