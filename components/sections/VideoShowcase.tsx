"use client";

import { useRef } from "react";

const videos = [
  {
    title: "Client Success Stories",
    video: "/videos/video1.mp4",
  },
  {
    title: "Digital Marketing",
    video: "/videos/video2.mp4",
  },
  {
    title: "Our Creative Work",
    video: "/videos/video3.mp4",
  },
  {
    title: "Placement & Growth",
    video: "/videos/video4.mp4",
  },
];

export default function VideoShowcase() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const playVideo = (index: number) => {
    const video = videoRefs.current[index];

    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#f5f5f5] px-4 py-16 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold italic text-[#111827] md:text-5xl">
            See Our Success Stories In Action
          </h2>
          <p className="mt-3 text-sm font-semibold text-gray-700 md:text-base">
            Watch how our students and partners transform their careers
          </p>
        </div>

        {/* Video Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((item, index) => (
            <div
              key={item.title}
              className="group relative aspect-[9/16] overflow-hidden rounded-[24px] border-2 border-black bg-black shadow-[4px_5px_0px_#111]"
            >
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                src={item.video}
                muted
                playsInline
                loop
                preload="metadata"
                className="h-full w-full object-cover"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />

              {/* Play Button */}
              <button
                type="button"
                onClick={() => playVideo(index)}
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/80 text-white transition hover:scale-110"
                aria-label={`Play ${item.title}`}
              >
                <span className="ml-1 text-2xl">▶</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}