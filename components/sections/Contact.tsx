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
      className="bg-[#F8FAFC] px-4 py-16 font-sans text-slate-900 antialiased sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-2xl bg-white rounded-[32px] border border-slate-200/80 shadow-[0_20px_40px_rgba(0,0,0,0.04)] p-8 sm:p-12">
        
        {/* Header Typography */}
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold text-[#FF5A00] uppercase tracking-widest mb-3">
            Get in touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Let&apos;s build something great together
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
            Fill out the form below and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        {/* Feedback Banner */}
        {status && (
          <div
            className={`mb-6 rounded-2xl border p-4 text-sm font-medium ${
              status.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
            role="alert"
          >
            {status.type === "success" ? "✨ " : "⚠️ "}
            {status.message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name + Email */}
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Your Name <span className="text-[#FF5A00]">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="John Doe"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-[#FF5A00] focus:ring-2 focus:ring-[#FF5A00]/10"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Email Address <span className="text-[#FF5A00]">*</span>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="john@company.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-[#FF5A00] focus:ring-2 focus:ring-[#FF5A00]/10"
              />
            </div>
          </div>

          {/* Phone + Company */}
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-[#FF5A00] focus:ring-2 focus:ring-[#FF5A00]/10"
              />
            </div>

            <div>
              <label
                htmlFor="company"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Company Name
              </label>
              <input
                id="company"
                type="text"
                name="company"
                placeholder="Company Ltd."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-[#FF5A00] focus:ring-2 focus:ring-[#FF5A00]/10"
              />
            </div>
          </div>

          {/* Service */}
          <div>
            <label
              htmlFor="service"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Service Needed <span className="text-[#FF5A00]">*</span>
            </label>
            <select
              id="service"
              name="service"
              required
              defaultValue=""
              className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-[#FF5A00] focus:ring-2 focus:ring-[#FF5A00]/10"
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
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Project Details <span className="text-[#FF5A00]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell us about your project requirements, goals, and timeline..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-[#FF5A00] focus:ring-2 focus:ring-[#FF5A00]/10"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-slate-900 hover:bg-[#FF5A00] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2 group"
            >
              <span>{loading ? "Sending..." : "Send Message"}</span>
              {!loading && (
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}