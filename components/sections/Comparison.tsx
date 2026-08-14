"use client";

const comparisonData = [
  {
    feature: "Website Development",
    other: "Basic templates & limited customization",
    us: "Custom, high-performance websites",
  },
  {
    feature: "UI/UX Design",
    other: "Standard layouts",
    us: "Conversion-focused UI/UX",
  },
  {
    feature: "SEO",
    other: "Basic SEO setup",
    us: "Technical + On-Page + Growth SEO",
  },
  {
    feature: "Digital Marketing",
    other: "Generic campaigns",
    us: "Data-driven marketing strategies",
  },
  {
    feature: "Website Performance",
    other: "Standard optimization",
    us: "Speed & Core Web Vitals focused",
  },
  {
    feature: "Support",
    other: "Limited support",
    us: "Dedicated ongoing support",
  },
  {
    feature: "Scalability",
    other: "Difficult to scale",
    us: "Built for future growth",
  },
];

export default function Comparison() {
  return (
    <section className="bg-[#f2f2f2] px-5 py-16 font-sans antialiased md:px-10 lg:py-20">
      <div className="mx-auto max-w-5xl font-sans">
        {/* =========================================
            HEADING
        ========================================== */}
        <div className="mb-10 text-center font-sans">
          <h2 className="font-sans text-4xl font-extrabold tracking-tight text-[#111827] md:text-5xl">
            Why Choose{" "}
            <span className="italic font-bold">The Website Makers?</span>
          </h2>

          <p className="mt-3 font-sans text-xl font-bold text-[#111827]">
            The Website Makers
            <br />
            <span className="font-sans text-lg font-black tracking-widest text-black/60">
              VS
            </span>
            <br />
            <span className="font-sans text-lg font-bold">Other Agencies</span>
          </p>
        </div>

        {/* =========================================
            COMPARISON GRID
        ========================================== */}
        <div className="grid grid-cols-[140px_1fr_1fr] gap-3 font-sans sm:grid-cols-[160px_1fr_1fr] md:grid-cols-[190px_1fr_1fr]">
          {/* =======================================
              FEATURE LABELS
          ======================================== */}
          <div className="pt-[95px] font-sans">
            {comparisonData.map((item) => (
              <div
                key={item.feature}
                className="flex h-[74px] items-center border-b border-black/30 pr-2 font-sans"
              >
                <span className="font-sans text-xs font-bold italic leading-tight text-[#111827] md:text-sm">
                  {item.feature}
                </span>
              </div>
            ))}
          </div>

          {/* =======================================
              OTHER AGENCIES
          ======================================== */}
          <div className="rounded-2xl border-2 border-black bg-white p-5 font-sans shadow-[4px_5px_0px_#111] md:p-6">
            <h3 className="font-sans text-lg font-extrabold italic text-[#111827] md:text-xl">
              Other Agencies
            </h3>

            <div className="mt-8 border-t border-black pt-2 font-sans">
              {comparisonData.map((item) => (
                <div
                  key={item.feature}
                  className="flex h-[74px] items-center gap-2.5 font-sans md:gap-3"
                >
                  {/* X Icon */}
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center font-sans text-xs font-black text-rose-500">
                    ✕
                  </span>

                  {/* Description */}
                  <span className="font-sans text-xs font-medium leading-tight text-[#111827] md:text-sm md:leading-relaxed">
                    {item.other}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* =======================================
              THE WEBSITE MAKERS (YELLOW HIGHLIGHT)
          ======================================== */}
          <div
            className="relative overflow-hidden rounded-2xl border-2 border-black bg-[#FFE957] p-5 font-sans shadow-[6px_7px_0px_#111] md:p-6"
            style={{
              backgroundImage: `
                linear-gradient(
                  rgba(0, 0, 0, 0.08) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  rgba(0, 0, 0, 0.08) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "22px 22px",
            }}
          >
            {/* GREEN RIBBON BACKGROUND SVG */}
            <svg
              className="pointer-events-none absolute -right-2 -top-2 z-0 h-[80%] w-[85%]"
              viewBox="0 0 320 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M -20 0 C 100 100 280 140 250 250 C 220 340 140 300 170 240 C 200 180 300 190 320 340 L 340 450"
                stroke="#10fe71"
                strokeWidth="28"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* TITLE */}
            <h3 className="relative z-10 font-sans text-lg font-black italic text-black md:text-xl">
              The Website Makers
            </h3>

            {/* BENEFITS */}
            <div className="relative z-10 mt-8 border-t border-black/70 pt-2 font-sans">
              {comparisonData.map((item) => (
                <div
                  key={item.feature}
                  className="flex h-[74px] items-center gap-2.5 font-sans md:gap-3"
                >
                  {/* Check Circle */}
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-black font-sans text-[10px] font-black text-[#FFE957]">
                    ✓
                  </span>

                  {/* Benefit Text */}
                  <span className="font-sans text-xs font-bold leading-tight text-black md:text-sm md:leading-relaxed">
                    {item.us}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}