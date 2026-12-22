import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";

export const PromoVideoSrc =
  "https://srmv3hwgh7povj6s.public.blob.vercel-storage.com/POD360-Promo-4K%20%281%29.mp4";
export const DemoVideoSrc =
  "https://srmv3hwgh7povj6s.public.blob.vercel-storage.com/POD360-Demo-4K-v2%20%281%29.mp4";

const formatVideoTime = (secs: number) => {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

export const PROMO_CAPTIONS: { start: number; end: number; text: string }[] = [
  {
    start: 0.0,
    end: 4.5,
    text: "Every year, organizations invest heavily in new technology.",
  },
  {
    start: 4.5,
    end: 9.2,
    text: "But one question is surprisingly hard to answer:",
  },
  { start: 9.2, end: 11.0, text: "Is it working?" },
  { start: 11.0, end: 13.2, text: "Are people really adopting it?" },
  { start: 13.2, end: 16.0, text: "Is performance really improving?" },
  { start: 16.0, end: 19.0, text: "Are the intended benefits being realized?" },
  { start: 19.0, end: 23.0, text: "For most leaders, it's a guess." },
  { start: 23.5, end: 27.0, text: "POD-360 is a game changer." },
  {
    start: 27.0,
    end: 31.5,
    text: "It's purpose-built for organizations on a full digital technology journey,",
  },
  {
    start: 31.5,
    end: 36.5,
    text: "looking for a strategic partner in benefits realization and change management.",
  },
  {
    start: 36.5,
    end: 42.5,
    text: "Our secure, proprietary platform, built and hosted in Canada, takes a full holistic view of change performance,",
  },
  {
    start: 42.5,
    end: 47.5,
    text: "from your people, operations, and digital investment perspectives.",
  },
  {
    start: 47.5,
    end: 52.0,
    text: "It connects your strategy, your people, and your technology investment",
  },
  { start: 52.0, end: 55.5, text: "to outcomes you can measure and improve." },
  {
    start: 55.5,
    end: 59.5,
    text: "And it works for any digital transformation:",
  },
  { start: 59.5, end: 62.0, text: "a new CRM," },
  { start: 62.0, end: 64.2, text: "an ERP rollout," },
  { start: 64.2, end: 66.5, text: "AI tools." },
  { start: 66.5, end: 69.2, text: "POD-360 looks at three things:" },
  { start: 69.2, end: 72.0, text: "the conditions people work in," },
  { start: 72.0, end: 74.2, text: "how they actually work," },
  { start: 74.2, end: 77.2, text: "and the results that follow." },
  {
    start: 77.2,
    end: 81.5,
    text: "All checked at every stage, from baseline to target,",
  },
  {
    start: 81.5,
    end: 86.5,
    text: "so your people, operations, and digital investments are supported and improved",
  },
  { start: 86.5, end: 90.2, text: "well beyond implementation and go-live." },
  {
    start: 90.2,
    end: 93.5,
    text: "Transformation isn't about the technology you implement.",
  },
  { start: 93.5, end: 96.8, text: "It's about the value you create." },
  {
    start: 96.8,
    end: 101.5,
    text: "With POD-360, measure what matters — and transform with purpose.",
  },
  { start: 101.5, end: 105.0, text: "Want to see POD-360 in action?" },
  { start: 105.0, end: 108.5, text: "Watch the short demo." },
];

export const DEMO_CAPTIONS: { start: number; end: number; text: string }[] = [
  {
    start: 0.0,
    end: 4.0,
    text: "Meet three professionals working toward a common goal:",
  },
  {
    start: 4.0,
    end: 7.8,
    text: "turning digital transformation into measurable business value.",
  },
  {
    start: 7.8,
    end: 12.6,
    text: "In this example, we explore a Microsoft 365 and Copilot transformation.",
  },
  {
    start: 12.6,
    end: 18.2,
    text: "However, POD-360 is designed to measure the success of any digital transformation initiative.",
  },
  {
    start: 18.2,
    end: 24.5,
    text: "With POD-360, teams connect strategic objectives, technology adoption, and measurable business outcomes",
  },
  { start: 24.5, end: 27.5, text: "in one integrated platform." },
  {
    start: 27.5,
    end: 31.8,
    text: "Maya starts with the end in mind. What does success look like?",
  },
  {
    start: 31.8,
    end: 35.8,
    text: "Here, it's people collaborating with confidence,",
  },
  {
    start: 35.8,
    end: 39.2,
    text: "and spending less time hunting for information.",
  },
  {
    start: 39.2,
    end: 42.6,
    text: "She shares the business case and change plan.",
  },
  {
    start: 42.6,
    end: 46.8,
    text: "POD Insights AI turns them into a measurement plan — in seconds.",
  },
  { start: 46.8, end: 50.2, text: "Maya stays in control." },
  {
    start: 50.2,
    end: 53.5,
    text: "She keeps what fits, and changes what doesn't.",
  },
  { start: 53.5, end: 56.5, text: "One target stands out:" },
  { start: 56.5, end: 60.5, text: "cutting search time from 12 seconds to 6." },
  { start: 60.5, end: 63.0, text: "Now it's Avery's turn." },
  { start: 63.0, end: 66.2, text: "A few quick, confidential questions." },
  {
    start: 66.2,
    end: 71.2,
    text: "No scores, no judgment — just an honest view of how the change feels.",
  },
  { start: 71.2, end: 76.2, text: "Avery is one of 912 people who respond." },
  { start: 76.2, end: 79.0, text: "And here's what they're saying:" },
  { start: 79.0, end: 82.0, text: "Overall, things are improving." },
  {
    start: 82.0,
    end: 87.2,
    text: "But employees feel less supported by their managers than managers think.",
  },
  {
    start: 87.2,
    end: 91.2,
    text: "That's a gap you'd never see in a login report.",
  },
  {
    start: 91.2,
    end: 95.5,
    text: "POD Insights AI turns data into actionable insights,",
  },
  {
    start: 95.5,
    end: 101.2,
    text: "helping teams understand where to focus their efforts and accelerate benefits realization.",
  },
  {
    start: 101.2,
    end: 107.8,
    text: "It recommends manager reinforcement, including training and employee coaching, to improve adoption and usage.",
  },
  { start: 107.8, end: 111.5, text: "Maya assigns an owner — and a date." },
  {
    start: 111.5,
    end: 116.8,
    text: "Due to targeted training and coaching on search capabilities in Copilot,",
  },
  {
    start: 116.8,
    end: 122.8,
    text: "instead of outdated approaches, search time dropped from 12 seconds to 8.",
  },
  { start: 122.8, end: 126.5, text: "James connects it to the business." },
  {
    start: 126.5,
    end: 130.5,
    text: "He adds the usage data — every number traceable.",
  },
  {
    start: 130.5,
    end: 136.5,
    text: "At the next review, active adoption is up to 76%.",
  },
  {
    start: 136.5,
    end: 141.5,
    text: "Leadership now has a clear view of what's working, where intervention is needed,",
  },
  {
    start: 141.5,
    end: 146.5,
    text: "and whether the investment is delivering its intended value.",
  },
  { start: 146.5, end: 150.2, text: "Whatever your digital transformation," },
  {
    start: 150.2,
    end: 155.8,
    text: "POD-360 helps you connect adoption and performance to measurable business outcomes.",
  },
  {
    start: 155.8,
    end: 162.5,
    text: "So you can see what's working, where to act, and whether your investment is delivering value.",
  },
  { start: 162.5, end: 165.5, text: "POD-360." },
  { start: 165.5, end: 168.0, text: "Measure your investment." },
  { start: 168.0, end: 170.5, text: "Realize your benefits." },
  { start: 170.5, end: 173.5, text: "Sustain your transformation." },
  {
    start: 173.5,
    end: 178.0,
    text: "Get in touch today to set up a discovery call,",
  },
  {
    start: 178.0,
    end: 183.5,
    text: "and see how POD-360 can work for you and your organization.",
  },
];

export const BrandedPromoVideoPlayer = ({
  videoRef,
  containerRef,
  src = PromoVideoSrc,
  captions = PROMO_CAPTIONS,
  initialMuted = true,
  videoClassName = "object-cover",
  roundedClass = "",
  hoverOnlyDesktop = false,
  endCta,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  src?: string;
  captions?: { start: number; end: number; text: string }[];
  initialMuted?: boolean;
  videoClassName?: string;
  roundedClass?: string;
  hoverOnlyDesktop?: boolean;
  endCta?: { label: string; onClick: () => void };
}) => {
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isEnded, setIsEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(captions.length > 0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || initialMuted) return;
    v.muted = false;
    setIsMuted(false);
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        v.muted = true;
        setIsMuted(true);
        v.play().catch(() => {});
      });
    }
  }, [initialMuted, videoRef]);

  useEffect(() => {
    const onFsChange = () => {
      const active = Boolean(
        document.fullscreenElement ||
        (document as unknown as { webkitFullscreenElement?: Element })
          .webkitFullscreenElement,
      );
      setIsFullscreen(active);
      if (!active) {
        try {
          (
            screen.orientation as unknown as { unlock?: () => void }
          )?.unlock?.();
        } catch {
          // Ignore on browsers that don't support orientation unlock
        }
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("webkitfullscreenchange", onFsChange);
    };
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.ended || isEnded) {
      v.currentTime = 0;
      setIsEnded(false);
      v.play();
      setIsPlaying(true);
      return;
    }
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (v) {
      v.currentTime = nextTime;
      if (isEnded && nextTime < (v.duration || duration)) {
        setIsEnded(false);
      }
    }
  };

  const handleSpeedSelect = (rate: number) => {
    const v = videoRef.current;
    setPlaybackRate(rate);
    if (v) v.playbackRate = rate;
    setShowSpeedMenu(false);
  };

  const toggleFullscreen = async () => {
    const el = (containerRef.current || videoRef.current) as
      | (HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void })
      | null;
    const videoEl = videoRef.current as
      | (HTMLVideoElement & {
          webkitEnterFullscreen?: () => void;
          webkitExitFullscreen?: () => void;
        })
      | null;
    const doc = document as Document & {
      webkitFullscreenElement?: Element;
      webkitExitFullscreen?: () => Promise<void> | void;
    };

    if (!el) return;

    const currentlyFullscreen = Boolean(
      doc.fullscreenElement || doc.webkitFullscreenElement,
    );

    if (currentlyFullscreen) {
      try {
        (screen.orientation as unknown as { unlock?: () => void })?.unlock?.();
      } catch {
        // Ignore
      }
      if (doc.exitFullscreen) {
        await doc.exitFullscreen().catch(() => {});
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
      }
      return;
    }

    const isMobileOrTablet =
      window.innerWidth < 1024 ||
      window.matchMedia("(pointer: coarse)").matches;

    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      } else if (videoEl?.webkitEnterFullscreen) {
        // iOS Safari native fullscreen (supports landscape rotation automatically)
        videoEl.webkitEnterFullscreen();
        return;
      }

      if (isMobileOrTablet) {
        const orientation = screen.orientation as unknown as {
          lock?: (mode: string) => Promise<void>;
        };
        if (orientation?.lock) {
          try {
            await orientation.lock("landscape-primary");
          } catch {
            try {
              await orientation.lock("landscape");
            } catch {
              // Browser/OS prevented orientation lock
            }
          }
        }
      }
    } catch {
      // Fallback to native iOS/mobile video fullscreen if container fullscreen is rejected
      if (videoEl?.webkitEnterFullscreen) {
        videoEl.webkitEnterFullscreen();
      }
    }
  };

  const progressPct =
    duration > 0
      ? Math.min(100, Math.max(0, (currentTime / duration) * 100))
      : 0;

  return (
    <>
      <video
        ref={videoRef}
        onClick={togglePlay}
        onPlay={() => {
          setIsPlaying(true);
          setIsEnded(false);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setIsEnded(true);
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime || 0);
          if (!duration && e.currentTarget.duration) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
        className={`w-full h-full cursor-pointer ${
          isFullscreen
            ? "object-contain bg-black rounded-none"
            : `${videoClassName} ${roundedClass}`
        }`}
        src={src}
        autoPlay
        muted={initialMuted}
        playsInline
        preload="metadata"
      >
        Your browser does not support the video tag.
      </video>

      {/* Center Branded Play Button + Optional Next-Step CTA when finished (no loop) */}
      {isEnded && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 sm:gap-4 bg-[#0f2438]/25 backdrop-blur-[1px] px-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Replay video"
            className="pointer-events-auto group/play flex items-center justify-center w-16 h-11 sm:w-20 sm:h-14 rounded-lg bg-gradient-to-br from-[#1a3652]/95 via-[#254e77]/95 to-[#448cd2]/95 hover:from-[#254e77] hover:to-[#448cd2] text-white shadow-[0_10px_24px_rgba(26,54,82,0.45)] border border-white/25 backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Icon
              icon="solar:play-bold"
              className="w-5 h-5 sm:w-7 sm:h-7 translate-x-0.5 text-white drop-shadow-sm transition-transform duration-200 group-hover/play:scale-110"
            />
          </button>
          {endCta && (
            <button
              type="button"
              onClick={endCta.onClick}
              className="pointer-events-auto group/cta flex items-center gap-1.5 rounded-full bg-white hover:bg-[#f0f7ff] text-[var(--dark-primary-color)] px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold uppercase tracking-wide shadow-[0_10px_28px_rgba(26,54,82,0.35)] border border-white/80 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>{endCta.label}</span>
              <Icon
                icon="mynaui:arrow-right-circle-solid"
                className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--primary-color)] -rotate-45 group-hover/cta:rotate-0 transition-transform duration-300"
              />
            </button>
          )}
        </div>
      )}

      {/* Real Synced Closed Captions Overlay when CC is enabled */}
      {captionsEnabled &&
        captions.length > 0 &&
        (() => {
          const activeCue = captions.find(
            (c) => currentTime >= c.start && currentTime < c.end,
          );
          if (!activeCue) return null;
          const barAutoHidesDesktop =
            hoverOnlyDesktop && isPlaying && !isEnded && !showSpeedMenu;
          return (
            <div
              className={`pointer-events-none absolute inset-x-3 sm:inset-x-6 z-20 flex justify-center transition-[bottom] duration-300 ${
                barAutoHidesDesktop
                  ? "bottom-9 sm:bottom-11 lg:bottom-3 lg:group-hover:bottom-11"
                  : "bottom-9 sm:bottom-11"
              }`}
            >
              <div className="w-fit max-w-full sm:max-w-[84%] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-[4px] bg-black/80 text-white text-[13px] sm:text-[15px] md:text-base font-medium text-center shadow-md leading-snug">
                {activeCue.text}
              </div>
            </div>
          );
        })()}

      {/* POD-360 Branded Slim Bottom Control & Scrub Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute bottom-0 left-0 right-0 z-30 flex items-center gap-1.5 sm:gap-2.5 px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-b-[inherit] bg-gradient-to-r from-[#1a3652]/95 via-[#254e77]/95 to-[#1a3652]/95 backdrop-blur-md border-t border-white/10 text-white select-none transition-opacity duration-300 ${
          hoverOnlyDesktop && isPlaying && !isEnded && !showSpeedMenu
            ? "opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            : "opacity-100"
        }`}
      >
        {/* Play / Pause / Replay */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={
            isEnded ? "Replay video" : isPlaying ? "Pause video" : "Play video"
          }
          className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-white/15 transition cursor-pointer shrink-0"
        >
          {isEnded ? (
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-none stroke-current"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          ) : isPlaying ? (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <rect x="6" y="4" width="4.2" height="16" rx="1" />
              <rect x="13.8" y="4" width="4.2" height="16" rx="1" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-current translate-x-[0.5px]"
            >
              <path d="M6.5 4.2c0-.9.98-1.45 1.75-.98l11.2 6.8a1.15 1.15 0 0 1 0 1.96l-11.2 6.8c-.77.47-1.75-.08-1.75-.98V4.2Z" />
            </svg>
          )}
        </button>

        {/* Elapsed Time */}
        <div className="text-[11px] sm:text-[12px] font-bold tabular-nums tracking-tight whitespace-nowrap shrink-0 text-white">
          {formatVideoTime(currentTime)}
        </div>

        {/* Interactive Scrub Bar */}
        <div className="relative flex-1 flex items-center h-4 sm:h-5 group/scrub">
          <div className="w-full h-[2.5px] rounded-full bg-white/35 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-75"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {/* Glowing White Scrub Thumb */}
          <div
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.95)] transition-transform group-hover/scrub:scale-125"
            style={{ left: `${progressPct}%` }}
          />
          <input
            type="range"
            aria-label="Seek video timeline"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        {/* Right Utility Controls: CC, Mute, Gear (Speed), Fullscreen */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Closed Captions (CC) */}
          {captions.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const next = !captionsEnabled;
                setCaptionsEnabled(next);
                const tracks = videoRef.current?.textTracks;
                if (tracks && tracks.length > 0) {
                  for (let i = 0; i < tracks.length; i++) {
                    tracks[i].mode = next ? "showing" : "hidden";
                  }
                }
              }}
              aria-label={
                captionsEnabled ? "Disable captions" : "Enable captions"
              }
              title={captionsEnabled ? "Captions On" : "Captions Off"}
              className={`flex items-center justify-center w-7 h-5 rounded-[4px] transition cursor-pointer ${
                captionsEnabled
                  ? "text-white opacity-100"
                  : "text-white/55 hover:text-white/90"
              }`}
            >
              <svg viewBox="0 0 28 20" className="w-[22px] h-[16px]">
                <rect
                  x="1.2"
                  y="1.2"
                  width="25.6"
                  height="17.6"
                  rx="3.5"
                  fill={captionsEnabled ? "rgba(255,255,255,0.16)" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <text
                  x="14"
                  y="13.5"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  letterSpacing="-0.3"
                >
                  CC
                </text>
              </svg>
            </button>
          )}

          {/* Mute / Unmute */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            title={isMuted ? "Unmute" : "Mute"}
            className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-white/15 transition cursor-pointer"
          >
            {isMuted ? (
              <svg
                viewBox="0 0 24 24"
                className="w-[17px] h-[17px] fill-current"
              >
                <path d="M3 9v6h4l5 4V5L7 9H3Z" />
                <path
                  d="M16 9.5l5 5m0-5l-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-[17px] h-[17px] fill-current"
              >
                <path d="M3 9v6h4l5 4V5L7 9H3Z" />
                <path
                  d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.8a8.8 8.8 0 0 1 0 12.4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          {/* Speed Selector (Hollow Gear) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowSpeedMenu((prev) => !prev)}
              aria-label="Playback speed"
              title={`Playback speed (${playbackRate}x)`}
              className={`flex items-center justify-center w-6 h-6 rounded-full transition cursor-pointer ${
                showSpeedMenu ? "bg-white/25" : "hover:bg-white/15"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-[17px] h-[17px] fill-none stroke-current"
                strokeWidth="2.1"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 3.2v2.3M12 18.5v2.3M3.2 12h2.3M18.5 12h2.3M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6" />
              </svg>
            </button>
            {showSpeedMenu && (
              <div className="absolute bottom-8 right-0 z-40 bg-[#1a3652]/95 backdrop-blur-md border border-white/20 rounded-lg shadow-2xl py-1 min-w-[84px]">
                {PLAYBACK_SPEEDS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => handleSpeedSelect(rate)}
                    className={`w-full text-left px-2.5 py-1 text-[11px] font-bold flex items-center gap-1.5 hover:bg-[#448cd2]/40 transition cursor-pointer ${
                      playbackRate === rate
                        ? "text-white bg-white/15"
                        : "text-white/90"
                    }`}
                  >
                    <span className="w-3 inline-flex items-center justify-center">
                      {playbackRate === rate && (
                        <Icon icon="lucide:check" width={12} />
                      )}
                    </span>
                    <span>{rate}x</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Fullscreen (4 Corners + Center Screen Frame) */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen video"}
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-white/15 transition cursor-pointer"
          >
            {isFullscreen ? (
              <svg
                viewBox="0 0 24 24"
                className="w-[17px] h-[17px] fill-none stroke-current"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-[17px] h-[17px] fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
                <rect x="8.2" y="9" width="7.6" height="6" rx="1" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </>
  );
};
