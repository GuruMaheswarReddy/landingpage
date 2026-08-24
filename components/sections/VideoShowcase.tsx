"use client";

import { useRef, useState } from "react";

const videos = [
  {
    id: "video-1",
    number: "01",
    title: "Client Success Stories",
    description:
      "Discover real experiences and success stories from our clients.",
    video: "/video1dm.mp4",
  },
  {
    id: "video-2",
    number: "02",
    title: "Digital Marketing",
    description:
      "See how creative digital marketing strategies help brands grow online.",
    video: "/video2dm.mp4",
  },
  {
    id: "video-3",
    number: "03",
    title: "Our Creative Work",
    description:
      "Explore our creative approach to websites, branding, and digital experiences.",
    video: "/video3dm.mp4",
  },
  {
    id: "video-4",
    number: "04",
    title: "SEO & Ranking Strategies",
    description:
      "Learn how effective SEO practices drive organic traffic and boost visibility.",
    video: "/websitevideo.mp4",
  },
];

export default function VideoShowcase() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  /* =====================================================
     PLAY / PAUSE VIDEO
  ===================================================== */

  const toggleVideo = async (index: number) => {
    const selectedVideo = videoRefs.current[index];

    if (!selectedVideo) return;

    // Pause every other video
    videoRefs.current.forEach((video, videoIndex) => {
      if (video && videoIndex !== index) {
        video.pause();
      }
    });

    if (selectedVideo.paused) {
      try {
        await selectedVideo.play();
        setPlayingIndex(index);
      } catch (error) {
        console.error("Unable to play video:", error);
      }
    } else {
      selectedVideo.pause();
      setPlayingIndex(null);
    }
  };

  /* =====================================================
     VIDEO PAUSE EVENT
  ===================================================== */

  const handlePause = (index: number) => {
    if (playingIndex === index) {
      setPlayingIndex(null);
    }
  };

  return (
    <section
      id="success-stories"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#0A0A0A]
        py-16
        font-sans
        sm:py-20
        md:py-24
      "
      style={{
        backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }}
    >
      <div className="mx-auto max-w-[1350px]">

        {/* =====================================================
            SIMPLE SECTION HEADER
        ===================================================== */}

        <div className="mb-12 text-center px-5 sm:px-8">
          <h2
            className="
              text-[28px]
              font-semibold
              tracking-tight
              text-white
              sm:text-[36px]
              md:text-[42px]
            "
          >
            Our Success Stories
          </h2>
        </div>

        {/* =====================================================
            MOBILE CAROUSEL & DESKTOP GRID
        ===================================================== */}

        <div
          className="
            flex
            overflow-x-auto
            snap-x
            snap-mandatory
            gap-4
            px-5
            pb-4
            scrollbar-none
            [-ms-overflow-style:none]
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden

            sm:px-8
            sm:gap-6

            lg:grid
            lg:grid-cols-4
            lg:gap-5
            lg:overflow-visible
            lg:px-10
            xl:gap-6
          "
        >
          {videos.map((item, index) => {
            const isPlaying = playingIndex === index;

            return (
              <div
                key={item.id}
                className="
                  group
                  relative
                  flex-shrink-0
                  w-[260px]
                  snap-start
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/10
                  bg-black
                  shadow-[0_12px_35px_rgba(0,0,0,0.5)]
                  transition-all
                  duration-500

                  hover:-translate-y-1
                  hover:border-white/25
                  hover:shadow-[0_18px_45px_rgba(0,0,0,0.7)]

                  sm:w-[290px]
                  sm:rounded-[22px]

                  lg:w-full
                "
              >
                {/* =================================================
                    VIDEO CONTAINER
                ================================================* */}

                <div
                  className="
                    relative
                    aspect-[9/16]
                    w-full
                    overflow-hidden
                    bg-black
                  "
                >
                  <video
                    ref={(element) => {
                      videoRefs.current[index] = element;
                    }}
                    src={item.video}
                    muted
                    playsInline
                    loop
                    preload="auto"
                    onPause={() => handlePause(index)}
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-[1.02]
                    "
                  />

                  {/* =================================================
                      GRADIENT
                  ================================================* */}

                  <div
                    className={`
                      pointer-events-none
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/85
                      via-black/15
                      to-black/10
                      transition-opacity
                      duration-500

                      ${
                        isPlaying
                          ? "opacity-40"
                          : "opacity-75"
                      }
                    `}
                  />

                  {/* =================================================
                      NUMBER
                  ================================================* */}

                  <div
                    className="
                      absolute
                      left-4
                      top-4
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-full
                      bg-white/10
                      text-[10px]
                      font-bold
                      text-white
                      shadow-sm
                      backdrop-blur-md
                      border
                      border-white/15
                    "
                  >
                    {item.number}
                  </div>

                  {/* =================================================
                      PLAY / PAUSE BUTTON
                  ================================================* */}

                  <button
                    type="button"
                    onClick={() => toggleVideo(index)}
                    aria-label={
                      isPlaying
                        ? `Pause ${item.title}`
                        : `Play ${item.title}`
                    }
                    className={`
                      absolute
                      left-1/2
                      top-1/2
                      flex
                      h-14
                      w-14
                      -translate-x-1/2
                      -translate-y-1/2
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/30
                      bg-black/65
                      text-white
                      shadow-xl
                      backdrop-blur-sm
                      transition-all
                      duration-300

                      sm:h-16
                      sm:w-16

                      ${
                        isPlaying
                          ? "scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                          : "scale-100 opacity-100 hover:scale-110"
                      }
                    `}
                  >
                    {isPlaying ? (
                      <span className="flex gap-1">
                        <span className="h-4 w-1 rounded-full bg-white" />
                        <span className="h-4 w-1 rounded-full bg-white" />
                      </span>
                    ) : (
                      <span className="ml-1 text-xl sm:text-2xl">
                        ▶
                      </span>
                    )}
                  </button>

                  {/* =================================================
                      BOTTOM CONTENT
                  ================================================* */}

                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      right-0
                      p-5

                      sm:p-6
                    "
                  >
                    <h3
                      className="
                        text-lg
                        font-semibold
                        leading-snug
                        text-white

                        sm:text-xl
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-2
                        line-clamp-2
                        text-[11px]
                        leading-5
                        text-white/70

                        sm:text-xs
                      "
                    >
                      {item.description}
                    </p>

                    <div
                      className="
                        mt-3
                        flex
                        items-center
                        gap-2
                      "
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff6600]" />

                      <span
                        className="
                          text-[9px]
                          font-semibold
                          uppercase
                          tracking-[0.15em]
                          text-white/70
                        "
                      >
                        {isPlaying
                          ? "Playing"
                          : "Watch Video"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* =====================================================
            BOTTOM MESSAGE
        ===================================================== */}

        <div
          className="
            mt-10
            text-center
            px-5
            sm:px-8
            sm:mt-12
          "
        >
          <p
            className="
              text-xs
              text-white/50
              sm:text-sm
            "
          >
            Real work. Real results. Real experiences.
          </p>
        </div>
      </div>
    </section>
  );
}