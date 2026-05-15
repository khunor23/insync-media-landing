"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type PhoneVideoData = {
  platform: string;
  handle: string;
  brand: string;
  hookTop: string;
  hookBottom: string;
  caption: string;
  bg: string;
  accent: string;
  metrics: { likes: string; comments: string; shares: string };
  duration: string;
  videoSrc?: string;
  posterSrc?: string;
};

// Drop MP4 files into /public/videos/ matching these paths.
// Recommended: 720x1280 (9:16), 8-15s loop, H.264, ~1-2 Mbps, muted.
const PHONE_VIDEOS: PhoneVideoData[] = [
  {
    platform: "TIKTOK",
    handle: "@salentopizza_official",
    brand: "Salento Pizza",
    hookTop: "3 hónap.",
    hookBottom: "3.2M view.",
    caption: 'Ez történt, amikor abbahagytuk a "csak posztolok" kort.',
    bg: "linear-gradient(160deg, #2c1410 0%, #5a2818 35%, #1a0e08 100%)",
    accent: "rgba(220,80,40,0.45)",
    metrics: { likes: "124K", comments: "3.2K", shares: "8.4K" },
    duration: "0:14 / 0:38",
    videoSrc: "/videos/salento-pizza.mp4",
  },
  {
    platform: "REELS",
    handle: "@insync_media",
    brand: "Hunor · Founder POV",
    hookTop: '"A felszerelés',
    hookBottom: 'NEM számít."',
    caption: "Itt jön a 3 ok, miért nem a kameráért fizetnek →",
    bg: "linear-gradient(180deg, #0a0e1a 0%, #1a2540 50%, #0a0e1a 100%)",
    accent: "rgba(60,90,160,0.55)",
    metrics: { likes: "48.2K", comments: "1.4K", shares: "6.8K" },
    duration: "0:08 / 0:44",
    videoSrc: "/videos/founder-pov.mp4",
  },
  {
    platform: "FB REELS",
    handle: "Weldmaster Kft.",
    brand: "B2B / Ipari",
    hookTop: "12X",
    hookBottom: "ROAS.",
    caption: 'Ipari gépek, B2B, "drága klikk" piac. Mégis működik.',
    bg: "linear-gradient(165deg, #0a1f3a 0%, #1e3a6f 50%, #050d1a 100%)",
    accent: "rgba(74,158,255,0.5)",
    metrics: { likes: "12.8K", comments: "420", shares: "1.9K" },
    duration: "0:22 / 0:52",
    videoSrc: "/videos/weldmaster.mp4",
  },
  {
    platform: "TIKTOK",
    handle: "@eurocarscom",
    brand: "EurocarsCom",
    hookTop: "42 lead /",
    hookBottom: "havonta.",
    caption: "Autókereskedés. Korábban 4-5 érdeklődő. Most: 42.",
    bg: "linear-gradient(170deg, #1a1410 0%, #3a2418 40%, #0a0604 100%)",
    accent: "rgba(180,140,80,0.5)",
    metrics: { likes: "67.4K", comments: "892", shares: "2.4K" },
    duration: "0:11 / 0:29",
    videoSrc: "/videos/eurocarscom.mp4",
  },
];

export function PhoneCarousel() {
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const total = PHONE_VIDEOS.length;

  const go = (delta: number) => setIdx((i) => (i + delta + total) % total);

  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 5500);
    return () => clearInterval(t);
  }, [hover, total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight")
        setIdx((i) => (i + 1) % total);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft")
        setIdx((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  return (
    <div
      style={styles.stage}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={styles.scene}>
        {PHONE_VIDEOS.map((v, i) => {
          let offset = i - idx;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const abs = Math.abs(offset);
          const visible = abs <= 2;
          if (!visible) return null;

          const BASE_SCALE = 0.7;
          const translateY = offset * 44;
          const translateZ = -abs * 180;
          const rotateX = offset * -8;
          const scale = (1 - abs * 0.12) * BASE_SCALE;
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.5 : 0.18;
          const blur = abs === 0 ? 0 : abs === 1 ? 1.5 : 4;
          const zIndex = 10 - abs;

          return (
            <div
              key={i}
              style={{
                ...styles.phone,
                transform: `translate(-50%, -50%) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
                opacity,
                filter: `blur(${blur}px)`,
                zIndex,
                pointerEvents: abs === 0 ? "auto" : "none",
                transition:
                  "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease, filter 0.5s ease",
              }}
            >
              <PhoneVideo
                data={v}
                active={abs === 0}
                soundOn={soundOn}
                onToggleSound={() => setSoundOn((s) => !s)}
              />
            </div>
          );
        })}
      </div>

      <button
        aria-label="Előző videó"
        onClick={() => go(-1)}
        style={{ ...styles.navBtn, top: 12 }}
      >
        ↑
      </button>

      <button
        aria-label="Következő videó"
        onClick={() => go(1)}
        style={{ ...styles.navBtn, bottom: 12 }}
      >
        ↓
      </button>

      <div style={styles.pills}>
        {PHONE_VIDEOS.map((_, i) => (
          <button
            key={i}
            aria-label={`Videó ${i + 1}`}
            onClick={() => setIdx(i)}
            style={{
              ...styles.pill,
              background:
                i === idx ? "var(--accent-lime)" : "rgba(255,255,255,0.2)",
              width: i === idx ? 22 : 8,
            }}
          />
        ))}
      </div>

      <div style={styles.counter}>
        <span
          className="mono"
          style={{
            fontSize: 10,
            color: "var(--accent-lime)",
            letterSpacing: 2,
          }}
        >
          {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

function formatTime(s: number): string {
  if (!isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function PhoneVideo({
  data,
  active,
  soundOn,
  onToggleSound,
}: {
  data: PhoneVideoData;
  active: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !(active && soundOn);
    if (active) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active, soundOn]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Seed initial state in case events fired before listeners attached
    if (v.duration && isFinite(v.duration)) setVideoDuration(v.duration);
    setCurrentTime(v.currentTime || 0);
    setPaused(v.paused);

    const onTime = () => setCurrentTime(v.currentTime);
    const onMeta = () => {
      if (isFinite(v.duration)) setVideoDuration(v.duration);
    };
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("durationchange", onMeta);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("durationchange", onMeta);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, [data.videoSrc]);

  const togglePlayPause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const stageStyle = {
    ["--iph-tilt-y" as string]: "0deg",
    ["--iph-tilt-x" as string]: "0deg",
  } as CSSProperties;

  const progress =
    videoDuration > 0 ? (currentTime / videoDuration) * 100 : 0;

  return (
    <div
      className="iphone-stage"
      data-color="natural"
      data-glow={active ? "blue" : "none"}
      data-float={active ? "1" : "0"}
      style={stageStyle}
    >
      <div className="iphone">
        <div className="iph-body"></div>
        <div className="iph-bezel">
          <div className="iph-screen">
            <div className="iph-slot">
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: data.bg,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "20%",
                    left: "-10%",
                    right: "-10%",
                    height: "70%",
                    background: `radial-gradient(ellipse at center, ${data.accent} 0%, transparent 60%)`,
                  }}
                ></div>
                <div style={styles.subject}>
                  <svg
                    viewBox="0 0 100 160"
                    style={{ width: "60%", height: "70%", opacity: 0.35 }}
                  >
                    <ellipse cx="50" cy="38" rx="18" ry="22" fill="#fff" />
                    <path
                      d="M 18 160 Q 18 90, 50 80 Q 82 90, 82 160 Z"
                      fill="#fff"
                    />
                  </svg>
                </div>
              </div>
              {data.videoSrc && (
                <video
                  ref={videoRef}
                  src={data.videoSrc}
                  poster={data.posterSrc}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden
                />
              )}
            </div>

            {active && data.videoSrc && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSound();
                }}
                aria-label={soundOn ? "Hang kikapcsolása" : "Hang bekapcsolása"}
                style={styles.soundBtn}
              >
                {soundOn ? (
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                )}
              </button>
            )}

            {active && data.videoSrc && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlayPause();
                }}
                aria-label={paused ? "Lejátszás" : "Szünet"}
                style={{
                  ...styles.playPauseBtn,
                  opacity: paused ? 1 : 0.35,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = paused ? "1" : "0.35";
                }}
              >
                {paused ? (
                  <svg
                    viewBox="0 0 24 24"
                    width="28"
                    height="28"
                    fill="currentColor"
                  >
                    <polygon points="7 4 20 12 7 20 7 4" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    width="28"
                    height="28"
                    fill="currentColor"
                  >
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                )}
              </button>
            )}

            <div style={styles.progressWrap}>
              <div
                style={{ ...styles.progressBar, width: `${progress}%` }}
              ></div>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 30,
                right: 16,
                zIndex: 3,
              }}
            >
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.85)",
                  textShadow: "0 1px 2px rgba(0,0,0,0.6)",
                }}
              >
                {formatTime(currentTime)} / {formatTime(videoDuration)}
              </span>
            </div>
          </div>
          <div className="iph-island"></div>
        </div>
        <div className="iph-btn iph-btn-action"></div>
        <div className="iph-btn iph-btn-vol-up"></div>
        <div className="iph-btn iph-btn-vol-down"></div>
        <div className="iph-btn iph-btn-power"></div>
        <div className="iph-btn iph-btn-camera"></div>
      </div>
    </div>
  );
}

function RailIcon({
  icon,
  n,
  color,
  active,
}: {
  icon: string;
  n: string;
  color?: string;
  active: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
      }}
    >
      <span
        style={{
          fontSize: 24,
          color: color || "#fff",
          filter: active ? "drop-shadow(0 0 8px rgba(255,255,255,0.3))" : "none",
          textShadow: "0 1px 3px rgba(0,0,0,0.6)",
        }}
      >
        {icon}
      </span>
      <span
        className="mono"
        style={{
          fontSize: 10,
          color: "#fff",
          fontWeight: 600,
          textShadow: "0 1px 2px rgba(0,0,0,0.6)",
        }}
      >
        {n}
      </span>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  soundBtn: {
    position: "absolute",
    top: 60,
    right: 18,
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "rgba(0,0,0,0.55)",
    border: "0.5px solid rgba(255,255,255,0.25)",
    backdropFilter: "blur(8px)",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    zIndex: 6,
    transition: "background 0.2s ease",
  },
  playPauseBtn: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "rgba(0,0,0,0.5)",
    border: "1px solid rgba(255,255,255,0.2)",
    backdropFilter: "blur(12px)",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    zIndex: 6,
    transition: "opacity 0.25s ease, background 0.2s ease",
  },
  stage: {
    position: "relative",
    height: 640,
    width: "100%",
    perspective: 1400,
    perspectiveOrigin: "center center",
  },
  scene: {
    position: "absolute",
    inset: 0,
    transformStyle: "preserve-3d",
  },
  phone: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 340,
    height: 718,
    transformStyle: "preserve-3d",
    willChange: "transform, opacity",
  },
  frame: {
    position: "relative",
    width: "100%",
    height: "100%",
    background: "#0a0a0a",
    borderRadius: 32,
    border: "2px solid #1a1a1a",
    boxShadow:
      "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), inset 0 0 0 1px rgba(255,255,255,0.05)",
    overflow: "hidden",
    padding: 4,
  },
  notch: {
    position: "absolute",
    top: 8,
    left: "50%",
    transform: "translateX(-50%)",
    width: 70,
    height: 18,
    background: "#000",
    borderRadius: 14,
    zIndex: 10,
  },
  screen: {
    width: "100%",
    height: "100%",
    background: "#000",
    borderRadius: 28,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  statusBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 18px 4px",
    flexShrink: 0,
  },
  platformRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 12px 8px",
    borderBottom: "0.5px solid rgba(255,255,255,0.08)",
    flexShrink: 0,
  },
  platformChip: {
    background: "rgba(255,255,255,0.08)",
    border: "0.5px solid rgba(255,255,255,0.18)",
    borderRadius: 4,
    padding: "3px 6px",
    flexShrink: 0,
  },
  subject: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    paddingBottom: 120,
  },
  rail: {
    position: "absolute",
    right: 12,
    bottom: 120,
    display: "flex",
    flexDirection: "column",
    gap: 18,
    alignItems: "center",
    zIndex: 3,
  },
  progressWrap: {
    position: "absolute",
    bottom: 56,
    left: 18,
    right: 18,
    height: 3,
    background: "rgba(255,255,255,0.2)",
    borderRadius: 2,
    zIndex: 3,
  },
  progressBar: {
    height: "100%",
    background: "var(--accent-lime)",
    borderRadius: 2,
    transition: "width 120ms linear",
  },
  tabBar: {
    display: "flex",
    justifyContent: "space-around",
    padding: "6px 8px 10px",
    background: "#0a0a0a",
    borderTop: "0.5px solid rgba(255,255,255,0.08)",
    flexShrink: 0,
  },
  navBtn: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    border: "0.5px solid rgba(255,255,255,0.18)",
    color: "#fff",
    fontSize: 18,
    fontFamily: "var(--font-mono)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(12px)",
    zIndex: 20,
    transition: "all 0.25s ease",
  },
  pills: {
    position: "absolute",
    left: "50%",
    bottom: -28,
    transform: "translateX(-50%)",
    display: "flex",
    gap: 6,
    zIndex: 20,
  },
  pill: {
    height: 4,
    borderRadius: 2,
    border: 0,
    cursor: "pointer",
    padding: 0,
    transition: "all 0.4s ease",
  },
  counter: {
    position: "absolute",
    top: 60,
    right: -8,
    transform: "rotate(90deg)",
    transformOrigin: "right top",
    zIndex: 20,
  },
};
