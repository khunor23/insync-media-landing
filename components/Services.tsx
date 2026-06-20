"use client";

import { useState, type CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

type Metric = { n: string; l: string; lime?: boolean };
type Service = {
  id: string;
  tag: string;
  title: string;
  short: string;
  body: string;
  bullets: string[];
  metric: Metric | null;
};

type ServicesCopy = {
  eyebrow: string;
  intro: string;
  services: Service[];
  footer: { t: string; d: string }[];
};

const SERVICES_V1: Service[] = [
  {
    id: "01",
    tag: "SHORTFORM",
    title: "Teljes Short-Form Tartalomgyártás",
    short: "TikTok / Reels / FB Reels — stratégia + gyártás + mérés.",
    body: 'A short-form a figyelem megszerzésének csúcsa. Ha még mindig abban hiszel, hogy heti két szépen beállított fotó vagy egy unalmas céges imázsvideó elég a social médiában, a konkurenciád épp most viszi el a piacodat a TikTokon. A short-form a figyelem megszerzésének csúcsa. Mi nem vaktában gyártjuk a "tartalmat", abban bízva, hogy valami majd csak betalál. Tűpontosan megtervezett hookokkal, dinamikus vágással és adatvezérelt stratégiával állítjuk meg a görgetést. Mindent egyben kezelünk: a scriptírástól a forgatáson át egészen a publikálásig. Nem a hiú lájkvadászat a célunk, hanem a dominancia. Azt akarjuk, hogy ha a vásárlód kinyitja az appot, a te márkád jöjjön vele szembe.',
    bullets: [
      "Havi 12—16 short videó/forgatás",
      "Hook-tesztelés",
      "Te leszel a piacod viszonyítási alapja",
      "Teljes menedzsment",
    ],
    metric: { n: "3.2M", l: "TOP CASE / 90 NAP" },
  },
  {
    id: "02",
    tag: "PERFORMANCE",
    title: "Hirdetéskezelés",
    short: "Meta · TikTok · Google. Figyelem, ami pénzt tesz az asztalra.",
    body: "Az ütős organikus short-form videó behozza a figyelmet és felépíti a márkádat. De ha skálázni akarod a bevételed, és emellett még mindig csak a statikus Facebook-posztoktól várod a csodát, le fogsz maradni. A verseny a tudatos fizetett rendszerekben dől el. Mi kőkemény értékesítési tölcséreket (funnel) építünk. A Meta és TikTok Ads segítségével impulzust és vágyat generálunk — megelőzzük a keresletet, mielőtt a vevő egyáltalán tudná, hogy szüksége van rád. Amikor pedig már konkrét megoldást keres (Google), ott vagyunk az első helyeken, hogy kíméletlenül lezárjuk az eladást. Nem tippelünk: adatok és piacelemzés alapján pontosan tudjuk, kinek, mit és mikor kell kommunikálni.",
    bullets: [
      "Adatvezérelt alapok: piac-, versenytárs- és perszóna-elemzés",
      "Tölcsér-stratégia: más üzenet a hideg és a vásárlásra kész leadnek",
      "Meta & TikTok: Vágy- és keresletgenerálás (Demand Gen)",
      "Google Ads: A legerősebb vásárlási szándék kíméletlen lezárása",
    ],
    metric: null,
  },
  {
    id: "03",
    tag: "WEB",
    title: "Weboldal & Landing Page",
    short: "A 0–24-es értékesítőd. Felesleges fejlesztési költségek nélkül.",
    body: "A megszerzett figyelem kárba vész, ha rossz helyre érkezik a látogató. Csinálhatunk akármilyen jó videót, ha a linked egy béna oldalra visz, a vevő azonnal lepattan. Letisztult landing oldalakat építünk modern AI rendszerekkel. Mi a matek? Kapsz egy high-end vizuális élményt és egy egyoldalas konverziós gépezetet anélkül, hogy hónapokat várnál, vagy milliókat fizetnél egy fejlesztőnek. Itt egyetlen cél van: hogy a görgetőből vásárló legyen. Ráadásul megfizethető áron.",
    bullets: [
      "Egyedi, high-end dizájn felesleges sablonok nélkül, AI sebességgel",
      "Tűpontos, egyoldalas értékesítési tölcsérek",
      "Integrált analitika (GA4, Meta Pixel)",
      "A/B teszt-ready landing oldalak",
    ],
    metric: null,
  },
  {
    id: "04",
    tag: "BRAND FILM",
    title: "Reklámvideó & Brand Film",
    short: "Amikor a márka megköveteli a vizuális dominanciát.",
    body: "Ha valahol tényleg oda kell tenni a prémium vizualitást, ott megcsináljuk. Hosszabb formátum, ami nem csak a figyelmet kapja el, de bebetonozza a bizalmat. Egyetlen koncepció, több platformra optimalizálva.",
    bullets: [
      "Célirányos forgatókönyv és képi világ",
      "Profi stáb, letisztult gyártás",
      "Platformokra optimalizált mutációk",
      "B-roll bázis a jövőbeli hirdetésekhez",
    ],
    metric: null,
  },
];

const SERVICES_V2: Service[] = [
  {
    id: "01",
    tag: "SHORTFORM",
    title: "Short-Form Tartalomgyártás",
    short: "TikTok / Reels / FB Reels — stratégia + gyártás + mérés.",
    body: 'A short-form a 2026 elsőszámú márkacsatornája. Nem azért gyártunk videót, hogy "legyen tartalom", hanem azért, hogy számokat hozzon: nézettség, követő, lead, bevétel. Mindent magunk csinálunk — script, forgatás, vágás, kiposztolás, optimalizálás. Egy rendszer, két piac.',
    bullets: [
      "Havi 12—16 short videó, kétnyelvű optimalizálás",
      "Hook-tesztelés: 3 verzió / kreatív, A/B-vel",
      "Founder-led credibility design",
      "Tartalomnaptár + brand stratégia",
    ],
    metric: { n: "3.2M", l: "TOP CASE / 90 NAP" },
  },
  {
    id: "02",
    tag: "PERFORMANCE",
    title: "Hirdetéskezelés",
    short: "Meta · TikTok · Google. Adatvezérelt, ROAS-fókusszal.",
    body: "Az organikus elérés mára minimális. A növekedés a fizetett rendszerekben dől el — de csak akkor működik, ha a kreatív és a célzás összhangban van. Mi értékesítési tölcsérben gondolkodunk: külön üzenet a nem-tudatos, a problématudatos és a vásárlásra kész közönségnek. Heti 15+ kreatív, folyamatos A/B teszt, transzparens riport.",
    bullets: [
      "Funnel-stratégia: TOFU / MOFU / BOFU",
      "Heti 15—35 ad-creative szett",
      "Kétnyelvű kampánystruktúra (HU + RO)",
      "Heti riport, havi optimalizációs call",
    ],
    metric: { n: "12X", l: "CSÚCS-ROAS / WELDMASTER", lime: true },
  },
  {
    id: "03",
    tag: "WEB",
    title: "Weboldal & Landing Page",
    short: "A 0—24-es értékesítőd. Konverzióra tervezve.",
    body: 'A weboldalad nem digitális névjegykártya — értékesítő, aki sose alszik. Mi a CTR-t, a scroll-depth-et és a konverziót nézzük, nem a "tetszik" érzést. Bemutatkozó oldal, kampánylanding, vagy webshop — minden integrált analitikával, kétnyelvű setuppal, és olyan first-impression-nel, ami azonnal cselekvésre hív.',
    bullets: [
      "Webflow / Framer / WordPress / egyedi",
      "Beépített analitika (GA4, Meta Pixel, Hotjar)",
      "A/B teszt-ready landing page-ek",
    ],
    metric: { n: "+187%", l: "CONVERSION LIFT / SALENTO" },
  },
  {
    id: "04",
    tag: "BRAND FILM",
    title: "Reklámvideó & Brand Film",
    short: "Amikor a termék több, mint egy 15 másodperces hook.",
    body: "Akkor csinálunk hosszabb formátumú videót, amikor a márkád megérdemli a teret: prémium kategória, komplex termék, vagy valódi márkaüzenet. YouTube, weboldal, showroom, fizetett kampány — egy koncepció, több platformra optimalizált változatban. Bizalmat építünk, nem csak figyelmet.",
    bullets: [
      "Forgatókönyv + képi koncepció",
      "Profi stáb, prémium gyártás",
      "Platform-optimalizált változatok",
      "B-roll csomag újrahasználható assetekkel",
    ],
    metric: { n: "4.9", l: "ÁTL. GOOGLE RATING" },
  },
];

const COPY: Record<Version, ServicesCopy> = {
  v1: {
    eyebrow: "Mivel foglalkozunk? · Szolgáltatások",
    intro:
      "A gyökerünk a short-form tartalomgyártás és stratégia – ott szerezzük meg a piacod figyelmét. De a figyelemből önmagában nem lesz bevétel. Ezért építettük be a rendszerünkbe a hirdetéskezelést és a konverziós weboldalakat is. Nem árulunk ezerféle ügynökségi szolgáltatást, csak egy gépezetet, ami az első másodperctől a vásárlásig mindent lefed.",
    services: SERVICES_V1,
    footer: [
      {
        t: "EGYEDI ÁRAJÁNLAT",
        d: "Nincs sablonár. A rendszert a te piacodra szabjuk.",
      },
      {
        t: "MIN. 3 HÓ",
        d: "Az igazi rendszerépítéshez idő kell. Havi elszámolás.",
      },
      {
        t: "HU ↔ RO",
        d: "Két piac, egy csapat. Kulturális kódok anyanyelvi szinten.",
      },
      {
        t: "WIN-WIN",
        d: "Korrekt üzlet, vagy nincs deal. Nincs mellébeszélés.",
      },
    ],
  },
  v2: {
    eyebrow: "Mit Csinálunk · Szolgáltatások",
    intro:
      'Nem szétdarabolt szolgáltatáslista — hanem egy gondolkodás, négy aspektusban. A márkád nem akkor nő, ha "van valahol egy TikTok és egy Meta hirdetés is". Akkor nő, ha minden ugyanannak a stratégiának a kezei.',
    services: SERVICES_V2,
    footer: [
      {
        t: "EGYEDI ÁRAJÁNLAT",
        d: "Discovery hívás után. Nincs sablonár — mert nincs sablonpiac sem.",
      },
      {
        t: "MIN. 3 HÓ",
        d: "Rendszer csak hosszú távon mérhető. Havi elszámolás.",
      },
      {
        t: "HU ↔ RO",
        d: "Mindkét piac, egy ügynökség. Anyanyelvi szinten, kulturális kódokkal.",
      },
      {
        t: "WIN-WIN",
        d: "Vagy nincs deal. Ha nem illünk össze, megmondjuk.",
      },
    ],
  },
};

export function Services({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  const ref = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const cur = c.services[active];

  return (
    <section
      id="csomagok"
      className="section"
      style={{ background: "var(--surface-deep)" }}
    >
      <div className="container" ref={ref}>
        <div className="sv-head">
          <div>
            <div className="eyebrow">
              <span className="dash"></span>
              <span className="label">{c.eyebrow}</span>
            </div>
            {version === "v1" ? (
              <h2 className="pb" style={styles.h2}>
                A figyelemtől a
                <br />
                <span style={{ color: "var(--brand-accent)" }}>
                  konverzióig.
                </span>
              </h2>
            ) : (
              <h2 className="pb" style={styles.h2}>
                Egy rendszer.
                <br />
                <span style={{ color: "var(--brand-accent)" }}>
                  Négy fegyver.
                </span>
              </h2>
            )}
          </div>
          <p style={styles.intro}>{c.intro}</p>
        </div>

        <div className="sv-split">
          <div style={styles.list}>
            {c.services.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                style={{
                  ...styles.row,
                  ...(i === active ? styles.rowActive : null),
                }}
              >
                <div style={styles.rowLeft}>
                  <span
                    className="mono"
                    style={{
                      ...styles.rowNum,
                      color:
                        i === active
                          ? "var(--accent-lime)"
                          : "var(--text-tertiary)",
                    }}
                  >
                    {s.id}
                  </span>
                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 9,
                        letterSpacing: 2.5,
                        color:
                          i === active
                            ? "var(--accent-lime)"
                            : "var(--text-tertiary)",
                        marginBottom: 6,
                      }}
                    >
                      {s.tag}
                    </div>
                    <div
                      className="pb"
                      style={{
                        fontSize: "clamp(22px, 2.4vw, 30px)",
                        lineHeight: 1,
                        color: "#fff",
                      }}
                    >
                      {s.title}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    ...styles.chevron,
                    transform:
                      i === active ? "rotate(45deg)" : "rotate(0deg)",
                    color:
                      i === active
                        ? "var(--accent-lime)"
                        : "var(--text-tertiary)",
                  }}
                >
                  +
                </span>
              </button>
            ))}
          </div>

          <div className="sv-detail" key={active}>
            <div className="sv-detail-inner">
              <div style={styles.detailHd}>
                <span
                  className="mono"
                  style={{
                    fontSize: 10,
                    color: "var(--accent-lime)",
                    letterSpacing: 2.5,
                  }}
                >
                  {cur.tag} · {cur.id} / 0{c.services.length}
                </span>
                <span style={styles.kbdHint}>← →</span>
              </div>

              <div className="pb" style={styles.detailH3}>
                {cur.title}
              </div>

              <p style={styles.detailShort}>{cur.short}</p>

              <div style={styles.divider}></div>

              <p style={styles.detailBody}>{cur.body}</p>

              <ul className="sv-bullets">
                {cur.bullets.map((b, i) => (
                  <li key={i} style={styles.bullet}>
                    <span
                      style={{
                        color: "var(--brand-accent)",
                        marginRight: 12,
                        flexShrink: 0,
                      }}
                    >
                      ▸
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div style={styles.metricRow}>
                {cur.metric ? (
                  <div>
                    <div
                      className={
                        cur.metric.lime ? "stat-hero lime" : "stat-hero"
                      }
                      style={{ fontSize: "clamp(40px, 4.5vw, 56px)" }}
                    >
                      {cur.metric.n}
                    </div>
                    <div className="stat-label" style={{ marginTop: 6 }}>
                      {cur.metric.l}
                    </div>
                  </div>
                ) : (
                  <div />
                )}
                <a href="#kapcsolat" className="btn btn-primary">
                  Beszéljünk →
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="sv-footer-band">
          {c.footer.map((it) => (
            <div key={it.t}>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--accent-lime)",
                  letterSpacing: 2.5,
                }}
              >
                {it.t}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "var(--text-secondary)",
                  marginTop: 6,
                  lineHeight: 1.5,
                }}
              >
                {it.d}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(40px, 5vw, 64px)" },
  intro: {
    fontSize: 16,
    lineHeight: 1.65,
    color: "var(--text-secondary)",
    maxWidth: 480,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 0,
    borderTop: "var(--border-default)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "24px 4px",
    background: "transparent",
    border: 0,
    borderBottom: "var(--border-default)",
    cursor: "pointer",
    textAlign: "left",
    width: "100%",
    color: "#fff",
    transition: "all 0.3s ease",
  },
  rowActive: {
    paddingLeft: 16,
    paddingRight: 16,
    background:
      "linear-gradient(90deg, rgba(204,255,0,0.04) 0%, rgba(204,255,0,0) 100%)",
  },
  rowLeft: { display: "flex", alignItems: "center", gap: 18 },
  rowNum: {
    fontSize: 12,
    letterSpacing: 1.5,
    fontFamily: "var(--font-mono)",
  },
  chevron: {
    fontSize: 26,
    fontFamily: "var(--font-mono)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    flexShrink: 0,
    marginLeft: 16,
  },
  detailHd: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  kbdHint: {
    fontFamily: "var(--font-mono)",
    fontSize: 10,
    color: "var(--text-tertiary)",
    letterSpacing: 2,
    border: "0.5px solid rgba(255,255,255,0.15)",
    padding: "3px 8px",
    borderRadius: 4,
  },
  detailH3: {
    fontSize: "clamp(28px, 3vw, 38px)",
    lineHeight: 1,
    marginBottom: 12,
    color: "#fff",
  },
  detailShort: {
    fontSize: 16,
    lineHeight: 1.5,
    color: "var(--brand-accent)",
    marginBottom: 20,
    fontWeight: 500,
  },
  divider: {
    height: 1,
    background: "rgba(255,255,255,0.08)",
    margin: "0 0 24px",
  },
  detailBody: {
    fontSize: 14,
    lineHeight: 1.7,
    color: "var(--text-secondary)",
    marginBottom: 24,
  },
  bullet: {
    display: "flex",
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    lineHeight: 1.5,
  },
  metricRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingTop: 24,
    borderTop: "var(--border-default)",
    gap: 24,
    flexWrap: "wrap",
  },
};
