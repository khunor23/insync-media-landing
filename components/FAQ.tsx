"use client";

import { useState, type CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

const FAQS = [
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

export function FAQ() {
  const [open, setOpen] = useState(0);
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="faq" className="section" style={{ background: "var(--surface-deep)" }}>
      <div className="container faq-wrap" ref={ref}>
        <div className="faq-left">
          <div className="eyebrow">
            <span className="dash"></span>
            <span className="label">Gyakran Ismételt Kérdések</span>
          </div>
          <h2 className="pb" style={styles.h2}>
            Bármi,
            <br />
            ami <span style={{ color: "var(--brand-accent)" }}>fáj.</span>
          </h2>
          <p style={styles.intro}>
            Ha nincs benne a válasz, írj.{" "}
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
          {FAQS.map((f, i) => (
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
