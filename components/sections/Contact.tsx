"use client";

import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      service: formData.get("service"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {
        setStatus({
          type: "success",
          message: "Inquiry sent successfully! We'll get back to you soon.",
        });
        form.reset();
      } else {
        setStatus({
          type: "error",
          message: result.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        message: "Network error. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-[#f2f2f2] px-4 py-12 font-sans text-black antialiased sm:py-16 md:py-20"
    >
      {/* Main Yellow Card */}
      <div
        className="
          relative mx-auto max-w-4xl overflow-hidden
          rounded-[24px]
          border-[3px] border-black
          bg-[#ffd600]
          p-6
          shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
          sm:p-10
          md:p-12
          md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]
        "
      >
        {/* Halftone Dot Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#000 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        <div className="relative z-10 font-sans">
          {/* Header Typography */}
          <div className="mb-8 text-center">
            <h2
              className="
                font-sans text-4xl font-black
                tracking-tight text-black
                sm:text-5xl md:text-6xl
              "
            >
              Get in touch.
            </h2>

            <p
              className="
                mx-auto mt-3 max-w-md
                font-sans text-sm font-semibold
                leading-relaxed text-black/80
                sm:text-base
              "
            >
              Tell us about your project and let&apos;s make it happen.
            </p>
          </div>

          {/* Feedback Banner */}
          {status && (
            <div
              className={`mb-6 rounded-lg border-[3px] border-black p-4 font-sans text-sm font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                status.type === "success"
                  ? "bg-emerald-400 text-black"
                  : "bg-rose-400 text-black"
              }`}
              role="alert"
            >
              {status.type === "success" ? "✅ " : "❌ "}
              {status.message}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mx-auto space-y-5">
            {/* Name + Email */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="
                    mb-1.5 block
                    font-sans text-xs font-black
                    uppercase tracking-wider text-black
                  "
                >
                  Your Name <span className="text-rose-600">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="
                    w-full rounded-lg border-[3px] border-black
                    bg-white px-4 py-3
                    font-sans text-sm font-bold text-black
                    outline-none placeholder:font-normal placeholder:text-black/40
                    shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                    transition-all
                    focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none
                  "
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="
                    mb-1.5 block
                    font-sans text-xs font-black
                    uppercase tracking-wider text-black
                  "
                >
                  Email Address <span className="text-rose-600">*</span>
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="you@company.com"
                  className="
                    w-full rounded-lg border-[3px] border-black
                    bg-white px-4 py-3
                    font-sans text-sm font-bold text-black
                    outline-none placeholder:font-normal placeholder:text-black/40
                    shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                    transition-all
                    focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none
                  "
                />
              </div>
            </div>

            {/* Phone + Company */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="
                    mb-1.5 block
                    font-sans text-xs font-black
                    uppercase tracking-wider text-black
                  "
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  className="
                    w-full rounded-lg border-[3px] border-black
                    bg-white px-4 py-3
                    font-sans text-sm font-bold text-black
                    outline-none placeholder:font-normal placeholder:text-black/40
                    shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                    transition-all
                    focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none
                  "
                />
              </div>

              {/* Company */}
              <div>
                <label
                  htmlFor="company"
                  className="
                    mb-1.5 block
                    font-sans text-xs font-black
                    uppercase tracking-wider text-black
                  "
                >
                  Company
                </label>

                <input
                  id="company"
                  type="text"
                  name="company"
                  placeholder="Company name"
                  className="
                    w-full rounded-lg border-[3px] border-black
                    bg-white px-4 py-3
                    font-sans text-sm font-bold text-black
                    outline-none placeholder:font-normal placeholder:text-black/40
                    shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                    transition-all
                    focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none
                  "
                />
              </div>
            </div>

            {/* Service */}
            <div>
              <label
                htmlFor="service"
                className="
                  mb-1.5 block
                  font-sans text-xs font-black
                  uppercase tracking-wider text-black
                "
              >
                What service are you looking for?{" "}
                <span className="text-rose-600">*</span>
              </label>

              <select
                id="service"
                name="service"
                required
                defaultValue=""
                className="
                  w-full cursor-pointer rounded-lg border-[3px] border-black
                  bg-white px-4 py-3
                  font-sans text-sm font-bold text-black
                  outline-none
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                  transition-all
                  focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none
                "
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option value="Website Development">Website Development</option>
                <option value="App Development">App Development</option>
                <option value="Software Development">Software Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="E-commerce Development">E-commerce Development</option>
                <option value="SEO">SEO</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Branding">Branding</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="
                  mb-1.5 block
                  font-sans text-xs font-black
                  uppercase tracking-wider text-black
                "
              >
                Tell us about your project{" "}
                <span className="text-rose-600">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Project requirements, goals, timeline..."
                className="
                  w-full resize-none rounded-lg border-[3px] border-black
                  bg-white px-4 py-3
                  font-sans text-sm font-bold text-black
                  outline-none placeholder:font-normal placeholder:text-black/40
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                  transition-all
                  focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none
                "
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={loading}
                className="
                  w-full rounded-full border-[3px] border-black
                  bg-white px-8 py-3.5
                  font-sans text-sm font-black uppercase tracking-wider text-black
                  shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]
                  transition-all
                  hover:translate-x-1 hover:translate-y-1 hover:shadow-none
                  active:bg-slate-100
                  disabled:cursor-not-allowed disabled:opacity-50
                  sm:w-auto
                "
              >
                {loading ? "Sending..." : "Send Inquiry →"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}