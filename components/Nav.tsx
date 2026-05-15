"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";

const links = [
  { href: "#munkak", label: "Munkáink" },
  { href: "#kik-vagyunk", label: "Kik vagyunk" },
  { href: "#folyamat", label: "Folyamat" },
  { href: "#kapcsolat", label: "Kapcsolat" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={"nav-root" + (scrolled ? " scrolled" : "")}>
      <div className="container" style={styles.row}>
        <a href="#" style={styles.brand} aria-label="INSYNC MEDIA — home">
          <Image
            src="/insync-media-white-trimmed.png"
            alt="INSYNC MEDIA"
            width={120}
            height={24}
            style={styles.logo}
            priority
          />
        </a>
        <div style={styles.links} className="hide-mobile">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={styles.link}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "#fff")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "rgba(255,255,255,0.65)")
              }
            >
              {l.label}
            </a>
          ))}
        </div>
        <a href="#kapcsolat" className="btn btn-primary hide-mobile">
          Beszéljünk →
        </a>
        <button
          className="show-mobile"
          onClick={() => setMobileOpen(true)}
          style={styles.hamb}
          aria-label="Menü"
        >
          <span style={styles.hambBar}></span>
          <span style={styles.hambBar}></span>
          <span style={styles.hambBar}></span>
        </button>
      </div>
      {mobileOpen && (
        <div style={styles.mobileSheet}>
          <div style={styles.mobileTop}>
            <Image
              src="/insync-media-white-trimmed.png"
              alt="INSYNC MEDIA"
              width={120}
              height={24}
              style={styles.logo}
            />
            <button
              onClick={() => setMobileOpen(false)}
              style={styles.close}
              aria-label="Bezárás"
            >
              ✕
            </button>
          </div>
          <div style={styles.mobileLinks}>
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                style={styles.mobileLink}
                onClick={() => setMobileOpen(false)}
              >
                <span
                  className="mono"
                  style={{
                    color: "var(--text-tertiary)",
                    fontSize: 11,
                    marginRight: 16,
                  }}
                >
                  0{i + 1}
                </span>
                {l.label}
              </a>
            ))}
          </div>
          <div style={{ padding: 24 }}>
            <a
              href="#kapcsolat"
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={() => setMobileOpen(false)}
            >
              Beszéljünk →
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

const styles: Record<string, CSSProperties> = {
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 32px",
  },
  brand: {
    color: "#fff",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
  },
  logo: { height: 24, width: "auto", display: "block" },
  links: { display: "flex", gap: 32 },
  link: {
    color: "rgba(255,255,255,0.65)",
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 500,
    transition: "color 200ms",
  },
  hamb: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: 8,
    display: "flex",
    flexDirection: "column",
    gap: 5,
  },
  hambBar: { display: "block", width: 22, height: 1.5, background: "#fff" },
  mobileSheet: {
    position: "fixed",
    inset: 0,
    background: "var(--surface-deep)",
    zIndex: 200,
    display: "flex",
    flexDirection: "column",
  },
  mobileTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 24px",
    borderBottom: "var(--border-default)",
  },
  close: {
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: 22,
    cursor: "pointer",
  },
  mobileLinks: {
    flex: 1,
    padding: "32px 24px",
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  mobileLink: {
    fontFamily: "var(--font-heading)",
    fontWeight: 900,
    fontSize: 32,
    letterSpacing: "-0.03em",
    textTransform: "uppercase",
    color: "#fff",
    textDecoration: "none",
    padding: "14px 0",
    borderBottom: "0.5px solid rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "baseline",
  },
};
