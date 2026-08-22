"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqItems = [
  {
    question: "What services do you offer?",
    answer:
      "We provide website development, app and software development, SEO, digital marketing, social media marketing, and custom digital solutions designed around your business goals.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "Most websites can be completed within 1–4 weeks, depending on the project scope, number of pages, features, content, and customization required.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We can redesign your existing website with a modern interface, improved user experience, mobile responsiveness, faster performance, and a stronger visual identity.",
  },
  {
    question: "Do you provide SEO and digital marketing services?",
    answer:
      "Yes. We provide SEO and digital marketing services focused on improving your online visibility, attracting qualified traffic, increasing engagement, and generating meaningful leads.",
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer:
      "Yes. We provide ongoing technical support, security updates, performance optimization, content updates, and maintenance to keep your digital presence running smoothly.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="w-full bg-white py-20 font-sans sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        
        {/* Simple Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-[#061233] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-gray-500 sm:text-base">
            Everything you need to know about our work and process.
          </p>
        </div>

        {/* FAQ Minimalist List */}
        <div className="divide-y divide-gray-100">
          {faqItems.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div key={index} className="py-6 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between text-left outline-none group"
                >
                  <span
                    className={`text-base font-medium transition-colors sm:text-lg group-hover:text-[#ff6600] ${
                      isOpen ? "text-[#ff6600]" : "text-[#061233]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center text-gray-400">
                    <span className="text-xl font-light">
                      {isOpen ? "−" : "+"}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="pt-4 pr-10">
                        <p className="text-sm leading-relaxed text-gray-500 sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Help Prompt */}
        <div className="mt-14 text-center border-t border-gray-100 pt-8">
          <p className="text-sm text-gray-500">
            Still have questions?{" "}
            <a
              href="#contact"
              className="font-medium text-[#ff6600] underline underline-offset-4 hover:text-[#e05b00]"
            >
              Get in touch
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}