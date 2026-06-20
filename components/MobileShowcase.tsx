"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

// Drop MP4 files into /public/videos/ at these paths.
// Recommended: 720x1280 (9:16), 8-15s loop, H.264, ~1-2 Mbps, muted.
const SHOWCASE_VIDEOS = {
  tiktok: "/videos/showcase-tiktok.mp4",
  reels: "/videos/showcase-reels.mp4",
  facebook: "/videos/showcase-facebook.mp4",
};

const HEAD_COPY = {
  v1: {
    eyebrow: "A Hook Ereje a Gyakorlatban",
    intro:
      "Az emberek nem a termékedet utasítják el. Csak továbbtekerik az unalmas videódat. A láthatatlanság a legdrágább hiba. Törd meg a görgetést, vagy tűnj el a süllyesztőben.",
  },
  v2: {
    eyebrow: "Görgetés-Stop · Élő Tartalom",
    intro:
      "A feed nem türelmes. Az első 1.2 másodperc dönt — vagy lapoznak, vagy maradnak. Ezek a hookok azok, amik megállították a görgetést, és számokat hoztak.",
  },
};

function PostVideo({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <video
      src={src}
      muted
      loop
      autoPlay
      playsInline
      preload="metadata"
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        zIndex: 1,
        pointerEvents: "none",
      }}
    />
  );
}

export function MobileShowcase({ version = "v1" }: { version?: Version }) {
  const ref = useReveal<HTMLDivElement>();
  const c = HEAD_COPY[version];
  return (
    <section
      className="section"
      style={{
        background: "var(--surface-deep)",
        padding: "96px 0",
        borderTop: "var(--border-default)",
      }}
    >
      <div className="container" ref={ref}>
        <div className="ms-head">
          <div>
            <div className="eyebrow">
              <span className="dash"></span>
              <span className="label">{c.eyebrow}</span>
            </div>
            {version === "v1" ? (
              <h2 className="pb" style={styles.h2}>
                Ha <span className="lime-declass">nem</span> állítod meg
                <br />
                a görgetést,{" "}
                <span style={{ color: "var(--brand-accent)" }}>
                  láthatatlan
                </span>{" "}
                vagy.
              </h2>
            ) : (
              <h2 className="pb" style={styles.h2}>
                Így állítjuk meg
                <br />
                <span style={{ color: "var(--brand-accent)" }}>
                  A HÜVELYKUJJAD.
                </span>
              </h2>
            )}
          </div>
          <p style={styles.intro}>{c.intro}</p>
        </div>

        <div style={styles.row}>
          <div className="phone-frame" style={{ transform: "rotate(-3deg)" }}>
            <div className="phone-screen" style={{ background: "#000" }}>
              <TikTokPost />
            </div>
            <ScrollStopBadge text="HOOK · 1.4 mp" />
          </div>
          <div
            className="phone-frame"
            style={{ transform: "translateY(-32px)" }}
          >
            <div className="phone-screen" style={{ background: "#000" }}>
              <ReelsPost />
            </div>
            <ScrollStopBadge text="HOOK · 0.9 mp" lime />
          </div>
          <div
            className="phone-frame hide-mobile"
            style={{ transform: "rotate(3deg)" }}
          >
            <div className="phone-screen" style={{ background: "#000" }}>
              <FacebookPost />
            </div>
            <ScrollStopBadge text="HOOK · 1.1 mp" />
          </div>
        </div>

        <div style={styles.legend}>
          <div
            className="mono"
            style={{
              fontSize: 10,
              color: "var(--accent-lime)",
              letterSpacing: 2,
            }}
          >
            ↑ TIKTOK · INSTAGRAM REELS · FACEBOOK REELS
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollStopBadge({ text, lime }: { text: string; lime?: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        top: -14,
        right: -8,
        background: lime ? "var(--accent-lime)" : "#fff",
        color: "#000",
        fontFamily: "var(--font-mono)",
        fontSize: 9,
        letterSpacing: 1.5,
        padding: "5px 10px",
        borderRadius: 999,
        transform: "rotate(6deg)",
        whiteSpace: "nowrap",
        boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
        zIndex: 5,
      }}
    >
      ✕ {text}
    </div>
  );
}

function TikTokPost() {
  return (
    <div style={postStyles.wrap}>
      <div style={postStyles.statusBar}>
        <span className="mono" style={{ fontSize: 9 }}>
          10:24
        </span>
        <span className="mono" style={{ fontSize: 9 }}>
          5G ⌗
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 18,
          padding: "8px 0 4px",
          flexShrink: 0,
        }}
      >
        <span
          className="mono"
          style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}
        >
          Following
        </span>
        <span
          className="mono"
          style={{
            fontSize: 10,
            color: "#fff",
            borderBottom: "2px solid #fff",
            paddingBottom: 2,
          }}
        >
          For You
        </span>
      </div>

      <div
        style={{
          position: "relative",
          flex: 1,
          background:
            "linear-gradient(160deg, #1a1410 0%, #2c1b14 50%, #0d0807 100%)",
          overflow: "hidden",
        }}
      >
        <PostVideo src={SHOWCASE_VIDEOS.tiktok} />
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "-20%",
            width: "140%",
            height: "60%",
            background:
              "radial-gradient(ellipse at center, rgba(220,80,40,0.35) 0%, transparent 60%)",
          }}
        ></div>

        <div style={{ position: "absolute", top: 24, left: 14, right: 14 }}>
          <div
            style={{
              display: "inline-block",
              background: "#fff",
              color: "#000",
              fontFamily: "var(--font-heading)",
              fontWeight: 900,
              fontSize: 22,
              lineHeight: 1,
              padding: "4px 8px",
              textTransform: "uppercase",
            }}
          >
            3 hónap.
          </div>
          <div style={{ marginTop: 4 }}>
            <div
              style={{
                display: "inline-block",
                background: "var(--accent-lime)",
                color: "#000",
                fontFamily: "var(--font-heading)",
                fontWeight: 900,
                fontSize: 22,
                lineHeight: 1,
                padding: "4px 8px",
                textTransform: "uppercase",
              }}
            >
              3.2M view.
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "46%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 8px",
            }}
          >
            <span style={{ fontSize: 22 }}>▶</span>
          </div>
          <div
            className="mono"
            style={{
              fontSize: 9,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: 1.5,
            }}
          >
            0:14 / 0:38
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 50, left: 14, right: 50 }}>
          <div
            style={{
              fontSize: 12,
              color: "#fff",
              fontWeight: 600,
              marginBottom: 4,
            }}
          >
            @salentopizza_official
          </div>
          <div
            style={{
              fontSize: 10,
              color: "#fff",
              lineHeight: 1.4,
              marginBottom: 6,
            }}
          >
            Mit csináltunk volna másképp? Mindent.{" "}
            <span style={{ color: "rgba(255,255,255,0.6)" }}>
              #pizza #vendéglátás #stratégia
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 10,
              color: "#fff",
            }}
          >
            <span>♪</span>
            <span style={{ fontSize: 9 }}>eredeti hang — Salento Pizza</span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 6,
            bottom: 56,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            alignItems: "center",
          }}
        >
          {[
            { i: "♥", n: "124K", c: "#FF3B5C" },
            { i: "💬", n: "3.2K" },
            { i: "🔖", n: "8.4K" },
            { i: "↗", n: "2.1K" },
          ].map((it, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <span style={{ fontSize: 20, color: it.c || "#fff" }}>
                {it.i}
              </span>
              <span className="mono" style={{ fontSize: 8, color: "#fff" }}>
                {it.n}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 30,
            left: 14,
            right: 14,
            height: 2,
            background: "rgba(255,255,255,0.2)",
          }}
        >
          <div style={{ width: "38%", height: "100%", background: "#fff" }}></div>
        </div>
      </div>
    </div>
  );
}

function ReelsPost() {
  return (
    <div style={postStyles.wrap}>
      <div style={postStyles.statusBar}>
        <span className="mono" style={{ fontSize: 9 }}>
          10:24
        </span>
        <span className="mono" style={{ fontSize: 9 }}>
          5G ⌗
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "6px 14px 4px",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "#fff",
            fontWeight: 600,
          }}
        >
          Reels
        </span>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "#fff" }}>📷</span>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          flex: 1,
          background:
            "linear-gradient(180deg, #0a0e1a 0%, #1a2540 50%, #0a0e1a 100%)",
          overflow: "hidden",
        }}
      >
        <PostVideo src={SHOWCASE_VIDEOS.reels} />
        <div
          style={{
            position: "absolute",
            top: "8%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 120,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(60,90,160,0.5) 0%, transparent 70%)",
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            top: "42%",
            left: 12,
            right: 12,
            transform: "translateY(-50%)",
          }}
        >
          <div
            className="pb"
            style={{
              fontSize: 28,
              lineHeight: 0.95,
              color: "#fff",
              textAlign: "center",
              textShadow: "0 2px 8px rgba(0,0,0,0.6)",
            }}
          >
            &ldquo;A felszerelés
            <br />
            <span
              className="lime-declass"
              style={{ fontSize: 26, transform: "rotate(-2deg)" }}
            >
              NEM
            </span>
            <br />
            számít.&rdquo;
          </div>
          <div
            className="mono"
            style={{
              fontSize: 8,
              color: "rgba(255,255,255,0.6)",
              textAlign: "center",
              marginTop: 12,
              letterSpacing: 2,
            }}
          >
            — HUNI, INSYNC MEDIA
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 110,
            left: 14,
            right: 14,
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "rgba(0,0,0,0.85)",
              color: "#fff",
              fontSize: 11,
              padding: "4px 8px",
              fontWeight: 600,
            }}
          >
            ...itt jön a{" "}
            <span style={{ color: "var(--accent-lime)" }}>3 ok</span>
          </span>
        </div>

        <div style={{ position: "absolute", bottom: 50, left: 14, right: 50 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 6,
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
                padding: 1.5,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: "#1a1a1a",
                }}
              ></div>
            </div>
            <span
              style={{ fontSize: 11, color: "#fff", fontWeight: 600 }}
            >
              insync_media
            </span>
            <span
              style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}
            >
              · Követés
            </span>
          </div>
          <div style={{ fontSize: 10, color: "#fff", lineHeight: 1.4 }}>
            3 dolog, amit a felszerelés helyett tanulj meg →
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 8,
            bottom: 60,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            alignItems: "center",
          }}
        >
          {[
            { i: "♥", n: "48.2K" },
            { i: "💬", n: "1.4K" },
            { i: "↗", n: "6.8K" },
            { i: "⫶", n: "" },
          ].map((it, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <span style={{ fontSize: 18, color: "#fff" }}>{it.i}</span>
              {it.n && (
                <span
                  className="mono"
                  style={{ fontSize: 8, color: "#fff" }}
                >
                  {it.n}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FacebookPost() {
  return (
    <div style={postStyles.wrap}>
      <div style={postStyles.statusBar}>
        <span className="mono" style={{ fontSize: 9 }}>
          10:24
        </span>
        <span className="mono" style={{ fontSize: 9 }}>
          5G ⌗
        </span>
      </div>

      <div
        style={{
          background: "#0a0a0a",
          padding: "6px 14px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexShrink: 0,
          borderBottom: "0.5px solid rgba(255,255,255,0.06)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: 16,
            color: "#1877F2",
            fontWeight: 900,
          }}
        >
          facebook
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ fontSize: 12, color: "#fff" }}>🔍</span>
          <span style={{ fontSize: 12, color: "#fff" }}>💬</span>
        </div>
      </div>

      <div style={{ background: "#1a1a1a", padding: 12, flexShrink: 0 }}>
        <div
          style={{
            display: "flex",
            gap: 8,
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, var(--brand-primary), #1e40af)",
            }}
          ></div>
          <div>
            <div style={{ fontSize: 10, color: "#fff", fontWeight: 600 }}>
              Weldmaster Kft.
            </div>
            <div style={{ fontSize: 8, color: "rgba(255,255,255,0.5)" }}>
              Hirdetés · 3 napja · 🌐
            </div>
          </div>
        </div>
        <div
          style={{
            fontSize: 10,
            color: "#fff",
            marginBottom: 8,
            lineHeight: 1.4,
          }}
        >
          Megnyitottuk a{" "}
          <span style={{ color: "var(--brand-accent)" }}>
            2026-os pályázati naptárt
          </span>
          . Nézd meg, melyikre vagy jogosult →
        </div>
      </div>

      <div
        style={{
          position: "relative",
          flex: 1,
          background: "linear-gradient(180deg, #1a2540 0%, #0a1428 100%)",
          overflow: "hidden",
        }}
      >
        <PostVideo src={SHOWCASE_VIDEOS.facebook} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "repeating-linear-gradient(45deg, transparent 0 8px, rgba(255,255,255,0.02) 8px 9px)",
          }}
        ></div>

        <div style={{ position: "absolute", top: 14, left: 14, right: 14 }}>
          <div
            style={{
              display: "inline-block",
              background: "#000",
              border: "1.5px solid var(--accent-lime)",
              color: "var(--accent-lime)",
              fontFamily: "var(--font-mono)",
              fontSize: 9,
              letterSpacing: 1.5,
              padding: "4px 8px",
            }}
          >
            ▌ 12X ROAS · ESET
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "38%",
            left: 14,
            right: 14,
            transform: "translateY(-50%)",
          }}
        >
          <div
            className="pb"
            style={{ fontSize: 22, lineHeight: 0.95, color: "#fff" }}
          >
            B2B
            <br />
            ipari gépek.
            <br />
            <span style={{ color: "var(--accent-lime)" }}>12X ROAS.</span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "70%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.95)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 16, color: "#000", marginLeft: 2 }}>
              ▶
            </span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "#0a0a0a",
            padding: "8px 12px",
            borderTop: "0.5px solid rgba(255,255,255,0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 7,
                  color: "var(--text-tertiary)",
                  letterSpacing: 1.5,
                }}
              >
                WELDMASTER.HU
              </div>
              <div
                style={{ fontSize: 10, color: "#fff", fontWeight: 600 }}
              >
                Pályázati naptár 2026
              </div>
            </div>
            <span
              style={{
                background: "var(--brand-primary)",
                color: "#fff",
                fontSize: 10,
                padding: "6px 10px",
                borderRadius: 4,
                fontWeight: 600,
              }}
            >
              Letöltöm
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#1a1a1a",
          padding: "6px 12px",
          display: "flex",
          justifyContent: "space-around",
          borderTop: "0.5px solid rgba(255,255,255,0.06)",
          flexShrink: 0,
        }}
      >
        {["👍 Tetszik", "💬 Komment", "↗ Megosztás"].map((t, i) => (
          <span
            key={i}
            style={{ fontSize: 9, color: "rgba(255,255,255,0.7)" }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(40px, 5vw, 72px)" },
  intro: {
    fontSize: 16,
    lineHeight: 1.65,
    color: "var(--text-secondary)",
    maxWidth: 460,
  },
  row: {
    display: "flex",
    gap: 32,
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    perspective: 1200,
  },
  legend: { textAlign: "center", marginTop: 48 },
};

const postStyles: Record<string, CSSProperties> = {
  wrap: {
    width: "100%",
    height: "100%",
    background: "#000",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  statusBar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 22px 4px",
    flexShrink: 0,
  },
};
