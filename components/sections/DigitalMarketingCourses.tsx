"use client";

import {
  ArrowUpRight,
  Clapperboard,
  MessageSquare,
  Sparkles,
  Video,
} from "lucide-react";

interface ImpactStory {
  id: number;
  icon: React.ReactNode;
  label: string;
  title: string;
  metric: string;
  description: string;
  href: string;
}

const impactStories: ImpactStory[] = [
  {
    id: 1,
    icon: <Clapperboard className="h-6 w-6 stroke-[1.6]" />,
    label: "REEL SCRIPTING",
    title:
      "Scroll-stopping scripts built to turn views into attention, engagement and action",
    metric: "HOOK-DRIVEN",
    description:
      "Hooks, story structure, on-screen text and CTAs crafted for short-form videos, reels and social campaigns.",
    href: "/services/reel-scripting",
  },
  {
    id: 2,
    icon: <MessageSquare className="h-6 w-6 stroke-[1.6]" />,
    label: "SOCIAL MEDIA CONTENT",
    title:
      "Captions and content designed to make every post more engaging and shareable",
    metric: "ENGAGEMENT-READY",
    description:
      "Carousel captions, post copy, storytelling frameworks and CTAs created around your audience and campaign goals.",
    href: "/services/social-media-content",
  },
  {
    id: 3,
    icon: <Sparkles className="h-6 w-6 stroke-[1.6]" />,
    label: "BRAND STORYTELLING",
    title:
      "Stories that turn your brand, people and purpose into memorable content",
    metric: "STORY-LED",
    description:
      "Founder stories, brand narratives, customer journeys and campaign scripts that build trust and emotional connection.",
    href: "/services/brand-storytelling",
  },
  {
    id: 4,
    icon: <Video className="h-6 w-6 stroke-[1.6]" />,
    label: "VIDEO CONTENT",
    title:
      "Camera-ready scripts created to make every video clear, compelling and easy to produce",
    metric: "PRODUCTION-READY",
    description:
      "Complete video scripts with hooks, scene direction, voiceover cues, on-screen text and strong calls to action.",
    href: "/services/video-content",
  },
];

export default function ImpactStoriesSection() {
  return (
    <section className="w-full bg-white px-4 py-12 font-sans sm:px-6 md:py-16 lg:px-8">
      <div className="mx-auto max-w-[1800px]">
        {/* =====================================================
            HEADER (Reduced heading size)
        ====================================================== */}
        <div className="mb-8 px-0 sm:mb-10 lg:mb-12">
          <h2 className="max-w-[800px] text-3xl font-light leading-tight tracking-tight text-[#171717] sm:text-4xl md:text-5xl lg:text-5xl">
            Smarter growth powered by
            <br />
            <span className="font-light">The Website Makers</span>
          </h2>
        </div>

        {/* =====================================================
            DESKTOP / TABLET CARDS
        ====================================================== */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {impactStories.map((story) => (
            <ImpactCard key={story.id} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
    CARD
========================================================= */

function ImpactCard({ story }: { story: ImpactStory }) {
  return (
    <a
      href={story.href}
      className="
        group
        relative
        flex
        min-h-[440px]
        flex-col
        overflow-hidden
        rounded-[4px]
        border
        border-[#cfcfcf]
        bg-white
        no-underline
        transition-all
        duration-300
        ease-out
        hover:-translate-y-[2px]
        hover:border-[#006dff]
        hover:shadow-[0_10px_30px_rgba(0,109,255,0.08)]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#006dff]
        focus-visible:ring-offset-2
      "
    >
      {/* Corner Accent */}
      <span
        className="
          pointer-events-none
          absolute
          left-[-1px]
          top-[-1px]
          z-20
          h-[24px]
          w-[24px]
          border-l-2
          border-t-2
          border-[#006dff]
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      {/* Top Content */}
      <div className="relative flex flex-1 flex-col px-5 pb-6 pt-6 sm:px-6">
        {/* Service Mark */}
        <div className="flex h-10 w-full items-center justify-between">
          <div className="flex items-center gap-2.5 text-[#111111]">
            <div className="flex h-8 w-8 items-center justify-center text-[#111111] transition-colors duration-300 group-hover:text-[#006dff]">
              {story.icon}
            </div>

            <div className="leading-tight">
              <div className="text-xs font-bold tracking-tight text-[#171717]">
                THE
              </div>
              <div className="text-xs font-bold tracking-tight text-[#171717]">
                WEBSITE MAKERS
              </div>
            </div>
          </div>
        </div>

        {/* Category Label */}
        <div className="mt-6 text-[10px] font-medium uppercase tracking-widest text-[#6a6a6a]">
          {story.label}
        </div>

        {/* Card Title (Decreased font size) */}
        <h3 className="mt-3 text-lg font-normal leading-snug tracking-tight text-[#111111] transition-colors duration-300 group-hover:text-[#080808] sm:text-xl">
          {story.title}
        </h3>
      </div>

      {/* Bottom Metric Area */}
      <div className="relative min-h-[130px] bg-[#f2f2f2] px-5 py-5 sm:px-6">
        {/* Metric */}
        <div className="text-lg font-semibold leading-none tracking-tight text-[#414141]">
          {story.metric}
        </div>

        {/* Description */}
        <p className="mt-2 pr-6 text-xs font-normal leading-relaxed text-[#59606a] sm:text-sm">
          {story.description}
        </p>

        {/* External Link Icon */}
        <div className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center text-[#006dff] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:right-5">
          <ArrowUpRight className="h-6 w-6 stroke-[1.6]" />
        </div>
      </div>
    </a>
  );
}