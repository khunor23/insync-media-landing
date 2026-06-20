# /preview (v1) — Copy Scratchpad

Edit the copy directly under each section. When done, send this back and I'll apply it.

**Legend:**
- `[V1-RENDERED]` = the copy currently shown on /preview
- `[SHARED]` = this copy is hard-coded once and used by both /preview and /preview-v2. Editing it changes both pages unless we fork it.

---

## 1. NAV  `[SHARED]`
File: `components/Nav.tsx`

- Logo: `INSYNC MEDIA` (image, no text edit)
- Nav links:
  - `Munkáink`
  - `Kik vagyunk`
  - `Folyamat`
  - `Kapcsolat`
- CTA button (desktop + mobile): `Beszéljünk →`

---

## 2. HERO  `[V1-RENDERED]`
File: `components/Hero.tsx` (v1 block)

- **Eyebrow:** `Short-Form Content Stratégia · 2026`
- **Headline (H1, 3 lines):** (the word `Nem` is highlighted, `Növekedést szállítunk.` is blue)
  `Nem tartalmat`
  `gyártunk.`
  `Növekedést szállítunk.`
- **Lede:** (the bold tail is in white)
  `Stratégia, ami számokat hoz. Két srác, egy közös cél: hogy a márkád eredményt hozzon.` **`Mi vagyunk a kapu a magyar és román piac között.`**
- **Primary CTA:** `Beszéljünk →`
- **Secondary CTA:** `Munkáink ↓`
- *No trust bar in v1.*

---

## 3. MARQUEE (appears 2× on the page)  `[SHARED]`
File: `components/Marquee.tsx`

Looping stats (each: `NUMBER — LABEL`):
- `3.2M` — `VIEWS / 90 NAP`
- `+187%` — `FOLLOWERS`
- `12X` — `ROAS`
- `42` — `QUAL. LEADS / HÓ`
- `94%` — `COMPLETION RATE`
- `1.5s` — `HOOK WINDOW`

---

## 4. PROBLEM SECTION  `[V1-RENDERED]` `[SHARED]`
File: `components/ProblemSection.tsx`

- **Eyebrow:** `A Probléma`
- **H2:** `A felszerelés nem számít. A stratégia igen.`  (`nem` is highlighted; `A stratégia igen.` is blue)
- **Col 01 — `A scrollozás brutális`:**
  `Az első 1.5 másodpercben dől el minden. Ha a hook nem áll meg a hüvelykujj alatt, a videód nem létezik. Mi a hookkal kezdjük, nem a logóval.`
- **Col 02 — `A számok nem hazudnak`:**
  `Senki sem azért fizet, hogy szép legyen. Azért fizet, mert működik. Mi a CTR-t és a ROAS-t mutatjuk, nem a B-rollt és a kameramozgást.`
- **Col 03 — `A rendszer nyer`:**
  `Egy vírusos videó szerencse. Százhúsz heti megjelenés rendszer. Mi a rendszert építjük, nem a szerencsét — és kipróbált keretek között dolgozunk.`

---

## 5. CASE STUDIES  `[SHARED]`
File: `components/CaseStudies.tsx`

- **Eyebrow:** `Esettanulmányok · 2025—2026`
- **H2:** `Számok, nem ígéretek.`  (`nem ígéretek.` is blue)
- **Intro:** `Három márka, három iparág, három különböző rendszer. Egy dolog közös: minden számot mi mértünk és minden számot a stratégia hozott — nem a véletlen.`

### Case 01 — EurocarsCom  (industry: `AUTÓKERESKEDELEM`)
- **Headline:** `Premium autókból kvalifikált leadek.`
- **Summary:** `A klasszikus autókereskedői kommunikáció statikus képeken áll. Mi narratívát építettünk: minden videó egy konkrét vásárlási döntést támogat, és minden végén kvalifikáló űrlap.`
- **Stats:**
  - `12X` — `ROAS` (lime-highlighted)
  - `42` — `QUAL. LEADS / HÓ`
  - `8.4%` — `CTR (IG)`
  - `€187` — `CPL`
- **"Mit Csináltunk" bullets:**
  - `Hook-stratégia: első 1.5 mp-ben árintervallum + state`
  - `TikTok + IG Reels + FB Reels szinkronizált megjelenés`
  - `Lead form embed minden CTA-n, naponta szűrve`
  - `Heti A/B tesztelt kreatív szettek (3 variáció)`
- **Quote:** `A számokat eddig nem értettem. Most látom, melyik videó hozza a vevőt — és nem a legszebb az.`

### Case 02 — Weldmaster  (industry: `IPARI / B2B`)
- **Headline:** `Hegesztés, ami fent megáll a feedben.`
- **Summary:** `B2B ipari termék rövid videós piacon — szinte mindenki hülyeségnek tartja. Mi megmutattuk, hogy a beszerző is scrollozik: a precizitás, a folyamat, a "satisfying" vágás eladja az 50 ezer eurós gépet is.`
- **Stats:**
  - `1.8M` — `VIEWS / 6 HÓ` (lime-highlighted)
  - `+312%` — `WEBOLDAL TRAFIK`
  - `94%` — `COMPLETION (IG)`
  - `17` — `B2B DEMÓ / HÓ`
- **Bullets:**
  - `Process-pornó formátum: tiszta vágás, mono számok`
  - `LinkedIn cross-post stratégia (B2B csatornafejlesztés)`
  - `Esetenkénti deep-dive: termék × konkrét munkafolyamat`
  - `Mérnök-bemutatkozó sorozat (founder-led credibility)`
- **Quote:** `Soha nem hittem volna, hogy a hegesztőgépemről 1.8 millió ember nézi a videót. És még jönnek is a megrendelések.`

### Case 03 — Salento Pizza  (industry: `F&B / GASZTRO`)
- **Headline:** `Egy pizzéria. Három hónap. 3.2M view.`
- **Summary:** `Helyi pizzéria 800 követővel. Nem volt sztori, nem volt arculat, nem volt rendszer. Mi felépítettük a brand hangját, beállítottuk a heti shootingot és megírtuk a content-naptárat — három hónap alatt regionális ikon lett.`
- **Stats:**
  - `3.2M` — `VIEWS / 90 NAP` (lime-highlighted)
  - `+187%` — `FOLLOWERS`
  - `+62%` — `BEVÉTEL`
  - `4.9` — `GOOGLE REVIEW`
- **Bullets:**
  - `Heti 1 forgatás, 12 short videó / hó kimenet`
  - `Founder-arc + signature pizza × persona-vágás`
  - `Helyi mikro-influencer barter rendszer (win-win)`  *(v1 variant — v2 says: "Helyi mikro-influencer együttműködések, mérhető terjedés")*
  - `Storytelling: minden videónak van egy konkrét tanulsága`
- **Quote:** `Eddig én voltam, aki posztolt amikor ráértem. Most rendszer van. És már nem én csinálom — pénzt termel helyettem.`

### Card footers (per case)
- Stats label: `EREDMÉNYEK · MÉRT ADAT`
- Measurement period: `MÉRÉSI IDŐSZAK` / `↗ 90 NAP / KOHORSZ`

---

## 6. KÉT SRÁC ("Hunor & Tamás")  `[V1-RENDERED]`
File: `components/KetSrac.tsx` (v1 block)

- **Eyebrow:** `Két Srác · Két Tulajdonos`
- **H2:** `Hunor & Tamás.`  (the word `Tamás.` is lime-highlighted)
- **Lede 1:** `Nincs ügynökségi színjáték, nincs felfújt csapat. Mi vagyunk azok, akikkel beszélsz, és mi vagyunk azok, akik felügyelik a munkát — ha kell, el is végezzük.`
- **Lede 2:** `Két nyelv, két piac, egy rendszer. Mi vagyunk a kapu a magyar és román piac között — magyarul gondolkodunk, románul is működünk.`
- **Meta row (3 items):**
  - `PIACOK` / `HU ↔ RO`
  - `NYELV` / `Magyar · English`
  - `SINCE` / `2023`

### Profile card 1
- **Initials:** `HK`
- **Name:** `Kádár Hunor-Attila`
- **Role:** `ALAPÍTÓ · STRATÉGIA`
- **Bio:** `A számok megszállottja. 7+ év marketing, 200+ kampány.`

### Profile card 2
- **Initials:** `KT`
- **Name:** `Kiss Tamás`
- **Role:** `GYÁRTÁS · KREATÍV IRÁNY`
- **Bio:** `Hook-mérnök. Vágás, narratíva, minden ami a feedben megáll.`

---

## 7. PROCESS  `[V1-RENDERED]` `[SHARED]`
File: `components/Process.tsx`

- **Eyebrow:** `Folyamat · Hogyan dolgozunk`
- **H2:** `Öt lépés. Egy rendszer.`  (`Egy rendszer.` is blue)
- **Intro:** `A folyamatunk nem titok. Pontosan tudod, mi mikor történik, ki a felelős, és mit kapsz. Ez a "prémium szolgáltatás" — kiszámíthatóság, nem felhajtás.`

### Step 01 — `Discovery Call`  ·  duration: `15 PERC`
- **Body:** `Te beszélsz, mi figyelünk. Megértjük a márkát, a piacot, a vásárlót. Ha nem illünk össze, megmondjuk — kávét fizetünk.`

### Step 02 — `Stratégia`  ·  duration: `7 — 10 NAP`
- **Body:** `Brand voice, hook-keretek, persona-tárgyalás, content-naptár. Minden döntésnek számszerű indoka van. Te jóváhagyod, mi szállítjuk.`

### Step 03 — `Forgatás`  ·  duration: `HAVI 1×`
- **Body:** `Egy összevont nap, 12 videóra elég anyag. Mi készülünk, te jössz, mi vágjuk. Nincs improvizáció — a stratégia szerint forgatunk.`

### Step 04 — `Megjelenés`  ·  duration: `4 CSATORNA`
- **Body:** `TikTok, IG Reels, FB Reels, YouTube Shorts. Csatornaspecifikus optimalizálás. Heti minimum 3 megjelenés, mind mérhető.`

### Step 05 — `Mérés & Iteráció`  ·  duration: `HETI · HAVI`
- **Body:** `Heti dashboard, havi riport. Mi mutatja a CTR-t, a ROAS-t, a hook completion rate-jét. Iterálunk arra, ami működik.`

---

## 8. QUALIFICATION  `[V1-RENDERED]`
File: `components/Qualification.tsx` (v1 block)

- **Eyebrow:** `Kvalifikáció · Win-Win Vagy Nincs Deal`
- **H2:** `Nem mindenkinek vagyunk. Csak a komolyaknak.`  (`Nem` is highlighted; `Csak a komolyaknak.` is blue)

### "Ez Neked Van" (YES column)  ✓
- `Számokat akarsz, nem dicséretet.`
- `Hosszú távú együttműködésre nyitott vagy.`
- `A magyar vagy román piacon növekszel.`
- `A márkádat ügynek tekinted, nem mellékprojektnek.`
- `Hajlandó vagy stratégiát követni.`

### "Ez Nem Neked Van" (NO column)  ✗
- `A "legolcsóbb csomagot" keresed.`
- `Egy hónap alatt vírusos akarsz lenni.`
- `Cinematic stúdió-minőséget vársz.`
- `Nem akarsz beleszólni a stratégiába.`
- `A kontrollt mindenáron magadnál tartod.`

---

## 9. SERVICES  `[SHARED]`
File: `components/Services.tsx`

- **Eyebrow:** `Mit Csinálunk · Szolgáltatások`
- **H2:** `Egy rendszer. Négy fegyver.`  (`Négy fegyver.` is blue)
- **Intro:** `Nem szétdarabolt szolgáltatáslista — hanem egy gondolkodás, négy aspektusban. A márkád nem akkor nő, ha "van valahol egy TikTok és egy Meta hirdetés is". Akkor nő, ha minden ugyanannak a stratégiának a kezei.`

### Service 01 — `SHORTFORM` · `Short-Form Tartalomgyártás`
- **Short:** `TikTok / Reels / FB Reels — stratégia + gyártás + mérés.`
- **Body:** `A short-form a 2026 elsőszámú márkacsatornája. Nem azért gyártunk videót, hogy "legyen tartalom", hanem azért, hogy számokat hozzon: nézettség, követő, lead, bevétel. Mindent magunk csinálunk — script, forgatás, vágás, kiposztolás, optimalizálás. Egy rendszer, két piac.`
- **Bullets:**
  - `Havi 12—16 short videó, kétnyelvű optimalizálás`
  - `Hook-tesztelés: 3 verzió / kreatív, A/B-vel`
  - `Founder-led credibility design`
  - `Tartalomnaptár + brand stratégia`
- **Metric:** `3.2M` / `TOP CASE / 90 NAP`

### Service 02 — `PERFORMANCE` · `Hirdetéskezelés`
- **Short:** `Meta · TikTok · Google. Adatvezérelt, ROAS-fókusszal.`
- **Body:** `Az organikus elérés mára minimális. A növekedés a fizetett rendszerekben dől el — de csak akkor működik, ha a kreatív és a célzás összhangban van. Mi értékesítési tölcsérben gondolkodunk: külön üzenet a nem-tudatos, a problématudatos és a vásárlásra kész közönségnek. Heti 15+ kreatív, folyamatos A/B teszt, transzparens riport.`
- **Bullets:**
  - `Funnel-stratégia: TOFU / MOFU / BOFU`
  - `Heti 15—35 ad-creative szett`
  - `Kétnyelvű kampánystruktúra (HU + RO)`
  - `Heti riport, havi optimalizációs call`
- **Metric:** `12X` / `CSÚCS-ROAS / WELDMASTER` (lime-highlighted)

### Service 03 — `WEB` · `Weboldal & Landing Page`
- **Short:** `A 0—24-es értékesítőd. Konverzióra tervezve.`
- **Body:** `A weboldalad nem digitális névjegykártya — értékesítő, aki sose alszik. Mi a CTR-t, a scroll-depth-et és a konverziót nézzük, nem a "tetszik" érzést. Bemutatkozó oldal, kampánylanding, vagy webshop — minden integrált analitikával, kétnyelvű setuppal, és olyan first-impression-nel, ami azonnal cselekvésre hív.`
- **Bullets:**
  - `Webflow / Framer / WordPress / egyedi`
  - `Beépített analitika (GA4, Meta Pixel, Hotjar)`
  - `A/B teszt-ready landing page-ek`
- **Metric:** `+187%` / `CONVERSION LIFT / SALENTO`

### Service 04 — `BRAND FILM` · `Reklámvideó & Brand Film`
- **Short:** `Amikor a termék több, mint egy 15 másodperces hook.`
- **Body:** `Akkor csinálunk hosszabb formátumú videót, amikor a márkád megérdemli a teret: prémium kategória, komplex termék, vagy valódi márkaüzenet. YouTube, weboldal, showroom, fizetett kampány — egy koncepció, több platformra optimalizált változatban. Bizalmat építünk, nem csak figyelmet.`
- **Bullets:**
  - `Forgatókönyv + képi koncepció`
  - `Profi stáb, prémium gyártás`
  - `Platform-optimalizált változatok`
  - `B-roll csomag újrahasználható assetekkel`
- **Metric:** `4.9` / `ÁTL. GOOGLE RATING`

### Services footer band (4 callouts)
- `EGYEDI ÁRAJÁNLAT` — `Discovery hívás után. Nincs sablonár — mert nincs sablonpiac sem.`
- `MIN. 3 HÓ` — `Rendszer csak hosszú távon mérhető. Havi elszámolás.`
- `HU ↔ RO` — `Mindkét piac, egy ügynökség. Anyanyelvi szinten, kulturális kódokkal.`
- `WIN-WIN` — `Vagy nincs deal. Ha nem illünk össze, megmondjuk.`

### Service CTA button (under metric)
- `Beszéljünk →`

---

## 10. QUOTE SECTION  `[V1-RENDERED]`
File: `components/QuoteSection.tsx` (v1 block)

- **Quote:** `Egy csere akkor korrekt, ha legalább tisztességes vagy bőséges. Win-win, vagy nincs deal.`
- **Attribution name:** `Kádár Hunor-Attila`
- **Attribution role:** `FOUNDER · INSYNC MEDIA`

---

## 11. MOBILE SHOWCASE  `[SHARED]`
File: `components/MobileShowcase.tsx`

- **Eyebrow:** `Görgetés-Stop · Élő Tartalom`
- **H2:** `Így állítjuk meg A HÜVELYKUJJAD.`  (`A HÜVELYKUJJAD.` is blue)
- **Intro:** `A feed nem türelmes. Az első 1.2 másodperc dönt — vagy lapoznak, vagy maradnak. Ezek a hookok azok, amik megállították a görgetést, és számokat hoztak.`
- **Legend:** `↑ TIKTOK · INSTAGRAM REELS · FACEBOOK REELS`

### Phone 1 — TikTok mock
- **Badge:** `✕ HOOK · 1.4 mp`
- **Overlay text (2 lines):** `3 hónap.` / `3.2M view.`
- **Handle:** `@salentopizza_official`
- **Caption:** `Mit csináltunk volna másképp? Mindent.`
- **Hashtags:** `#pizza #vendéglátás #stratégia`
- **Audio label:** `eredeti hang — Salento Pizza`

### Phone 2 — Instagram Reels mock
- **Badge:** `✕ HOOK · 0.9 mp` (lime)
- **Overlay text (3 lines):** `"A felszerelés` / `NEM` / `számít."`
- **Attribution overlay:** `— HUNI, INSYNC MEDIA`
- **Bottom badge:** `...itt jön a 3 ok`
- **Handle:** `insync_media · Követés`
- **Caption:** `3 dolog, amit a felszerelés helyett tanulj meg →`

### Phone 3 — Facebook Reels mock (hidden on mobile)
- **Badge:** `✕ HOOK · 1.1 mp`
- **Account:** `Weldmaster Kft.`  · `Hirdetés · 3 napja · 🌐`
- **Ad text:** `Megnyitottuk a 2026-os pályázati naptárt. Nézd meg, melyikre vagy jogosult →`
- **Top overlay tag:** `▌ 12X ROAS · ESET`
- **Big overlay text (3 lines):** `B2B` / `ipari gépek.` / `12X ROAS.`
- **Card link URL label:** `WELDMASTER.HU`
- **Card link title:** `Pályázati naptár 2026`
- **Card CTA button:** `Letöltöm`
- **Bottom action row:** `👍 Tetszik` · `💬 Komment` · `↗ Megosztás`

---

## 12. FAQ  `[SHARED]`
File: `components/FAQ.tsx`

- **Eyebrow:** `Gyakran Ismételt Kérdések`
- **H2:** `Bármi, ami fáj.`  (`fáj.` is blue)
- **Intro:** `Ha nincs benne a válasz, írj.`
- **Intro email link:** `info@insyncmedia.eu`

### Q1
- **Q:** `Mennyi idő alatt látok eredményt?`
- **A:** `Az első mérhető elmozdulás (CTR, hook completion rate) 2—3 hét. Komoly követőszám- és bevételhatás 60—90 nap. Aki egy hónap alatt vírusost ígér, hazudik vagy nincs rendszere.`

### Q2
- **Q:** `Miért a magyar ÉS román piac?`
- **A:** `Mert mi vagyunk a kapu a kettő között. Mindkét nyelv anyanyelvi szinten, mindkét piac kulturális kódjai a fejünkben. Egy márka, két piac, dupla növekedés — anélkül, hogy két ügynökséget kellene fizetned. A nyelvi precizitás kritikus a hookoknál; egy rossz szó és vége a videónak. Romániai magyar piacon élünk, magyar piacra szállítunk.`

### Q3
- **Q:** `Mi van, ha nincs kedvem szerepelni a kameraelőtt?`
- **A:** `Sok ügyfelünk nem szerepel. Vannak formátumok, ahol kéz, termék, folyamat van a kamerában — nem arc. A discovery hívás után megmondjuk, melyik formátum való a márkádnak.`

### Q4
- **Q:** `Mi az "elkötelezettség 3 hónap"? Miért nem havi?`
- **A:** `A short-form rendszer 60—90 nap alatt érik be. Egy hónap után még a sok adatból tanulunk. Aki havonta szerződtet, ad-hoc szolgáltatást ad — mi rendszert. A 3 hónap a minimum a tisztességes mérésre.`

### Q5
- **Q:** `Hagytok beleszólni a stratégiába?`
- **A:** `Igen — sőt elvárjuk. Te ismered a vásárlót, mi ismerjük a feedet. A jó stratégia a kettőnk együttműködéséből születik. Ha azt akarod, hogy mindenről te dönts: rossz helyen vagy. Ha azt akarod, hogy számszerű érveket halld minden döntésnél: jó helyen.`

### Q6
- **Q:** `Mi van, ha nem vagyok elégedett?`
- **A:** `Az első hónap után, ha úgy érzed nem illünk össze, kilépés büntetés nélkül. Korrekt cserék, win-win deal — ez a brand alapja. Nem tartunk benn senkit egy szerződéssel.`

### Q7
- **Q:** `Dolgoztok angol piacon is?`
- **A:** `Igen, secondary nyelven. De az erősségünk a magyar — ott tudunk olyan kontextusban dolgozni, ahol más ügynökség elveszik. Nemzetközi ügyfeleinknek általában a magyar fókuszú szegmensért dolgozunk.`

### Q8
- **Q:** `Cinematic stúdiót akarok. Tudtok adni?`
- **A:** `Nem. És nem is állítjuk. Mi short-form rendszert építünk, ami eredményt hoz. Aki "stúdió-minőséget" ígér 12 videóra havonta, vagy hazudik, vagy kétszer ennyibe fog kerülni. A felszerelés nem számít — a stratégia igen.`

---

## 13. FINAL CTA  `[SHARED]`
File: `components/FinalCTA.tsx`

- **Eyebrow:** `Itt Kezdődik`
- **H2:** `Beszéljünk a márkádról.`  (`márkádról.` is blue)
- **Lede:** `15 perc. Te beszélsz, mi figyelünk. Ha nem illünk össze, megmondjuk. Ha igen — építünk valamit, ami működik.`
- **Primary CTA (Calendly):** `Foglalj 15 percet →`  → currently links to `https://calendly.com/insyncmedia/discovery`
- **Secondary CTA:** `info@insyncmedia.eu`
- **Meta row (3 items):**
  - `VÁLASZIDŐ` / `< 24 óra`
  - `HÍVÁS HOSSZA` / `15 perc`
  - `KÖTELEZETTSÉG` / `Nincs.`

---

## 14. FOOTER  `[SHARED]`
File: `components/FinalCTA.tsx` (Footer block)

### Brand block (under logo)
- `STRATÉGIA · SZÁMOK · RENDSZER`
- `KAPU A HU ↔ RO PIAC KÖZÖTT · 2023 ÓTA`

### Newsletter
- **Eyebrow:** `HASZNOS`
- **H3 (2 lines):** `Havonta egy email.` / `Csak ami működik.`
- **Email input placeholder:** `email@cimed.hu`
- **Subscribe button (idle):** `Feliratkozom →`
- **Subscribe button (after submit):** `Köszi!`
- **Disclaimer:** `NINCS SPAM. CSAK SZÁMOK ÉS RENDSZER.`

### Link columns
- **Kapcsolat:**
  - `info@insyncmedia.eu`
  - `+40 759 465 388`  (link: `tel:+40759465388`)
  - `Foglalj hívást ↗`
- **Social:**
  - `Instagram ↗`  → `https://instagram.com/insyncmedia_agency`
  - `TikTok ↗`  → `https://tiktok.com/@insync_media`
  - `YouTube Shorts ↗`  → (no link yet)
- **Oldal:**
  - `Munkáink`
  - `Kik vagyunk`
  - `Folyamat`
  - `GY.I.K.`
- **Jogi:**
  - `Adatkezelési tájékoztató`
  - `Általános Szerződési Feltételek`
  - `Cookie szabályzat`
  - `Impresszum`

### Copyright
- `© 2026 INSYNC MEDIA · INSYNCMEDIA.EU`
