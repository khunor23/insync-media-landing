"use client";

import { useState, type CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

type Faq = { q: string; a: string };
type FaqCopy = {
  eyebrow: string;
  intro: string;
  faqs: Faq[];
};

const FAQS_V1: Faq[] = [
  {
    q: "Mennyi idő alatt látok eredményt?",
    a: "Egy új stratégia elindítása intenzív. Az első hetek csakis kalibrációról szólnak. Stabil nézőbázist és domináns jelenlétet 60–90 nap alatt építünk fel. Aki egy hónap alatt csodát ígér, az hazudik.",
  },
  {
    q: "Jelen vagytok a Romániai piacon is?",
    a: "Erdélyi alapokkal kezdtük, ezért pontosan értjük mind a magyar, mind a román piac kulturális kódjait. A short-form videóknál nem elég a puszta fordítás — egy rossz szó vagy természetellenes kifejezés a hookban, és a néző azonnal továbbgörget. Mindkét nyelvet anyanyelvi szinten toljuk, így egyetlen csapattal, egyetlen letisztult stratégiával nyitjuk meg neked a román piacot is. Dupla növekedési potenciál, felesleges ügynökségi körök nélkül.",
  },
  {
    q: "Mi van, ha nem akarok a kamera elé állni?",
    a: "Természetesen. Sok ügyfelünk dönt úgy, hogy az arcát nem, csak a vízióját adja a márkához. Kiterjedt kapcsolatrendszerünkön keresztül felkészült tartalomgyártókat vonunk be a projektekbe, hogy a vizuális kommunikációd profi és kompromisszummentes legyen. Ráadásul nem minden márkának kell influenszerkednie. Rengeteg esztétikus, prémium formátum létezik (faceless tartalmak, termékfókusz), ami arc nélkül is brutálisan jól köti le a figyelmet.",
  },
  {
    q: "Milyen gyorsan kapom meg a kész videókat?",
    a: "Gyorsak vagyunk, ha ég a ház, de a jó tartalomhoz rendszer kell. Csináltunk már nulláról kész videót másnapra, de általában az elején belőjük az ütemtervet. Ha rábólintasz, akár egy héten belül.",
  },
  {
    q: "Hagytok beleszólni a stratégiába?",
    a: "Naná. A te céged, a te piacod. Ez egy közös munka. Mi viszont nem bólogatni vagyunk itt: ha valami szakmailag rossz ötlet, azt kerek perec meg fogjuk mondani.",
  },
  {
    q: "Mi van, ha nem vagyok elégedett?",
    a: "Az első hónap után, ha úgy érzed, nem illünk össze, kiléphetsz büntetés nélkül. Win-win, vagy nincs deal. Nem tartunk benn senkit egy papírral.",
  },
  {
    q: "Dolgoztok angol piacon is?",
    a: "Igen. Bár a fókuszunk Magyarországon és a régióban van, a munkánknak nem szabnak gátat a földrajzi határok sem. Ha igény van rá, az angol nyelvű piacon is kíméletlenül hozzuk ugyanazt a prémium minőséget és figyelmet. A stratégia és a rendszer nyelvtől függetlenül működik — az eredményeket ott is letesszük az asztalra.",
  },
  {
    q: "Mennyibe kerül a közös munka? / Mennyi az annyi?",
    a: "Az árazásunk 100%-ban egyedi. A kampány mérete, a videók száma és a hirdetési stratégia határozza meg a végösszeget. Felmérjük az igényeid, és adunk egy pontos, rád szabott ajánlatot.",
  },
];

const FAQS_V2: Faq[] = [
  {
    q: "Mennyi idő alatt látok eredményt?",
    a: "Az első mérhető elmozdulás (CTR, hook completion rate) 2—3 hét. Komoly követőszám- és bevételhatás 60—90 nap. Aki egy hónap alatt vírusost ígér, hazudik vagy nincs rendszere.",
  },
  {
    q: "Miért a magyar ÉS román piac?",
    a: "Mert mi vagyunk a kapu a kettő között. Mindkét nyelv anyanyelvi szinten, mindkét piac kulturális kódjai a fejünkben. Egy márka, két piac, dupla növekedés — anélkül, hogy két ügynökséget kellene fizetned. A nyelvi precizitás kritikus a hookoknál; egy rossz szó és vége a videónak. Romániai magyar piacon élünk, magyar piacra szállítunk.",
  },
  {
    q: "Mi van, ha nincs kedvem szerepelni a kameraelőtt?",
    a: "Sok ügyfelünk nem szerepel. Vannak formátumok, ahol kéz, termék, folyamat van a kamerában — nem arc. A discovery hívás után megmondjuk, melyik formátum való a márkádnak.",
  },
  {
    q: 'Mi az "elkötelezettség 3 hónap"? Miért nem havi?',
    a: "A short-form rendszer 60—90 nap alatt érik be. Egy hónap után még a sok adatból tanulunk. Aki havonta szerződtet, ad-hoc szolgáltatást ad — mi rendszert. A 3 hónap a minimum a tisztességes mérésre.",
  },
  {
    q: "Hagytok beleszólni a stratégiába?",
    a: "Igen — sőt elvárjuk. Te ismered a vásárlót, mi ismerjük a feedet. A jó stratégia a kettőnk együttműködéséből születik. Ha azt akarod, hogy mindenről te dönts: rossz helyen vagy. Ha azt akarod, hogy számszerű érveket halld minden döntésnél: jó helyen.",
  },
  {
    q: "Mi van, ha nem vagyok elégedett?",
    a: "Az első hónap után, ha úgy érzed nem illünk össze, kilépés büntetés nélkül. Korrekt cserék, win-win deal — ez a brand alapja. Nem tartunk benn senkit egy szerződéssel.",
  },
  {
    q: "Dolgoztok angol piacon is?",
    a: "Igen, secondary nyelven. De az erősségünk a magyar — ott tudunk olyan kontextusban dolgozni, ahol más ügynökség elveszik. Nemzetközi ügyfeleinknek általában a magyar fókuszú szegmensért dolgozunk.",
  },
  {
    q: "Cinematic stúdiót akarok. Tudtok adni?",
    a: 'Nem. És nem is állítjuk. Mi short-form rendszert építünk, ami eredményt hoz. Aki "stúdió-minőséget" ígér 12 videóra havonta, vagy hazudik, vagy kétszer ennyibe fog kerülni. A felszerelés nem számít — a stratégia igen.',
  },
];

const COPY: Record<Version, FaqCopy> = {
  v1: {
    eyebrow: "ÖNTSÜNK TISZTA VIZET A POHÁRBA",
    intro: "Ha nincs benne a válasz, írj.",
    faqs: FAQS_V1,
  },
  v2: {
    eyebrow: "Gyakran Ismételt Kérdések",
    intro: "Ha nincs benne a válasz, írj.",
    faqs: FAQS_V2,
  },
};

export function FAQ({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  const [open, setOpen] = useState(0);
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="faq" className="section" style={{ background: "var(--surface-deep)" }}>
      <div className="container faq-wrap" ref={ref}>
        <div className="faq-left">
          <div className="eyebrow">
            <span className="dash"></span>
            <span className="label">{c.eyebrow}</span>
          </div>
          {version === "v1" ? (
            <h2 className="pb" style={styles.h2}>
              Kérdések, amiket
              <br />
              <span style={{ color: "var(--brand-accent)" }}>
                úgyis fel fogsz tenni.
              </span>
            </h2>
          ) : (
            <h2 className="pb" style={styles.h2}>
              Bármi,
              <br />
              ami <span style={{ color: "var(--brand-accent)" }}>fáj.</span>
            </h2>
          )}
          <p style={styles.intro}>
            {c.intro}{" "}
            <a
              href="mailto:info@insyncmedia.eu"
              style={{
                color: "var(--accent-lime)",
                textDecoration: "none",
                borderBottom: "1px solid var(--accent-lime)",
              }}
            >
              info@insyncmedia.eu
            </a>
            .
          </p>
        </div>
        <div>
          {c.faqs.map((f, i) => (
            <div
              key={i}
              className={"faq-item" + (open === i ? " open" : "")}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <div className="faq-q">
                <span>
                  <span
                    className="mono"
                    style={{
                      color: "var(--text-tertiary)",
                      fontSize: 11,
                      marginRight: 18,
                    }}
                  >
                    0{i + 1}
                  </span>
                  {f.q}
                </span>
                <span className="chevron">+</span>
              </div>
              <div className="faq-a">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(40px, 5vw, 72px)", marginBottom: 24 },
  intro: {
    fontSize: 15,
    lineHeight: 1.65,
    color: "var(--text-secondary)",
    maxWidth: 360,
  },
};
