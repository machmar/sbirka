/* Témata MTE: ke každému kvíz (Procvičit, Zkouška) zakončený státnicovou otázkou s osnovou, a kartičky.
   Převedeno z původní samostatné stránky mte/index.html (zápočet, zkouška, státnice). */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

{
  id: "t1", num: "1.1", kind: "Státnicová otázka", src: "Přednáška 2, Lab 2",
  title: "Pasty pro hybridní integrované obvody",
  task: "Složení a význam jednotlivých složek, příprava a míchání past.",
  steps: [
    { q: "Která složka pasty určuje elektrickou funkci výsledné vrstvy (vodivá, odporová, dielektrická)?",
      opts: ["funkční složka", "tavivová složka (frita)", "organické pojivo", "rozpouštědlo"], ans: 0,
      a: R`<p>Funkční složka (kovy, oxidy kovů/ruteničitany, skla a keramika) určuje charakter vrstvy; frita zajišťuje vazbu k substrátu.</p>` },
    { q: "Tixotropie pasty znamená, že…",
      opts: ["viskozita klesá při smykovém namáhání a po jeho skončení se obnoví", "viskozita roste s teplotou", "pasta po natištění okamžitě tvrdne na vzduchu", "pasta je newtonská kapalina s konstantní viskozitou"], ans: 0,
      a: R`<p>Pod těrkou (smyk) se pasta „ztekutí“ a proteče sítem, po natištění se viskozita vrátí a motiv se nerozteče.</p>` },
    { q: "Čím se pasta finálně homogenizuje (rozbití aglomerátů, smáčení prášku pojivem)?",
      opts: ["tříválcem (three-roll mill)", "ultrazvukovou lázní", "odstředivkou", "hydraulickým lisem"], ans: 0,
      a: R`<p>Tříválcová stolice – válce s rozdílnými otáčkami a malou mezerou vytvářejí velké smykové síly.</p>` },
    { q: "Při jaké teplotě zhruba měkne/taje skelná frita v tavivové složce?",
      opts: ["500–600 °C", "150–200 °C", "850–950 °C", "1200–1400 °C"], ans: 0,
      a: R`<p>Nízkotavné sklo 500–600 °C; při výpalu 850 °C vytvoří vazbu k substrátu a matrici pro funkční složku.</p>` },
    { q: "Co se stane s organickým pojivem při výpalu?",
      opts: ["vyhoří (cca od 350 °C) a z vrstvy zmizí", "zůstane jako izolační matrice", "zreaguje se substrátem na spinel", "odpaří se už při sušení při 100 °C"], ans: 0,
      a: R`<p>Pojivo (např. ethylcelulóza) dává pastě tiskové vlastnosti a drží tvar po sušení; vyhoří v náběhové části profilu.</p>` },
    { q: "Typická funkční složka odporových past je:",
      opts: ["RuO₂ a ruteničitany", "Ag/Pd", "BaTiO₃", "čistý Al₂O₃"], ans: 0,
      a: R`<p>Vodivé oxidy (RuO₂, Bi₂Ru₂O₇, Pb₂Ru₂O₆) + skelná frita; poměr oxid/sklo určuje R□.</p>` },
    { q: "Jaká je typická velikost zrn funkční složky?",
      opts: ["1–10 µm (střed ~5 µm)", "10–50 nm", "50–100 µm", "0,5–1 mm"], ans: 0,
      a: R`<p>Velikost, tvar a distribuce zrn ovlivňují tisk (průchod oky) i vlastnosti vrstvy.</p>` },
    { q: "Proč se měděné pasty vypalují v dusíku?",
      opts: ["aby Cu neoxidovala", "aby rychleji vyhořelo pojivo", "aby se snížila teplota výpalu na 500 °C", "kvůli bezpečnosti obsluhy"], ans: 0,
      a: R`<p>Cu na vzduchu oxiduje; v N₂ je ale obtížnější vyhoření organiky – pasty mají speciální pojiva.</p>` },
    { q: "Oxidová (reaktivní) vazba pasty se substrátem (CuO, CdO) vyžaduje výpal přibližně při:",
      opts: ["950–1000 °C", "550 °C", "650 °C", "1500 °C"], ans: 0,
      a: R`<p>Na rozdíl od skelné frity (850 °C) – kombinovaná „mixed bonded“ vazba spojuje výhody obou.</p>` },
    { q: "Typická rozpouštědla v TLV pastách jsou:",
      opts: ["terpineol, butylkarbitol", "voda a ethanol", "aceton a toluen", "xylen a benzín"], ans: 0,
      a: R`<p>Musí se odpařovat až nad ~100 °C (sušení), ne při pokojové teplotě – jinak by pasta na sítu zasychala.</p>` },
    { q: "Státnice: „Složení a význam jednotlivých složek, příprava a míchání past.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li>Tlustovrstvá (TLV) struktura vzniká <b>aditivně</b> nanesením pasty (nejčastěji sítotiskem) a výpalem kolem <b>850 °C</b>; pasta je vícesložkový <b>tixotropní</b> systém.</li><li><b>Funkční složka</b> – určuje charakter vrstvy: kovy (vodivé), oxidy kovů / ruteničitany (odporové), skla a keramika (dielektrické, krycí); prášek 1–10 µm (střed ≈ 5 µm), tvar, velikost a distribuce zrn ovlivní výsledné vlastnosti.</li><li><b>Tavivová složka</b> – vazba k substrátu a matrice pro funkční složku: skelná frita (nízkotavné sklo 500–600 °C, chemická + fyzikální vazba), oxidová vazba (CuO, CdO; výpal 950–1000 °C), kombinovaná „mixed bonded“ (ZnO, CaO + méně skla).</li><li><b>Pojivová (organická) složka</b> – ethyl-/methylcelulóza, akryláty; drží částice v suspenzi a dává tiskové vlastnosti; vyhoří kolem <b>350 °C</b> beze zbytku.</li><li><b>Rozpouštědla a ředidla</b> – terpineol, butylkarbitol; nastavují viskozitu, odpařují se od ~100 °C (sušení), při pokojové teplotě se nesmí odpařovat (doba zpracovatelnosti). <b>Modifikátory</b> – smáčedla, plastifikátory, povrchově aktivní látky (tixotropie).</li><li>Rozdělení past: <b>cermetové</b> (vysokoteplotní, vzduch/N₂) × <b>polymerní</b> (vytvrzení 120–200 °C); vodivé (Ag, Au, Pd/Ag, Pt/Ag, Cu…), odporové (RuO₂, ruteničitany), dielektrické (izolační, kondenzátorové, krycí).</li><li><b>Příprava</b>: navážení práškových složek → předmíchání s organickým vehikulem → <b>tříválec</b> (mezera = max. velikost aglomerátu, rozdílné rychlosti válců → střihová síla rozbije shluky) → kontrola homogenity (grindometr), viskozity (25 ± 0,2 °C) → skladování v lednici.</li><li><b>Před použitím</b>: temperovat na pokojovou teplotu, pomalu rozmíchat (tixotropie – mícháním klesá viskozita), kontrola viskozity.</li></ol>` }
  ]
},

{
  id: "t1-k", num: "1.2", kind: "Kartičky", src: "Přednáška 2, Lab 2",
  title: "Kartičky: Pasty pro HIO",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Složky TLV pasty (4)",
      a: R`<b>Funkční</b> (určuje vlastnosti: kovy, oxidy, skla), <b>tavivová</b> (frita/oxidy – vazba k substrátu), <b>organické pojivo</b> (tiskové vlastnosti, tvar po sušení), <b>rozpouštědlo</b> (viskozita, odpaří se při sušení).` },
    { q: "Tixotropie",
      a: R`Viskozita klesá se smykovým namáháním (pod těrkou) a po jeho skončení se obnoví → pasta projde sítem a pak se nerozteče.` },
    { q: "Typy vazby pasty se substrátem",
      a: R`Skelná (frita 500–600 °C, výpal 850 °C), oxidová/reaktivní (CuO, CdO, 950–1000 °C), kombinovaná (mixed bonded).` },
    { q: "Typy past podle funkce",
      a: R`Vodivé (Ag, Pd/Ag, Au, Pt/Au, Cu), odporové (RuO₂ + sklo), dielektrické (sklo, keramika, BaTiO₃), krycí (nízkotavné sklo), pájecí, speciální (senzorové, polymerové).` },
    { q: "Výroba pasty",
      a: R`Navážení → mísení prášků s organickým nosičem → homogenizace na tříválci → kontrola (viskozita, jemnost mletí – grindometr) → balení.` }
  ]
},

{
  id: "t2", num: "2.1", kind: "Státnicová otázka", src: "Přednáška 3, Lab 1 + 2",
  title: "Sítotisk a tepelné zpracování TLV vrstev",
  task: "Popis technologie depozice TLV past, parametry procesu, následné tepelné zpracování vrstev.",
  steps: [
    { q: "Jaký je typický odtrh (snap-off) při sítotisku TLV?",
      opts: ["0,8–1 mm", "0,05–0,1 mm", "3–5 mm", "síto leží na substrátu (0 mm)"], ans: 0,
      a: R`<p>Síto se za těrkou odlepuje od substrátu; malý odtrh → rozmazání, velký → vyšší přítlak a deformace síta.</p>` },
    { q: "Světlost síta A₀ se vypočte jako:",
      opts: ["(w/(w+d))² · 100 %", "w/d · 100 %", "(d/(w+d))² · 100 %", "25,4/(w+d)"], ans: 0,
      a: R`<p>w – šířka oka, d – průměr vlákna; 25,4/(w+d) je počet ok na palec (mesh).</p>` },
    { q: "Síto s w = 45 µm a d = 18 µm má přibližně:",
      opts: ["400 mesh", "200 mesh", "100 mesh", "800 mesh"], ans: 0,
      a: R`<p>n = 25 400 µm / 63 µm ≈ 403 ok/palec; A₀ = (45/63)² ≈ 51 %.</p>` },
    { q: "Jaká je typická rychlost těrky při tisku TLV past?",
      opts: ["120–150 mm/s", "1–5 mm/s", "500–800 mm/s", "2–3 m/s"], ans: 0,
      a: R`<p>Úhel těrky 35–45°, přítlak nastavit zkouškou, rychlost ovlivňuje průchod pasty a tloušťku.</p>` },
    { q: "K čemu slouží leveling (5–10 min po tisku)?",
      opts: ["pasta se rozlije a zmizí stopy po vláknech síta", "pasta zatvrdne před sušením", "vyhoří organické pojivo", "vyrovná se teplota substrátu s pecí"], ans: 0,
      a: R`<p>Povrch se vyhladí díky obnovení viskozity a povrchovému napětí; pak sušení ~150 °C.</p>` },
    { q: "Typický vypalovací profil běžných TLV past:",
      opts: ["špička 850 °C, ~10 min, celý cyklus ~60 min", "špička 250 °C, 60 s", "špička 1600 °C, 4 h", "špička 550 °C, 2 h"], ans: 0,
      a: R`<p>Pásová pec s několika zónami; náběh – vyhoření organiky (~350 °C) – výpal – řízené chlazení.</p>` },
    { q: "Proč se krycí (posklívací) vrstva vypaluje jako poslední a při ~550 °C?",
      opts: ["nesmí ovlivnit již vypálené vodiče a rezistory", "protože sklo při 850 °C sublimuje", "aby šla trimovat abrazivně", "protože obsahuje Cu"], ans: 0,
      a: R`<p>Další výpal na 850 °C by posunul hodnoty rezistorů; krycí sklo chrání a stabilizuje.</p>` },
    { q: "Přímá šablona na sítu vzniká:",
      opts: ["nanesením fotocitlivé emulze/kapilárního filmu přímo na síto a osvitem UV přes předlohu", "vyleptáním kovové planžety", "nalepením samostatně vyvolané fólie na síto", "laserovým řezáním polyesterové tkaniny"], ans: 0,
      a: R`<p>Nepřímá: motiv se vytvoří na fólii mimo síto a pak se na síto přenese; tloušťku vrstvy určuje fólie.</p>` },
    { q: "Šablonový tisk (pájecí pasty) používá:",
      opts: ["kovovou planžetu (leptanou, laserem řezanou, galvanoplastickou)", "polyesterovou tkaninu 325 mesh", "pouze přímou emulzní šablonu", "ruční dávkovač"], ans: 0,
      a: R`<p>Šablona nemá síťovinu – otvory jsou průchozí; rozhoduje area ratio.</p>` },
    { q: "Přibližná tloušťka síťoviny vzhledem k průměru vlákna d:",
      opts: ["2–3 d", "0,5 d", "10 d", "nezávisí na d"], ans: 0,
      a: R`<p>Dvě vlákna přes sebe v místě křížení + zploštění při kalandrování.</p>` },
    { q: "Státnice: „Popis technologie depozice TLV past, parametry procesu, následné tepelné zpracování vrstev.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li><b>Princip</b>: pasta je těrkou protlačena přes oka síta s motivem (šablonou) na substrát, který je v <b>odtrhu</b> (0,8–1 mm) pod sítem; síto se za těrkou odlepí a pasta zůstane na substrátu (tixotropie).</li><li><b>Síto</b>: rámeček (Al), tkanina (nerez / polyester / polyamid; úhel 45° ke směru tisku), ovrstvení (šablona). Parametry: <b>počet ok n</b>, <b>průměr vlákna d</b>, <b>šířka oka w</b>, <b>světlost A₀</b>, tloušťka tkaniny ≈ 2–3 d.</li><li><b>Šablony</b>: přímá (fotocitlivá emulze / kapilární film → osvit UV přes předlohu → vyvolání vodou), nepřímá (motiv na fólii mimo síto, pak přilepen; kovové fólie). Šablonový tisk – kovová planžeta (leptaná, laserem řezaná, galvanoplastická).</li><li><b>Parametry tisku (vnitřní)</b>: odtrh, přítlak těrky, rychlost těrky (120–150 mm/s), úhel těrky (35–45°), tvrdost/materiál těrky. <b>Vnější faktory</b>: substrát, síto, šablona, pasta (viskozita, zrnitost), operátor, stroj (Išikawa).</li><li>Po tisku: <b>leveling</b> 5–10 min (vyrovnání stop po síťovině) → <b>sušení</b> 70–150 °C, 10–30 min (odpaření ředidel).</li><li><b>Výpal</b> v průběžné tunelové peci – profil 4 fází: sušení → <b>vyhoření organiky (~350 °C)</b> → <b>výpal (peak 850 °C, ~10 min)</b>, sintrace + tavení skla → řízené <b>chlazení</b>; celkem ~50–60 min, atmosféra vzduch (Cu: N₂).</li><li>Sled operací: čištění substrátu → tisk → leveling → sušení → výpal; opakuje se pro každou vrstvu (vodiče → rezistory → krycí sklo); na konci <b>trimování</b> rezistorů (laser/abraziva).</li><li>Alternativy depozice: šablonový tisk, dispenzní tisk (direct writing), aerosolový tisk, R2R.</li></ol>` }
  ]
},

{
  id: "t2-k", num: "2.2", kind: "Kartičky", src: "Přednáška 3, Lab 1 + 2",
  title: "Kartičky: Sítotisk a výpal",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Parametry síta",
      a: R`Počet ok n (mesh = 25,4/(w+d)), průměr vlákna d, šířka oka w, světlost A₀ = (w/(w+d))², tloušťka tkaniny ≈ 2–3 d, materiál (nerez, polyester, polyamid), napnutí.` },
    { q: "Parametry tisku",
      a: R`Odtrh 0,8–1 mm, přítlak těrky, rychlost 120–150 mm/s, úhel 35–45°, tvrdost těrky, viskozita pasty, soutisk.` },
    { q: "Výpalový profil TLV",
      a: R`Náběh → vyhoření organiky ~350 °C → výpal 850 °C cca 10 min → řízené chlazení; celkem ~60 min v pásové peci.` },
    { q: "Přímá × nepřímá šablona",
      a: R`Přímá: emulze/kapilární film na sítu, osvit UV, vyvolání vodou – odolná. Nepřímá: motiv na fólii mimo síto, pak přenesen – přesnější tloušťka a hrany.` },
    { q: "Postup HIO po vrstvách",
      a: R`Tisk → leveling → sušení → výpal, a to pro každou vrstvu (vodiče, rezistory, dielektrikum, krycí sklo) → trimování → dělení → osazení → pouzdření.` }
  ]
},

{
  id: "t3", num: "3.1", kind: "Státnicová otázka", src: "Přednáška 2 + 3, Návrh HIO",
  title: "Vlastnosti tlustovrstvých rezistorů",
  task: "Vysvětlete význam TCR, VCR, rozdíl mezi TCR a teplotní stabilitou, výkonová zatížitelnost.",
  steps: [
    { q: "Rezistor z pasty 10 kΩ/□ má délku 2 mm a šířku 1 mm. Jeho odpor je:",
      opts: ["20 kΩ", "5 kΩ", "10 kΩ", "200 kΩ"], ans: 0,
      a: R`<p>R = R□ · l/w = 10 kΩ · 2 = 20 kΩ (2 čtverce).</p>` },
    { q: "Proč se rezistory určené k trimování navrhují na cca 0,8·R?",
      opts: ["trimováním lze odpor jen zvyšovat", "trimováním se odpor snižuje", "kvůli VCR", "aby měly menší TCR"], ans: 0,
      a: R`<p>Řez zužuje proudovou dráhu → R roste. Tolerance po výpalu je ±10–20 %, proto se míří pod cílovou hodnotu.</p>` },
    { q: "VCR tlustovrstvých rezistorů je:",
      opts: ["vždy záporný – s rostoucím napětím odpor klesá", "vždy kladný", "nulový", "kladný pro vysoké R□"], ans: 0,
      a: R`<p>Kvůli polovodivé složce (tunelování přes sklo); roste s R□, klesá s délkou rezistoru.</p>` },
    { q: "HTCR se udává v rozsahu teplot:",
      opts: ["25 → 125 °C", "−55 → 25 °C", "0 → 100 °C", "25 → 850 °C"], ans: 0,
      a: R`<p>CTCR (cold) 25 → −55 °C. TCR je nelineární, proto dvě hodnoty.</p>` },
    { q: "Jaký je rozdíl mezi TCR a teplotní stabilitou (driftem)?",
      opts: ["TCR je vratná okamžitá změna, drift nevratná dlouhodobá změna po zatížení teplotou", "jde o totéž", "TCR je nevratný, drift vratný", "drift se měří v ppm/V"], ans: 0,
      a: R`<p>Stabilita: např. ΔR po 1000 h při 150 °C bez zátěže; TCR: R se po návratu na T₀ vrátí.</p>` },
    { q: "Odpor čtverce 1×1 mm a 5×5 mm ze stejné vrstvy je:",
      opts: ["stejný", "5× větší u 5×5 mm", "25× větší u 5×5 mm", "5× menší u 5×5 mm"], ans: 0,
      a: R`<p>R□ = ρ/t – nezávisí na velikosti čtverce, jen na tloušťce a rezistivitě.</p>` },
    { q: "Rezistor 500 Ω z pasty 1 kΩ/□ bude mít:",
      opts: ["A = 0,5 – je širší než delší", "A = 2 – delší než širší", "A = 500", "nelze realizovat"], ans: 0,
      a: R`<p>A = R/R□ = 0,5 → l = 0,5 w. Lepší je zvolit pastu s nižším R□ (100 Ω/□ → A = 5).</p>` },
    { q: "Typický TCR tlustovrstvých rezistorů (1–100 kΩ/□):",
      opts: ["±100–150 ppm/°C", "±1–5 ppm/°C", "±1000–5000 ppm/°C", "±0,1 %/°C"], ans: 0,
      a: R`<p>TNV (NiCr, TaN) dosahují do ±50 ppm/°C i méně.</p>` },
    { q: "Jak se TLV rezistory dostavují (trimují)?",
      opts: ["laserem (Nd:YAG) nebo abrazivním proudem korundu", "leptáním v HF", "dodatečným přetiskem stejné pasty", "ohřevem na 850 °C"], ans: 0,
      a: R`<p>Odebírá se část vrstvy (L-cut, plunge-cut); přesnost až 0,01–1 %.</p>` },
    { q: "Výkonová zatížitelnost TLV rezistoru se udává jako P₀ v jednotkách:",
      opts: ["W/mm² nebo W/in²", "W/K", "Ω/□", "ppm/W"], ans: 0,
      a: R`<p>Typ. 40–50 W/in² ≈ 0,06–0,08 W/mm²; potřebná plocha S = P/P₀.</p>` },
    { q: "Šum TLV rezistoru je nižší, když…",
      opts: ["je rezistor větší a vrstva tlustší (a nízké R□)", "je rezistor malý a tenký", "má vysoké R□", "je hodně trimovaný"], ans: 0,
      a: R`<p>Proudový (1/f) šum roste s R□, malou plochou, tenkou vrstvou a špatným trimováním.</p>` },
    { q: "Státnice: „Vysvětlete význam TCR, VCR, rozdíl mezi TCR a teplotní stabilitou, výkonová zatížitelnost.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li><b>Struktura</b>: směs vodivých oxidů (RuO₂, ruteničitany) se skelnou fritou; po výpalu síť 3D vodivých kanálků ve skelné matrici. Víc oxidu → menší R<sub>□</sub>. Odpor <b>R = R<sub>□</sub> · l/w</b> (počet čtverců).</li><li>Vlastnosti dělíme na <b>základní</b> (TCR, VCR, šum, odolnost vůči vysokému napětí) a <b>časově závislé</b> (teplotní stabilita/drift, vlhkostní stabilita, výkonová stabilita).</li><li><b>TCR</b> = relativní změna odporu na 1 °C: TCR = (R−R₀)/(R₀(T−T₀))·10⁶ [ppm/°C]; je nelineární → udává se <b>HTCR</b> (25 → 125 °C) a <b>CTCR</b> (25 → −55 °C); typicky ±100–150 ppm/°C. Kovy + (kladný), polovodiče − (záporný); TLV pasty vyvažují obojí k nule. Důležitý <b>souběh TCR</b> (tracking) – stejná pasta, délka, tloušťka.</li><li><b>VCR</b> = změna odporu s napětím (el. polem): VCR = (R₂−R₁)/(R₁(V₂−V₁)) [ppm/V]; u TLV <b>vždy záporný</b> (polovodivá složka, tunelování přes sklo); roste s R<sub>□</sub>, klesá s délkou rezistoru (E = U/l).</li><li><b>TCR × teplotní stabilita</b>: TCR je <b>vratná</b> okamžitá závislost R na teplotě (po návratu na T₀ se R vrátí). Teplotní stabilita je <b>nevratná</b> dlouhodobá změna (drift, stárnutí) po zatížení teplotou – např. ΔR po 1000 h při 150 °C (&lt; 0,3 %).</li><li><b>Výkonová zatížitelnost</b>: max. ztrátový výkon na plochu <b>P₀</b> [W/mm², W/in²] (typ. 40–50 W/in² ≈ 0,06–0,08 W/mm²); plocha <b>S = P/P₀</b>; závisí na substrátu, tloušťce, chlazení. Vlastní příkon → lokální hot-spoty (horší než vnější ohřev); nízkoohmové pasty stabilnější. Trimovací řez zúží dráhu → hot-spot.</li><li>Další: šum (tepelný + proudový, větší u vysokých R<sub>□</sub>, malých a tenkých rezistorů), vlhkostní test 85 °C / 85 % RH, tolerance po výpalu ±10–20 % → laserové trimování až ±0,01–1 %.</li></ol>` }
  ]
},

{
  id: "t3-k", num: "3.2", kind: "Kartičky", src: "Přednáška 2 + 3, Návrh HIO",
  title: "Kartičky: TLV rezistory",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Návrh TLV rezistoru – vzorce",
      a: R`R = R□·l/w; A = R/R□; S = P/P₀; w = √(S/A); l = A·w. S trimem navrhnout na 0,8·R.` },
    { q: "TCR",
      a: R`(R_T − R₀)/(R₀·(T−T₀))·10⁶ [ppm/°C]; HTCR 25→125 °C, CTCR 25→−55 °C; TLV ±100–150 ppm/°C; vratná změna.` },
    { q: "VCR",
      a: R`(R₂ − R₁)/(R₁·(V₂ − V₁)) [ppm/V]; u TLV vždy záporný; roste s R□, klesá s délkou rezistoru.` },
    { q: "Časově závislé vlastnosti TLV rezistorů",
      a: R`Teplotní stabilita (drift po 1000 h 150 °C), vlhkostní stabilita (85 °C / 85 % RH), výkonová stabilita (zatížení P₀).` },
    { q: "Trimování",
      a: R`Laser (Nd:YAG) nebo abrazivní proud korundu; L-cut, plunge-cut; jen zvyšuje R; po trimu krycí sklo; tolerance z ±10–20 % na 0,01–1 %.` }
  ]
},

{
  id: "t4", num: "4.1", kind: "Státnicová otázka", src: "Přednáška 1 + 3, Lab 6 (LTCC)",
  title: "Výroba keramických substrátů – tape casting",
  task: "Popis procesu, cílové aplikace, typy keramických substrátů a jejich parametry.",
  steps: [
    { q: "Tape casting (doctor blade) slouží k výrobě:",
      opts: ["tenkých keramických pásek (green tape)", "tenkých vrstev napařováním", "Si waferů", "pájecích kuliček"], ans: 0,
      a: R`<p>Suspenze teče pod stěrkou na pohyblivou nosnou fólii; po sušení vzniká pružná „green tape“.</p>` },
    { q: "Které pojivo se typicky používá v suspenzi pro tape casting?",
      opts: ["PVB (polyvinylbutyral)", "ethylcelulóza", "epoxid", "kolofonie"], ans: 0,
      a: R`<p>+ rozpouštědlo, disperzant, plastifikátor; mletí v kulovém mlýnu, odvzdušnění.</p>` },
    { q: "Co určuje tloušťku lité fólie?",
      opts: ["výška štěrbiny pod stěrkou, rychlost pásu, viskozita, výška hladiny", "pouze teplota sušení", "tlak lisování", "počet ok síta"], ans: 0,
      a: R`<p>Po slinování se ještě smrští (Al₂O₃ ~15–20 %).</p>` },
    { q: "Při jaké teplotě se slinuje korundová (Al₂O₃) keramika z green tape?",
      opts: ["~1500–1600 °C", "~850 °C", "~350 °C", "~2500 °C"], ans: 0,
      a: R`<p>LTCC ~850 °C, HTCC i Al₂O₃ substráty 1500–1600 °C.</p>` },
    { q: "Který substrát má nejvyšší tepelnou vodivost, ale je toxický (prach)?",
      opts: ["BeO", "AlN", "96 % Al₂O₃", "LTCC"], ans: 0,
      a: R`<p>BeO λ ≈ 250 W/m·K; AlN ~170 W/m·K s CTE blízko Si; Al₂O₃ jen ~24–35.</p>` },
    { q: "Proč se pro tenké vrstvy používá 99,5–99,6 % Al₂O₃ místo 96 %?",
      opts: ["je hladší (menší drsnost) a čistší", "je levnější", "má vyšší CTE", "lépe drží pasty"], ans: 0,
      a: R`<p>Tenké vrstvy (nm–µm) vyžadují hladký povrch; 96 % je ideální pro TLV (lepší adheze skla).</p>` },
    { q: "Který substrát má CTE nejbližší křemíku?",
      opts: ["AlN (~4,5 ppm/K)", "FR-4 (~15 ppm/K)", "Al₂O₃ (~7 ppm/K)", "Cu (~17 ppm/K)"], ans: 0,
      a: R`<p>Si 2,6 ppm/K; AlN je proto vhodný pro výkonové čipy přímo na substrátu.</p>` },
    { q: "Státnice: „Popis procesu, cílové aplikace, typy keramických substrátů a jejich parametry.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li>Substrát = nosič vrstev a součástek, propojení, izolace, odvod tepla, mechanická kompaktnost, chemická odolnost. Keramika pro vysokou spolehlivost, teploty, VF, výkon (medicína, letectví, automotive, mikrovlny).</li><li><b>Tape casting</b> (lití fólií, metoda „doctor blade“) – kontinuální výroba tenkých keramických pásek (desítky µm až ~1 mm).</li><li><b>Příprava suspenze (slurry)</b>: keramický prášek (Al₂O₃ + slinovací přísady/sklo) + rozpouštědlo + disperzant + pojivo (PVB) + plastifikátor → mletí v kulovém mlýnu → odvzdušnění (vakuum), filtrace.</li><li><b>Lití</b>: suspenze z rezervoáru teče pod <b>stěrkou (doctor blade)</b> na pohyblivou nosnou fólii (PET/Mylar, ocelový pás); tloušťku určuje výška štěrbiny, rychlost pásu, viskozita, výška hladiny.</li><li><b>Sušení</b> (protiproud vzduchu, odpaření rozpouštědla) → <b>„green tape“</b> – pružná, opracovatelná.</li><li><b>Dále</b>: řezání/vysekávání, (vrtání prokovů, tisk, laminace u vícevrstvých), <b>vyhoření pojiva</b>, <b>slinování</b> (Al₂O₃ ~1500–1600 °C, smrštění ~15–20 %; LTCC ~850 °C), rýhování laserem, broušení/leštění (tenké vrstvy).</li><li><b>Aplikace</b>: substráty pro TLV/TNV a HIO, LTCC/HTCC multilayer, MLCC kondenzátory, piezoelektrika, palivové články (SOFC), senzory, pouzdra.</li><li><b>Typy</b>: 96 % Al₂O₃ (TLV, λ ≈ 24–35 W/m·K, CTE 6,4–7 ppm/K, ε<sub>r</sub> 9), 99,5–99,6 % Al₂O₃ (tenké vrstvy, hladké), AlN (λ 170, CTE 4,5 ≈ Si, výkon), BeO (λ 250, toxický), LTCC (sklokeramika, ε<sub>r</sub> 5–8, Ag/Au, VF). Srovnání s organickými (FR-4).</li></ol>` }
  ]
},

{
  id: "t4-k", num: "4.2", kind: "Kartičky", src: "Přednáška 1 + 3, Lab 6 (LTCC)",
  title: "Kartičky: Tape casting, substráty",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Tape casting – postup",
      a: R`Suspenze (prášek, rozpouštědlo, disperzant, PVB, plastifikátor) → mletí → odvzdušnění → lití pod stěrkou na nosnou fólii → sušení → green tape → řezání/děrování → slinování.` },
    { q: "Substráty – λ a CTE",
      a: R`96 % Al₂O₃: λ 24–35 W/m·K, CTE 6,4–7; AlN: λ ~170, CTE 4,5; BeO: λ ~250 (toxický); LTCC: εr 5–8; FR-4: λ 0,3, CTE 14–17.` },
    { q: "Funkce substrátu",
      a: R`Nosič vrstev a součástek, propojení, izolace, odvod tepla, mechanická opora, chemická a teplotní odolnost.` }
  ]
},

{
  id: "t5", num: "5.1", kind: "Státnicová otázka", src: "Přednáška 9",
  title: "Porovnání tenkovrstvé a tlustovrstvé technologie",
  task: "Základní porovnání parametrů: materiály, tloušťka, rozlišení, TCR, teplotní stabilita a další.",
  steps: [
    { q: "Která technologie je aditivní a nevakuová?",
      opts: ["tlusté vrstvy (sítotisk + výpal)", "tenké vrstvy (naprašování + fotolitografie)", "obě", "žádná"], ans: 0,
      a: R`<p>TNV je typicky subtraktivní: depozice na celou plochu ve vakuu, pak litografie a leptání.</p>` },
    { q: "Typická tloušťka tenkých vrstev je:",
      opts: ["nm až jednotky µm", "10–25 µm", "100–300 µm", "1 mm"], ans: 0,
      a: R`<p>TNV ~5 nm – 2,4 µm; TLV o ~2 řády víc.</p>` },
    { q: "Typický materiál tenkovrstvých rezistorů:",
      opts: ["NiCr, TaN", "RuO₂ + sklo", "Ag/Pd", "BaTiO₃"], ans: 0,
      a: R`<p>TNV rezistory 100–300 Ω/□, TCR do ±50 ppm/°C, nízký šum.</p>` },
    { q: "Které tvrzení platí pro TNV oproti TLV?",
      opts: ["vyšší rozlišení a přesnost, ale vyšší investiční náklady", "nižší investiční náklady", "větší tloušťka vrstvy", "horší rozlišení"], ans: 0,
      a: R`<p>TNV > 2 mil. \$ vybavení, rozlišení ~25 µm (až 2,5 µm); TLV < 0,5 mil. \$, rozlišení 100–300 µm.</p>` },
    { q: "Pro výkonové a automobilové HIO se častěji používají:",
      opts: ["tlusté vrstvy", "tenké vrstvy", "pouze FR-4", "pouze LTCC s Au"], ans: 0,
      a: R`<p>TLV jsou robustní, odolné vysokým teplotám, levné, umožňují tlusté vodiče; TNV pro VF a přesné sítě.</p>` },
    { q: "Jaké metody depozice patří k tenkým vrstvám?",
      opts: ["napařování, naprašování, CVD", "sítotisk, šablonový tisk", "dispenzování, inkjet", "máčení, lití"], ans: 0,
      a: R`<p>PVD (napařování, naprašování), CVD; struktura se tvoří fotolitografií a leptáním.</p>` },
    { q: "Státnice: „Základní porovnání parametrů: materiály, tloušťka, rozlišení, TCR, teplotní stabilita a další.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li><b>Princip</b>: TLV = <b>aditivní</b>, nevakuová (sítotisk, sušení, výpal ~850 °C), heterogenní amorfní struktura. TNV = <b>subtraktivní</b>, vakuová depozice (PVD: napařování, naprašování; CVD) celé plochy + <b>fotolitografie a leptání</b>.</li><li><b>Tloušťka</b>: TNV ~5 nm – 2,4 µm (desetiny až jednotky µm); TLV ~2,4 – 24 µm (desítky µm, o 2 řády víc).</li><li><b>Rozlišení</b>: TNV ~25 µm (až 2,5 µm iontovým leptáním); TLV ~100–300 µm (lepší s fotodefinovatelnými pastami).</li><li><b>Materiály</b>: TNV – odporová NiCr, TaN (Ta₂N), bariéra Cr/TiW/Pd/Ni, vodivá Au, Al, Cu; substrát leštěná 99,6 % Al₂O₃, sklo, Si. TLV – Ag, Pd/Ag, Au, Cu; RuO₂ + sklo; 96 % Al₂O₃.</li><li><b>Rezistory</b>: TNV 100–300 Ω/□, TCR do ±50 ppm/°C (až ±5), stabilní, homogenní, nízký šum, ale citlivé na korozi; TLV 1 Ω/□ – 20 MΩ/□, TCR ±50–300 ppm/°C, odolné do vysokých teplot a nepříznivých podmínek.</li><li><b>Ekonomika</b>: TNV vysoké pořizovací náklady (&gt; 2 mil. \$), problém se zpětným získáním drahých kovů z leptacích lázní; TLV nízké (&lt; 0,5 mil. \$), snadný recyklace past, levné multilayer.</li><li><b>Aplikace</b>: TNV – VF/mikrovlnné obvody, přesné rezistorové sítě, senzory, vysoká hustota; TLV – výkonové a automobilové HIO, senzory, topné elementy, levné multilayer.</li><li>Kontaktovatelnost: TNV lepší (čisté homogenní vodiče); TLV závisí na nečistotách (sklo na povrchu).</li></ol>` }
  ]
},

{
  id: "t5-k", num: "5.2", kind: "Kartičky", src: "Přednáška 9",
  title: "Kartičky: Tenké × tlusté vrstvy",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "TNV × TLV – princip",
      a: R`TNV: vakuová depozice (PVD, CVD) celé plochy + fotolitografie (subtraktivní). TLV: sítotisk + výpal (aditivní, nevakuová).` },
    { q: "TNV × TLV – parametry",
      a: R`Tloušťka: nm–2,4 µm × 2,4–24 µm; rozlišení: ~25 µm × 100–300 µm; rezistory: NiCr/TaN, TCR ±50 × RuO₂, ±100–300; cena vybavení: > 2 mil. \$ × < 0,5 mil. \$.` }
  ]
},

{
  id: "t6", num: "6.1", kind: "Státnicová otázka", src: "Přednáška 7, Lab 3",
  title: "Kontaktování polovodičových čipů",
  task: "Popis základních metod, materiály, faktory působící na kvalitu spoje.",
  steps: [
    { q: "Ultrazvukové kontaktování (wedge) Al drátem probíhá:",
      opts: ["za pokojové teploty (UZ + tlak)", "při 300–400 °C bez UZ", "jen v ochranné atmosféře H₂", "pouze s Au drátem"], ans: 0,
      a: R`<p>Termokomprese: teplo 250–380 °C + tlak (Au); termosonické: ~150 °C + tlak + UZ (Au/Cu).</p>` },
    { q: "Jak vzniká kulička při ball bondingu?",
      opts: ["elektrickým výbojem (EFO) na konci drátu", "laserem", "pájením", "stlačením klínem"], ans: 0,
      a: R`<p>Kapilára z Al₂O₃/rubínu; 1. spoj kulička, 2. spoj stitch (klínek).</p>` },
    { q: "Hlavní výhoda ball bondingu oproti wedge bondingu:",
      opts: ["druhý spoj lze vést libovolným směrem → vyšší rychlost", "pracuje za pokojové teploty", "používá levný Al drát", "má menší rozteč"], ans: 0,
      a: R`<p>Wedge vyžaduje orientaci drátu v ose nástroje, ale umožňuje jemnější rozteč a nízkou teplotu.</p>` },
    { q: "K čemu slouží underfill u flip chipu?",
      opts: ["vyrovnává rozdílnou roztažnost čipu a substrátu (rozkládá pnutí)", "zvyšuje elektrickou vodivost bumpů", "slouží jako tavidlo", "chrání proti ESD"], ans: 0,
      a: R`<p>Epoxid plněný ~60 % SiO₂; kapilární nebo no-flow. Bez něj praskají spoje při teplotním cyklování.</p>` },
    { q: "Co je „purple plague“?",
      opts: ["křehká intermetalika Au–Al (AuAl₂) ve spoji drátu", "oxid na Cu drátu", "koroze stříbrných plošek", "zbytek tavidla"], ans: 0,
      a: R`<p>Spolu s Kirkendallovými dutinami (rychlejší difuze Al do Au) – nad ~170 °C.</p>` },
    { q: "Která metoda propojení používá polyimidovou pásku s vyleptanými Cu vývody?",
      opts: ["TAB", "flip chip", "wire bonding", "beam lead"], ans: 0,
      a: R`<p>ILB (inner lead bond) na čip, OLB (outer lead bond) na DPS; možnost testu před montáží.</p>` },
    { q: "Která metoda propojení je dvoukroková (zvlášť upevnění a propojení)?",
      opts: ["wire bonding", "flip chip", "TAB", "beam lead"], ans: 0,
      a: R`<p>Ostatní metody spojují čip mechanicky i elektricky najednou.</p>` },
    { q: "Eutektické upevnění čipu AuSi probíhá přibližně při:",
      opts: ["363 °C", "183 °C", "850 °C", "120 °C"], ans: 0,
      a: R`<p>AuSn 280 °C; epoxid s Ag se vytvrzuje 120–175 °C.</p>` },
    { q: "Jak se ověřuje kvalita drátkového spoje (Lab 3)?",
      opts: ["pull test – měření síly při odtržení", "RTG", "měření TCR", "zkouškou smáčivosti"], ans: 0,
      a: R`<p>Hodnotí se síla a místo přetržení (krček kuličky, střed drátu, odlepení spoje).</p>` },
    { q: "Státnice: „Popis základních metod, materiály, faktory působící na kvalitu spoje.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li>Dva kroky: <b>upevnění čipu (die attach)</b> – eutektické pájení AuSi (363 °C)/AuSn (280 °C), epoxidová lepidla plněná Ag (120–175 °C), Ag-sklo (CERDIP), měkké pájky – a <b>elektrické propojení</b>.</li><li>Metody propojení: <b>Wire bonding (WB)</b>, <b>Flip Chip (FC)</b>, <b>TAB</b>, <b>Beam Lead</b>. WB = 2 operace (upevnit + propojit), ostatní = mechanické i elektrické spojení najednou.</li><li><b>WB – principy</b>: <b>termokomprese</b> (teplo 250–380 °C + tlak, Au drát), <b>ultrazvuk</b> (UZ 30–120 kHz (60 kHz) + tlak, pokojová teplota, Al/AlSi1 drát), <b>termosonické</b> (teplo ~150 °C + tlak + UZ, Au/Cu drát).</li><li><b>Ball bonding</b> (kulička výbojem EFO, keramická kapilára, Au/Cu, 2. spoj „stitch“, libovolný směr – rychlejší) × <b>wedge bonding</b> (klínový nástroj z WC/TiC, Al drát, oba spoje klínové, nutná orientace drátu, pokojová teplota, jemná rozteč).</li><li><b>Flip chip</b>: čip aktivní stranou dolů na bumpech (pájkové 95Pb5Sn / 63Sn37Pb / SAC, Au stud bumpy, Cu pilíře); nejvyšší hustota vývodů, nejkratší spoje; <b>underfill</b> (epoxid + ~60 % SiO₂, kapilární / no-flow) vyrovná CTE; lepení ACA/ICA.</li><li><b>TAB</b>: polyimidová páska s vyleptanými Cu vývody, ILB na čip, OLB na DPS; bumped chip / bumped tape; možnost testu a burn-in před montáží.</li><li><b>Materiály</b>: drátky Au (25 µm, ball), Al–1 %Si (wedge), Cu (levná, tvrdá, ochranná atmosféra), Ag; plošky Al (čip), Au, Ni/Au, Pd/Ag (TLV); kapiláry Al₂O₃/rubín, wedge nástroje WC.</li><li><b>Faktory kvality</b>: čistota povrchu (organické a iontové nečistoty – plazma), oxidy (Al), tvrdost a tloušťka metalizace, parametry (síla, UZ výkon, čas, teplota), stav nástroje, tvar smyčky, <b>intermetalika Au–Al</b> (purple plague, Kirkendallovy dutiny &gt; 170 °C), skladování (suché N₂ boxy), ESD, vibrace. Kontrola: <b>pull test</b>, <b>shear test</b>, optika.</li></ol>` }
  ]
},

{
  id: "t6-k", num: "6.2", kind: "Kartičky", src: "Přednáška 7, Lab 3",
  title: "Kartičky: Kontaktování čipů",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Principy wire bondingu",
      a: R`Termokomprese (250–380 °C + tlak, Au), ultrazvuk (pokojová T, UZ 60 kHz, Al), termosonické (~150 °C + tlak + UZ, Au/Cu).` },
    { q: "Ball × wedge bonding",
      a: R`Ball: kulička výbojem EFO, kapilára, Au/Cu, libovolný směr, rychlé. Wedge: klínový nástroj WC, Al drát, oba spoje klínové, orientace v ose, jemná rozteč.` },
    { q: "Flip chip",
      a: R`Čip aktivní stranou dolů na bumpech (pájka, Au stud, Cu pilíře); nejkratší spoje, nejvyšší hustota; underfill vyrovná CTE.` },
    { q: "Upevnění čipu (die attach)",
      a: R`Eutektické AuSi 363 °C, AuSn 280 °C; lepidla s Ag (120–175 °C); Ag-sklo; měkké pájky.` }
  ]
},

{
  id: "t7", num: "7.1", kind: "Státnicová otázka", src: "Přednáška 2 (vodiče) + pájení",
  title: "Leaching a intermetalické sloučeniny",
  task: "Leaching – popis, příčiny a předcházení jevu, význam intermetalických sloučenin v pájeném spoji.",
  steps: [
    { q: "Co je leaching?",
      opts: ["rozpouštění kovové metalizace (Ag, Au) v roztavené pájce", "vznik voidů v pájce", "odpařování tavidla", "migrace iontů ve vlhku"], ans: 0,
      a: R`<p>Ploška se ztenčí až zmizí → odsmáčení, ztráta adheze.</p>` },
    { q: "Který kov se v cínu při 250 °C rozpouští nejvíce?",
      opts: ["Au (~15 %)", "Pd (~0,5 %)", "Pt (~1 %)", "Ni (velmi málo)"], ans: 0,
      a: R`<p>Ag ~6 %; proto se používají slitiny Pd/Ag, Pt/Au a bariéra Ni.</p>` },
    { q: "Proč obsahuje pájka Sn62Pb36Ag2 stříbro?",
      opts: ["je nasycena Ag, takže nerozpouští Ag metalizaci (leaching)", "pro nižší bod tání", "pro lepší smáčení Cu", "kvůli RoHS"], ans: 0,
      a: R`<p>Pájka nasycená daným kovem už jej nemá „chuť“ rozpouštět.</p>` },
    { q: "Která IMC vzniká na rozhraní pájka/Cu jako první a má tvar „scallops“?",
      opts: ["Cu₆Sn₅ (η)", "Cu₃Sn (ε)", "Ni₃Sn₄", "AuSn₄"], ans: 0,
      a: R`<p>Cu₃Sn roste mezi Cu₆Sn₅ a Cu stárnutím; v ní vznikají Kirkendallovy dutiny.</p>` },
    { q: "Je přítomnost IMC vrstvy ve spoji žádoucí?",
      opts: ["ano, tenká souvislá vrstva (~1–4 µm) dokazuje metalurgický spoj; tlustá je křehká", "ne, každá IMC je vada", "ano, čím tlustší, tím pevnější", "IMC vzniká jen u olovnatých pájek"], ans: 0,
      a: R`<p>Růst IMC ~√t, urychluje ho teplota; nadměrná vrstva → praskání, únava.</p>` },
    { q: "Jak se brání leachingu u ENIG povrchové úpravy?",
      opts: ["Ni bariéra pod tenkým Au; pájí se na Ni", "tlustou vrstvou čistého Ag", "pájením bez tavidla", "použitím vlny místo přetavení"], ans: 0,
      a: R`<p>Au se rychle rozpustí (je tenké), spoj se tvoří s Ni (Ni₃Sn₄).</p>` },
    { q: "Proč je nebezpečné vysoké množství Au v pájeném spoji (> ~3 %)?",
      opts: ["vzniká křehká AuSn₄", "spoj má vyšší bod tání o 200 °C", "zlato koroduje", "vzniká RoHS problém"], ans: 0,
      a: R`<p>Zkřehnutí spoje „gold embrittlement“.</p>` },
    { q: "Státnice: „Leaching – popis, příčiny a předcházení jevu, význam intermetalických sloučenin v pájeném spoji.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li><b>Leaching (vyluhování, rozpouštění metalizace)</b> = rozpouštění tenké kovové vrstvy (pájecí plošky, metalizace vývodů) v <b>roztavené pájce</b> s obsahem Sn → ploška se ztenčí až zmizí.</li><li><b>Příčiny</b>: vysoká rozpustnost drahých kovů v Sn (při 250 °C: Au ≈ 15 %, Ag ≈ 6 %, Pt ≈ 1 %, Pd ≈ 0,5 % hm.), vysoká teplota, dlouhá doba v tekutém stavu (dwell, vícenásobné přetavení, opravy), tenká metalizace, proudění pájky (vlna), pájka nesaturovaná daným kovem.</li><li><b>Důsledky</b>: nesmáčení/odsmáčení, ztráta adheze plošky, přerušení spoje, zkřehnutí spoje (Au → AuSn₄), snížení spolehlivosti.</li><li><b>Prevence</b>: slitiny Pd/Ag, Pt/Ag, Pt/Au, Pd/Au místo čistého Ag/Au; <b>bariérová vrstva Ni</b> (ENIG – Ni + tenké Au); pájky nasycené Ag (Sn62Pb36Ag2, SAC); nižší teplota a kratší čas, méně přetavení; tlustší metalizace; Cu vodiče (odolné); pro Au pájky na bázi In.</li><li><b>Intermetalické sloučeniny (IMC)</b> vznikají reakcí Sn s kovem plošky: <b>Cu₆Sn₅</b> (η, u pájky, „scallops“), <b>Cu₃Sn</b> (ε, u Cu, roste stárnutím), <b>Ni₃Sn₄</b>, <b>AuSn₄</b>, Ag₃Sn (desky v SAC).</li><li><b>Význam</b>: tenká souvislá IMC vrstva (~1–4 µm) je <b>důkazem metalurgického spoje</b> (smáčení) – bez ní není spoj. Nadměrná vrstva je <b>křehká</b>, roste s časem a teplotou (difuze ~√t), způsobuje praskání, Kirkendallovy dutiny, zvýšení odporu → klesá spolehlivost (únava při teplotních cyklech).</li></ol>` }
  ]
},

{
  id: "t7-k", num: "7.2", kind: "Kartičky", src: "Přednáška 2 (vodiče) + pájení",
  title: "Kartičky: Leaching a IMC",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Leaching – příčiny a prevence",
      a: R`Rozpustnost Au/Ag v Sn, vysoká T, dlouhý čas, tenká metalizace. Prevence: Pd/Ag, Pt/Au, Ni bariéra (ENIG), pájky nasycené Ag, nižší T a kratší čas.` },
    { q: "Intermetalika ve spoji",
      a: R`Cu₆Sn₅ (η, scallops u pájky), Cu₃Sn (ε, u Cu, Kirkendallovy dutiny), Ni₃Sn₄, AuSn₄ (křehký), Ag₃Sn (desky v SAC).` }
  ]
},

{
  id: "t8", num: "8.1", kind: "Státnicová otázka", src: "Přednáška pájení / BGA, Lab 5",
  title: "Pájení přetavením z pohledu přestupu tepla",
  task: "Výhody a nevýhody jednotlivých metod se zaměřením na výrobu a opravu elektronických sestav.",
  steps: [
    { q: "Která metoda přetavení nemůže přehřát součástky nad určitou mez?",
      opts: ["kondenzace v parách (vapour phase)", "IR", "horký vzduch", "laser"], ans: 0,
      a: R`<p>Max. teplota = bod varu kapaliny (Galden 230/240 °C); inertní prostředí bez O₂.</p>` },
    { q: "Hlavní nevýhoda čistě IR přetavení:",
      opts: ["absorpce závisí na barvě a materiálu → nerovnoměrný ohřev a stínění", "nelze použít N₂", "vysoká cena kapaliny", "nelze řídit profil"], ans: 0,
      a: R`<p>Proto se IR kombinuje s konvekcí; dnes standardem je konvekce.</p>` },
    { q: "Liquidus pájky SAC305 je přibližně:",
      opts: ["217 °C", "183 °C", "232 °C", "280 °C"], ans: 0,
      a: R`<p>SnPb 63/37 eutektikum 183 °C; peak pro SAC ~235–250 °C, TAL 45–90 s.</p>` },
    { q: "Co je TAL?",
      opts: ["doba nad teplotou liquidu", "teplotní gradient při chlazení", "doba předehřevu", "doba aktivace tavidla"], ans: 0,
      a: R`<p>Time Above Liquidus; krátký → studené spoje, dlouhý → tlustá IMC, poškození součástek.</p>` },
    { q: "Profil RSS se od RTS liší tím, že…",
      opts: ["má výraznou výdrž (soak) 150–200 °C", "nemá chlazení", "má dvě špičky", "je určen jen pro SnPb"], ans: 0,
      a: R`<p>RSS = ramp–soak–spike (sedlový), RTS = ramp-to-spike (lineární náběh).</p>` },
    { q: "Pro přetavení jednostranného keramického HIO je jednoduchá a vhodná metoda:",
      opts: ["kondukce (vyhřívaná deska/pás)", "vlna", "vapour phase je jediná možná", "ruční páječka"], ans: 0,
      a: R`<p>Kondukce nelze použít pro oboustranné nebo tlusté DPS.</p>` },
    { q: "Nevýhoda horkovzdušných opravárenských stanic:",
      opts: ["ofukují a ohřívají i okolní součástky, turbulence", "nelze je použít pro BGA", "pracují jen s Galdenem", "vyžadují vakuum"], ans: 0,
      a: R`<p>IR stanice ohřívají rovnoměrněji a umožňují vizuální kontrolu procesu.</p>` },
    { q: "Typická rychlost náběhu v předehřevu je:",
      opts: ["1–3 °C/s", "20–30 °C/s", "0,01 °C/s", "100 °C/s"], ans: 0,
      a: R`<p>Příliš rychlý ohřev → teplotní šok, rozstřik pasty, tombstoning.</p>` },
    { q: "Státnice: „Výhody a nevýhody jednotlivých metod se zaměřením na výrobu a opravu elektronických sestav.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li><b>Přetavení (reflow)</b> = 2 kroky: nanesení pájecí pasty (šablonový tisk, dispenzer) + osazení → ohřev definovaným <b>teplotním profilem</b> (předehřev, aktivace tavidla/soak, přetavení – peak, chlazení). RTS vs. RSS profil.</li><li>Teplo se šíří <b>zářením, prouděním, vedením a kondenzací</b> – podle toho dělíme metody.</li><li><b>IR (záření)</b>: zářiče (krátko-/středovlnné); jednoduché, levné, rychlé; ale absorpce závisí na barvě a materiálu → nerovnoměrný ohřev, <b>stínění</b> vysokými součástkami, přehřátí tmavých pouzder, velké ΔT.</li><li><b>Konvekce (nucené proudění horkého vzduchu/N₂)</b>: dnes standard ve výrobě; rovnoměrné, nezávislé na barvě, menší ΔT, N₂ omezí oxidaci; nevýhody – vyšší spotřeba energie a N₂, možnost odfouknutí malých součástek, přestup tepla závisí na rychlosti proudění. Kombinace IR + konvekce.</li><li><b>Kondenzace v parách (vapour phase, Galden)</b>: teplo z latentního tepla kondenzace; <b>max. teplota = bod varu</b> kapaliny (230/240 °C) → nelze přehřát, velmi rovnoměrné i u masivních desek, inertní prostředí bez O₂; nevýhody – cena kapaliny, nižší průchodnost, rychlý ohřev (tombstoning), řízení profilu (soft VP, vakuum).</li><li><b>Kondukce (vedení)</b>: vyhřívaná deska/pás – jednostranné keramické substráty (HIO), jednoduché; nelze pro oboustranné/tlusté DPS.</li><li>Selektivní: laser, horký pás (thermode/hot bar), indukce, horký vzduch – lokální ohřev.</li><li><b>Opravy</b>: horkovzdušné stanice (levné, univerzální; ofukují okolí, turbulence → nerovnoměrný ohřev, nutný stlačený vzduch, kaptonová páska), <b>IR stanice</b> (středovlnné 2–8 µm, rovnoměrný ohřev nezávislý na barvě, clony, vizuální kontrola procesu, málo parametrů; vyšší cena), hybridní (IR + vzduch, ERSA HR600), spodní předehřev, páječka (ne pro BGA/QFN).</li></ol>` }
  ]
},

{
  id: "t8-k", num: "8.2", kind: "Kartičky", src: "Přednáška pájení / BGA, Lab 5",
  title: "Kartičky: Pájení přetavením",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Metody přetavení",
      a: R`IR (záření), konvekce (horký vzduch/N₂ – standard), kondenzace v parách (Galden, max = bod varu), kondukce (deska), selektivní (laser, hot bar, indukce).` },
    { q: "Profil přetavení (SAC)",
      a: R`Předehřev 1–3 °C/s → soak 150–200 °C 60–120 s → peak 235–250 °C, TAL 45–90 s nad 217 °C → chlazení 2–4 °C/s.` },
    { q: "Opravárenské stanice",
      a: R`Horký vzduch (levné, ofukuje okolí), IR (rovnoměrné, nezávislé na barvě, vizuální kontrola), hybridní; vždy spodní předehřev.` }
  ]
},

{
  id: "t9", num: "9.1", kind: "Státnicová otázka", src: "Přednáška 4 (BGA/QFN), Lab 5",
  title: "Montáž a opravy pouzder BGA a QFN",
  task: "Popis pouzder, technologie montáže a opravy se zaměřením na odlišnosti jednotlivých pouzder.",
  steps: [
    { q: "Co je „dvojí pokles“ u BGA?",
      opts: ["pouzdro klesne při roztavení pasty a znovu při roztavení kuliček", "pájka se roztaví dvakrát po sobě", "pokles teploty v profilu", "dvojitý posun pouzdra osazovačem"], ans: 0,
      a: R`<p>U SnPb kuliček (183/220 °C) – typický projev správného přetavení a smáčení.</p>` },
    { q: "Samovystředění BGA je způsobeno:",
      opts: ["povrchovým napětím roztavené pájky", "magnetickými silami", "vibracemi pece", "podtlakem pod pouzdrem"], ans: 0,
      a: R`<p>Toleruje přesah až ~50 % kuličky mimo plošku; u QFN je slabší.</p>` },
    { q: "Proč se šablona na termální plošku QFN dělí na okénka (50–80 % pokrytí)?",
      opts: ["aby se pouzdro nenadzvedlo a snížily se voidy a zkraty", "aby se ušetřila pasta kvůli ceně", "aby šel spoj kontrolovat AOI", "aby se zvýšila indukčnost"], ans: 0,
      a: R`<p>Příliš mnoho pasty pod ploškou → „plavání“ pouzdra, nespájené obvodové vývody.</p>` },
    { q: "Jak se nejlépe kontrolují spoje BGA bez destrukce?",
      opts: ["RTG (2D/CT)", "AOI shora", "dye-and-pry", "mikrovýbrus"], ans: 0,
      a: R`<p>Spoje jsou skryté pod pouzdrem; dye-and-pry a výbrus jsou destruktivní.</p>` },
    { q: "K čemu slouží „wettable flanks“ u QFN?",
      opts: ["umožňují vytvoření viditelného menisku pro optickou kontrolu (AOI)", "zlepšují odvod tepla", "slouží jako termální ploška", "omezují ESD"], ans: 0,
      a: R`<p>Smáčivé boky vývodů – automotive požaduje optickou kontrolu spojů.</p>` },
    { q: "Reballing je:",
      opts: ["obnovení pájkových kuliček na demontovaném BGA", "vyrovnání ohybu DPS", "dodatečné tavení voidů", "vložení underfillu"], ans: 0,
      a: R`<p>Čištění plošek → tavidlo → šablona + kuličky → přetavení (Lab 5, ERSA HR600).</p>` },
    { q: "Vada „head-in-pillow“ vzniká typicky kvůli:",
      opts: ["prohnutí (warpage) pouzdra/DPS a oxidaci – kulička se nespojí s pastou", "přílišnému množství tavidla", "nízké indukčnosti", "použití AlN substrátu"], ans: 0,
      a: R`<p>Kulička „leží“ v pastě jako hlava v polštáři; špatně detekovatelné RTG.</p>` },
    { q: "Area ratio otvoru šablony by mělo být:",
      opts: ["> 0,66", "< 0,3", "přesně 1", "nezáleží na něm"], ans: 0,
      a: R`<p>AR = plocha otvoru / plocha stěn = L·W/(2(L+W)t); jinak pasta zůstává v otvoru.</p>` },
    { q: "U = L·di/dt: při L = 5 nH a di/dt = 0,5 A/ns vznikne napětí:",
      opts: ["2,5 V", "0,25 V", "25 V", "0,5 V"], ans: 0,
      a: R`<p>5·10⁻⁹ · 0,5·10⁹ = 2,5 V – důvod nízkoindukčních pouzder (QFN, BGA) a krátkých smyček.</p>` },
    { q: "CBGA (keramické BGA) má kuličky z vysokotavné slitiny 90Pb10Sn. Co z toho plyne?",
      opts: ["kuličky se netaví – spoj tvoří jen pasta, chybí samovystředění", "kuličky se taví už při 150 °C", "nelze je pájet", "nepotřebují pastu"], ans: 0,
      a: R`<p>Proto je u CBGA nutná pasta a přesné osazení.</p>` },
    { q: "Státnice: „Popis pouzder, technologie montáže a opravy se zaměřením na odlišnosti jednotlivých pouzder.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li><b>QFN</b> (Quad Flat No-lead; DFN, MLF, SON, LLP…): plochý leadframe pouzdřený výliskem, kontakty na spodní straně po obvodu + <b>centrální (termální) ploška</b>; malé rozměry, nízká výška, <b>nízká indukčnost</b>, výborný odvod tepla, levné. Dělení punched × sawn; vývody typu E, S, <b>WS (wettable flanks)</b> pro AOI.</li><li><b>BGA</b> (Ball Grid Array): pájkové kuličky v matici na spodní straně (rozteč 1,27 / 1,0 / 0,8 / 0,5 mm) → více vývodů na ploše, větší rozteč; PBGA, CBGA, CCGA, FBGA, µBGA, CSP, WLP, flip-chip BGA, PoP, SiP.</li><li><b>Montáž – společné</b>: tisk pasty (šablona, area ratio), osazení, přetavení podle profilu (J-STD-020, MSL – vysušení), kontrola. Spoje jsou <b>pod pouzdrem skryté</b> → RTG.</li><li><b>BGA specifika</b>: pasta nebo jen tavidlo (kuličky dodají pájku), <b>samovystředění</b> (až 50 % přesah), <b>dvojí pokles</b> (183/220 °C u SnPb), teplotní a mechanická hystereze, warpage (head-in-pillow); CBGA má vysokotavné kuličky (90Pb10Sn) – jen do pasty; návrh DPS: NSMD/SMD plošky, dog-bone, via-in-pad.</li><li><b>QFN specifika</b>: <b>malý standoff</b> (spoj tvořen jen pastou) → kritický objem pasty; centrální ploška – šablona dělená na okénka (50–80 % pokrytí), jinak <b>nadzvednutí</b> pouzdra, voidy, zkraty; tepelné prokovy (zakryté/vyplněné, jinak odsají pájku); slabší samovystředění; kontrola AOI jen u wettable flanks + RTG (voidy pod ploškou).</li><li><b>Opravy (rework)</b>: předehřev DPS zespodu + horní ohřev (IR/horký vzduch) podle profilu → sejmutí → <b>čištění plošek</b> (knot, odsávání) → u BGA <b>reballing</b> (tavidlo, šablona, kuličky, přetavení) / u QFN nanesení pasty mini-šablonou na pouzdro („bumping“) → nanesení tavidla/pasty na DPS → <b>optické sesazení</b> (dělený obraz) → přetavení → kontrola (RTG, ERSASCOPE, elektrický test daisy chain).</li><li><b>Kontrola a defekty</b>: AOI, RTG 2D/CT, SAM, dye-and-pry (destruktivní), mikrovýbrus, IR termografie; zkraty/můstky, voidy, head-in-pillow, nesmáčení, pad cratering, posun, chybějící kulička.</li></ol>` }
  ]
},

{
  id: "t9-k", num: "9.2", kind: "Kartičky", src: "Přednáška 4 (BGA/QFN), Lab 5",
  title: "Kartičky: BGA a QFN",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Specifika BGA",
      a: R`Samovystředění (až 50 % přesah), dvojí pokles, warpage → head-in-pillow, RTG kontrola, reballing; CBGA kuličky 90Pb10Sn se netaví.` },
    { q: "Specifika QFN",
      a: R`Malý standoff → kritický objem pasty; termální ploška – šablona na okénka 50–80 %; tepelné prokovy; wettable flanks pro AOI; slabší samovystředění.` },
    { q: "Kontrola BGA/QFN",
      a: R`RTG 2D/CT, AOI (QFN), SAM (akustický mikroskop), endoskop (ERSASCOPE), dye-and-pry, mikrovýbrus, daisy-chain test.` }
  ]
},

{
  id: "t10", num: "10.1", kind: "Státnicová otázka", src: "Přednáška 1 + 7 + 4",
  title: "Tepelný management",
  task: "Význam pro pouzdření, způsoby šíření tepla, náhradní tepelný obvod pouzdra s tranzistorem, analogie mezi elektrickými a tepelnými veličinami.",
  steps: [
    { q: "Tepelný odpor se v analogii s elektrickým obvodem chová jako:",
      opts: ["odpor (ΔT ↔ U, P ↔ I)", "kapacita", "indukčnost", "zdroj napětí"], ans: 0,
      a: R`<p>„Tepelný Ohmův zákon“ ΔT = Rθ·P; řazení sériově/paralelně stejně jako rezistory.</p>` },
    { q: "P = 10 W, Ta = 40 °C, RθJC = 1,5, RθCS = 0,5, RθSA = 4 K/W. Tj = ?",
      opts: ["100 °C", "60 °C", "80 °C", "140 °C"], ans: 0,
      a: R`<p>Tj = 40 + 10·(1,5+0,5+4) = 40 + 60 = 100 °C.</p>` },
    { q: "Tepelný odpor vrstvy se počítá jako:",
      opts: ["Rθ = d/(λ·S)", "Rθ = λ·S/d", "Rθ = λ·d·S", "Rθ = S/(λ·d)"], ans: 0,
      a: R`<p>d – tloušťka, λ – tepelná vodivost, S – plocha.</p>` },
    { q: "Která cesta šíření tepla roste se čtvrtou mocninou teploty?",
      opts: ["záření", "vedení", "proudění", "žádná"], ans: 0,
      a: R`<p>Stefan–Boltzmann: Φ = εσS(T₁⁴ − T₂⁴); černěné chladiče mají vyšší ε.</p>` },
    { q: "Proč nelze porovnávat RθJA dvou pouzder z různých katalogů bez dalšího?",
      opts: ["silně závisí na testovací DPS (1s × 2s2p), mědi, prokovech a proudění", "RθJA je vždy stejné", "RθJA nezávisí na pouzdru", "udává se v různých jednotkách"], ans: 0,
      a: R`<p>Porovnávat jen za stejných podmínek (JEDEC JESD51).</p>` },
    { q: "Lineární roztažnost Si je přibližně:",
      opts: ["2,6 ppm/K", "17 ppm/K", "70 ppm/K", "0,1 ppm/K"], ans: 0,
      a: R`<p>Cu 17, FR-4 14–17 v rovině (~70 v ose z), Al₂O₃ 6–7, AlN 4,5.</p>` },
    { q: "Co je TIM?",
      opts: ["teplovodivý mezivrstvový materiál (pasta, podložka) mezi pouzdrem a chladičem", "typ tranzistoru", "metoda měření Tj", "izolační keramika"], ans: 0,
      a: R`<p>Snižuje RθCS vyplněním mikronerovností (vzduch je špatný vodič).</p>` },
    { q: "Zvýšení teploty čipu o 10 °C zhruba způsobí:",
      opts: ["zkrácení životnosti přibližně na polovinu", "zdvojnásobení životnosti", "žádnou změnu", "okamžité zničení"], ans: 0,
      a: R`<p>Arrheniův vztah – degradační mechanismy rostou exponenciálně s teplotou.</p>` },
    { q: "Státnice: „Význam pro pouzdření, způsoby šíření tepla, náhradní tepelný obvod pouzdra s tranzistorem, analogie mezi elektrickými a tepelnými veličinami.“ Odpověz nahlas celou otázku, pak porovnej s osnovou.",
      a: R`<ol><li><b>Význam</b>: odvod tepla je jeden z cílů pouzdření; teplota čipu (T<sub>j</sub>) určuje funkci, parametry a <b>životnost</b> (rychlost degradace roste exponenciálně – Arrhenius, „+10 °C ≈ poloviční životnost“); rostoucí hustota výkonu (3D, chiplety); rozdílná <b>CTE</b> materiálů → mechanické namáhání, únava pájek, delaminace, warpage.</li><li><b>Šíření tepla</b>: <b>vedením</b> (kondukce, Fourier: Φ = λSΔT/d – v pevných látkách, čip → pouzdro → DPS), <b>prouděním</b> (konvekce, Newton: Φ = αSΔT – přirozená/nucená, vzduch/kapalina), <b>zářením</b> (radiace, Stefan-Boltzmann: Φ = εσS(T₁⁴−T₂⁴)). Příčinou je pohyb částic – předávání kinetické energie, dokud se teploty nevyrovnají.</li><li><b>Analogie</b>: ΔT ↔ U, Φ (P) ↔ I, R<sub>θ</sub> [K/W] ↔ R [Ω], tepelná kapacita C<sub>θ</sub> [J/K] ↔ C [F], λ ↔ σ (vodivost); „tepelný Ohmův zákon“ ΔT = R<sub>θ</sub>·Φ; sériové a paralelní řazení stejně jako u rezistorů; R<sub>θ</sub> = d/(λ·S).</li><li><b>Náhradní obvod tranzistoru s chladičem</b>: zdroj tepla P (proudový zdroj) v přechodu → R<sub>θJC</sub> (přechod–pouzdro) → R<sub>θCS</sub> (pouzdro–chladič, teplovodivá pasta/podložka) → R<sub>θSA</sub> (chladič–okolí) → T<sub>a</sub>; <b>T<sub>j</sub> = T<sub>a</sub> + P·(R<sub>θJC</sub>+R<sub>θCS</sub>+R<sub>θSA</sub>)</b>. Dynamicky přidat C<sub>θ</sub> (Cauerův/Fosterův RC článek) → přechodová tepelná impedance Z<sub>θ</sub>(t).</li><li><b>Prostředky</b>: materiály s vysokou λ (Cu, AlN, BeO, diamant, grafit), termální plošky a prokovy (QFN), DBC/TPC, chladiče, ventilátory, kapalinové chlazení, <b>heat-pipes a vapor chambers</b> (výparník–kondenzátor), TIM materiály, termoelektrické články; přizpůsobení CTE (underfill, AlN pro Si).</li><li><b>R<sub>θJA</sub></b> pouzdra závisí na DPS (1s vs. 2s2p testovací deska, měď, prokovy, proudění) → porovnávat jen za stejných podmínek.</li></ol>` }
  ]
},

{
  id: "t10-k", num: "10.2", kind: "Kartičky", src: "Přednáška 1 + 7 + 4",
  title: "Kartičky: Tepelný management",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Tepelný obvod",
      a: R`Tj = Ta + P·(RθJC + RθCS + RθSA); Rθ = d/(λS); analogie ΔT↔U, P↔I, Rθ↔R, Cθ↔C.` },
    { q: "Prostředky odvodu tepla",
      a: R`Materiály s vysokou λ, termální plošky a prokovy, DBC/TPC, chladiče, ventilátory, heat-pipes, vapor chambers, TIM, kapalinové chlazení, Peltier.` }
  ]
},

{
  id: "x1", num: "A1", kind: "Doplňková kapitola", src: "Přednáška 1 + 7, Zkouška",
  title: "Úvod: mikroelektronické technologie, substráty, pouzdření",
  task: "Moderní trendy, rozlišení, substráty, úrovně pouzdření, hermetické a nehermetické pouzdření.",
  steps: [
    { q: "Úroveň pouzdření 1 znamená:",
      opts: ["spojení čipu se substrátem pouzdra nebo leadframe", "spojení pouzdra s DPS", "spojení desek konektorem", "propojení uvnitř čipu"], ans: 0,
      a: R`<p>0 – uvnitř čipu, 1 – čip/pouzdro, 1,5 – čip přímo na desku (COB), 2 – pouzdro/DPS, 3 – karty, 4 – desky ve skříni, 5 – skříně.</p>` },
    { q: "COB (chip on board) patří do úrovně:",
      opts: ["1,5", "0", "3", "5"], ans: 0,
      a: R`<p>Přímé spojení čipu se základní deskou nebo HIO.</p>` },
    { q: "Největší problém hermetických pouzder je:",
      opts: ["zbytková vlhkost uvnitř (limit ~5000–6000 ppm H₂O)", "vysoká tepelná vodivost", "malá mechanická pevnost", "nízká cena"], ans: 0,
      a: R`<p>Řeší se vakuovým vysoušením (150 °C, 8–24 h) a plněním suchým N₂.</p>` },
    { q: "Glob-top a dam & fill jsou metody:",
      opts: ["nehermetického zapouzdření čipu kapkou polymeru", "hermetického svařování", "kontaktování drátem", "čištění substrátu"], ans: 0,
      a: R`<p>Dam & fill: nejprve hrázka z viskózního materiálu, pak vyplnění méně viskózním.</p>` },
    { q: "Mooreův zákon říká, že:",
      opts: ["počet tranzistorů na čipu se zdvojnásobí přibližně každých 18–24 měsíců", "výkon klesá na polovinu každý rok", "cena čipu roste exponenciálně", "frekvence se zdvojnásobí každý rok"], ans: 0,
      a: R`<p>Dnes pokračuje i 3D integrací a chiplety (Foveros).</p>` },
    { q: "Co je WLP?",
      opts: ["pouzdření na úrovni waferu – pouzdro velikosti čipu", "pouzdro s drátovými vývody", "typ vlnového pájení", "keramické hermetické pouzdro"], ans: 0,
      a: R`<p>Wafer Level Package – testování a propojení na waferu → levné, malé, mobilní zařízení.</p>` }
  ]
},

{
  id: "x1-k", num: "A2", kind: "Kartičky", src: "Přednáška 1 + 7, Zkouška",
  title: "Kartičky: Úvod, substráty, pouzdření",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Úrovně pouzdření 0–5",
      a: R`0 uvnitř čipu · 1 čip–pouzdro · 1,5 čip–deska (COB) · 2 pouzdro–DPS · 3 karty–systémová deska · 4 desky ve skříni · 5 skříně kabeláží.` },
    { q: "Účel pouzdra",
      a: R`Elektrické připojení, odvod tepla, mechanická ochrana, ochrana proti vlhkosti a chemii, snadná manipulace, spolehlivost a cena.` },
    { q: "Hermetické × nehermetické",
      a: R`Hermetické: kov, keramika, sklo; svařování, pájení AuSn, skelné pájky; zbytková vlhkost < 5000 ppm. Nehermetické: polymery – transfer molding, glob-top, dam & fill.` }
  ]
},

{
  id: "x2", num: "B1", kind: "Doplňková kapitola", src: "Přednáška 9, Zkouška",
  title: "Výroba polovodičových waferů a hromadné operace",
  task: "Od písku k čipu: čištění Si, Czochralski, wafery, epitaxe, oxidace, litografie, difuze, implantace, metalizace, měření.",
  steps: [
    { q: "Czochralského metoda slouží k:",
      opts: ["tažení monokrystalického ingotu z taveniny", "čištění Si destilací HSiCl₃", "oxidaci waferu", "litografii"], ans: 0,
      a: R`<p>Zárodek se otáčí a pomalu vytahuje z taveniny v křemenném kelímku; dotace přímo v tavenině.</p>` },
    { q: "Jaká látka se destiluje při čištění křemíku (Siemensův proces)?",
      opts: ["trichlorsilan HSiCl₃", "SiO₂", "SiC", "silan SiH₄ (jen pro epitaxi)"], ans: 0,
      a: R`<p>Pak redukce H₂ na vyhřáté Si tyči → polykrystalický Si 9N.</p>` },
    { q: "Polovodič typu N vzniká dotací:",
      opts: ["pětimocným prvkem (P, As, Sb)", "trojmocným prvkem (B, Ga, In)", "kyslíkem", "zlatem"], ans: 0,
      a: R`<p>Donory dodávají elektrony; typ P – akceptory (B), majoritní díry.</p>` },
    { q: "Iontová implantace oproti difuzi:",
      opts: ["má maximum koncentrace pod povrchem a je přesnější; nutné žíhání", "má maximum vždy na povrchu", "probíhá při 1200 °C", "nelze řídit hloubku"], ans: 0,
      a: R`<p>Hloubku řídí energie iontů; difuze má maximum koncentrace na povrchu.</p>` },
    { q: "Podmínka platnosti čtyřbodové metody pro objemový vzorek:",
      opts: ["h/s > 5 a vzdálenost od okraje > 4s", "h < s", "jen dva hroty", "vzorek musí být kruhový"], ans: 0,
      a: R`<p>Krajní hroty proudové, vnitřní napěťové; pro tenké vrstvy korekční faktor (R□ ≈ 4,532·U/I).</p>` },
    { q: "Metoda van der Pauw umožňuje měřit rezistivitu:",
      opts: ["plochého vzorku libovolného tvaru se 4 kontakty na obvodu", "jen kruhového vzorku 2 hroty", "jen objemového vzorku", "pouze kovů"], ans: 0,
      a: R`<p>Dvě měření R₁, R₂ s cyklickou záměnou kontaktů.</p>` },
    { q: "EUV litografie používá vlnovou délku:",
      opts: ["13,5 nm", "193 nm", "248 nm", "365 nm"], ans: 0,
      a: R`<p>DUV: 248 nm (KrF), 193 nm (ArF, immerzní); 157 nm (F₂).</p>` },
    { q: "Termická oxidace Si probíhá v rozsahu:",
      opts: ["900–1200 °C", "200–300 °C", "1500–1600 °C", "pokojové teploty"], ans: 0,
      a: R`<p>Suchá (O₂) – kvalitnější, pomalejší; mokrá (H₂O) – rychlejší.</p>` }
  ]
},

{
  id: "x2-k", num: "B2", kind: "Kartičky", src: "Přednáška 9, Zkouška",
  title: "Kartičky: Výroba čipů a waferů",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Od písku k waferu",
      a: R`SiO₂ → metalurgický Si (98 %) → HSiCl₃ + destilace → Siemens (poly-Si 9N) → Czochralski (ingot) → řezání → lapování → leptání → leštění (CMP).` },
    { q: "Hromadné operace výroby čipu",
      a: R`Epitaxe, oxidace, litografie, difuze, iontová implantace, metalizace (napařování, naprašování), CMP.` },
    { q: "Metody měření rezistivity",
      a: R`Dvoubodová (zahrnuje odpory kontaktů), čtyřbodová (h/s > 5, okraj > 4s), van der Pauw (libovolný tvar, 4 kontakty na obvodu).` }
  ]
},

{
  id: "x3", num: "C1", kind: "Doplňková kapitola", src: "Přednáška 3, Lab 6",
  title: "LTCC, TPC a DBC",
  task: "Vícevrstvá nízkoteplotní keramika a substráty pro výkonovou elektroniku.",
  steps: [
    { q: "LTCC se vypaluje přibližně při:",
      opts: ["850 °C", "1600 °C", "350 °C", "250 °C"], ans: 0,
      a: R`<p>Díky nízké teplotě lze použít Ag, Au, Pd/Ag vodiče; HTCC ~1600 °C s W/Mo.</p>` },
    { q: "Co znamená „co-fired“ u LTCC?",
      opts: ["všechny vrstvy s motivy se vypalují najednou", "každá vrstva se vypaluje zvlášť", "výpal probíhá spolu s pájením", "vypaluje se společně s FR-4"], ans: 0,
      a: R`<p>Vrstvy se natisknou, sesadí, laminují a pak společně vypálí.</p>` },
    { q: "Izostatická laminace se používá zejména:",
      opts: ["pro velký počet vrstev (> 20) – tlak působí všesměrově", "pro dutiny, které nesmí deformovat", "pro jednu vrstvu", "u FR-4"], ans: 0,
      a: R`<p>Nevýhoda: deformace dutin. Uniaxiální – jednoduchá, málo vrstev, deformace hran.</p>` },
    { q: "Hlavní nevýhodou LTCC je:",
      opts: ["smrštění při výpalu", "vysoká teplota výpalu", "nemožnost integrace pasivních prvků", "vysoké dielektrické ztráty"], ans: 0,
      a: R`<p>Kompenzace návrhem nebo zero-shrinkage pásky (HeraLock).</p>` },
    { q: "TPC (Thick Printed Copper) je:",
      opts: ["sítotisk tlusté Cu vrstvy (20–300 µm) na Al₂O₃ s výpalem v N₂", "přímé spojení Cu fólie s keramikou eutektikem", "tenkovrstvá Cu metalizace", "galvanicky zesílená FR-4"], ans: 0,
      a: R`<p>Aditivní, rozlišení až 100 µm, lepší odolnost proti teplotnímu cyklování než DBC.</p>` },
    { q: "DBC (Direct Bonded Copper) vzniká:",
      opts: ["spojením Cu fólie s keramikou eutektikem Cu–O při ~1065–1083 °C a leptáním motivu", "sítotiskem Cu pasty", "napařením Cu", "lisováním Cu prášku"], ans: 0,
      a: R`<p>Velká proudová zatížitelnost (IGBT moduly); subtraktivní.</p>` }
  ]
},

{
  id: "x3-k", num: "C2", kind: "Kartičky", src: "Přednáška 3, Lab 6",
  title: "Kartičky: LTCC, TPC, DBC",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "LTCC – vlastnosti",
      a: R`Výpal ~850 °C najednou, Ag/Au vodiče, nízké ztráty, stabilní εr, integrace R/L/C a dutin → mikrovlny, senzory; nevýhoda smrštění.` },
    { q: "Typy laminace LTCC",
      a: R`Teplotní (50–70 °C) × za studena; uniaxiální × izostatická; jednorázová × postupná.` },
    { q: "TPC × DBC",
      a: R`TPC: sítotisk Cu 20–300 µm, výpal v N₂, aditivní, 100 µm rozlišení, lepší cyklování. DBC: Cu fólie + eutektikum Cu–O ~1070 °C, leptání, IGBT moduly.` }
  ]
},

{
  id: "x4", num: "D1", kind: "Doplňková kapitola", src: "Přednáška 6 (ESD), Zkouška",
  title: "Elektrostatický výboj (ESD) a součástky citlivé na vlhkost (MSL)",
  task: "Vznik náboje, modely HBM/MM/CDM, poškození IO, EPA, uzemnění, obaly, MSL třídy.",
  steps: [
    { q: "Parametry HBM (Human Body Model):",
      opts: ["100 pF, 1500 Ω", "200 pF, 0 Ω", "1 nF, 50 Ω", "10 pF, 1 MΩ"], ans: 0,
      a: R`<p>MM: 200 pF, ~0 Ω; CDM: nabitá součástka, náběh ~400 ps.</p>` },
    { q: "Který model ESD má nejrychlejší náběh (stovky ps)?",
      opts: ["CDM", "HBM", "MM", "všechny stejný"], ans: 0,
      a: R`<p>CDM – vybití nabité součástky jedním pinem; typicky průraz hradlových oxidů.</p>` },
    { q: "Disipativní materiál má povrchový odpor:",
      opts: ["10⁵ – 10¹¹ Ω", "< 10⁵ Ω", "> 10¹¹ Ω", "< 10 Ω"], ans: 0,
      a: R`<p>Vodivé < 10⁵ Ω (od 10²), izolační ≥ 10¹¹ Ω.</p>` },
    { q: "Proč má zemnicí náramek rezistor 1 MΩ?",
      opts: ["ochrana člověka před úrazem při dotyku napětí", "pro rychlejší vybití", "aby nebyl vidět výboj", "kvůli EMC"], ans: 0,
      a: R`<p>Celkový odpor osoba–zem 7,5·10⁵ až 3,5·10⁷ Ω.</p>` },
    { q: "Ionizátor je určen především pro:",
      opts: ["neutralizaci náboje na izolantech, které nelze uzemnit", "uzemnění osob", "sušení vzduchu", "stínění obalů"], ans: 0,
      a: R`<p>Není primární ochranou; neudržovaný může předměty nabíjet.</p>` },
    { q: "Který obal lze použít i mimo EPA?",
      opts: ["stínicí (S) – metalizovaný sáček", "pouze disipativní (D)", "izolační PE sáček", "vodivý černý (C) bez uzavření"], ans: 0,
      a: R`<p>Stínicí obal vytvoří Faradayovu klec; C a D jen uvnitř EPA.</p>` },
    { q: "Floor life součástky MSL 3 je:",
      opts: ["168 h", "neomezená", "24 h", "1 rok"], ans: 0,
      a: R`<p>MSL 1 neomezeně, 2 – 1 rok, 2a – 4 týdny, 3 – 168 h, 4 – 72 h, 5 – 48 h, 5a – 24 h, 6 – dle štítku.</p>` },
    { q: "Co je „popcorn effect“?",
      opts: ["praskání pouzdra při přetavení odpařením nasáklé vlhkosti", "přeskok výboje mezi piny", "vznik bublinek v pastě při tisku", "výbuch kondenzátoru"], ans: 0,
      a: R`<p>Prevence: MBB sáčky s vysoušedlem, HIC, dodržení floor life, vysoušení (bake).</p>` },
    { q: "Druhý průraz polovodičového přechodu je způsoben:",
      opts: ["tepelnou generací nosičů – kladná zpětná vazba vede k tavení Si", "průrazem oxidu napětím", "korozí metalizace", "elektromigrací"], ans: 0,
      a: R`<p>Typické poškození velkým proudem (HBM/MM).</p>` }
  ]
},

{
  id: "x4-k", num: "D2", kind: "Kartičky", src: "Přednáška 6 (ESD), Zkouška",
  title: "Kartičky: ESD a MSL",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Modely ESD",
      a: R`HBM 100 pF / 1500 Ω (~150 ns); MM 200 pF / ~0 Ω (oscilující); CDM – vybití nabité součástky (~400 ps náběh, ~2 ns).` },
    { q: "Rezistivita ESD materiálů",
      a: R`Vodivé 10²–10⁵ Ω, disipativní 10⁵–10¹¹ Ω, izolační ≥ 10¹¹ Ω. Náramek 1 MΩ, osoba–zem 7,5·10⁵–3,5·10⁷ Ω.` },
    { q: "Kroky ochrany ESD (EPA)",
      a: R`Odolný návrh → vymezit a označit EPA → vyloučit vznik náboje (izolanty pryč) → svést (uzemnění, EBP) / neutralizovat (ionizátory) → chránit součástky (stínicí obaly) → školení.` },
    { q: "MSL úrovně",
      a: R`1 neomezeně · 2 1 rok · 2a 4 týdny · 3 168 h · 4 72 h · 5 48 h · 5a 24 h · 6 dle štítku (≤ 30 °C / 60 % RH).` }
  ]
},

{
  id: "x5", num: "E1", kind: "Doplňková kapitola", src: "Přednáška Jakost (Ing. Skácel), Zkouška",
  title: "Řízení výrobních procesů a management kvality",
  task: "Definice kvality, normy ISO, poruchy, vanová křivka, Gauss, 7 nástrojů, Kaizen, MUDA, 5S, DOE, ppm.",
  steps: [
    { q: "Kolik procent hodnot leží v intervalu ±3σ normálního rozdělení?",
      opts: ["99,73 %", "95,45 %", "68,27 %", "99,99966 %"], ans: 0,
      a: R`<p>±1σ 68,27 %, ±2σ 95,45 %.</p>` },
    { q: "200 DPS, každá 272 spojů, nalezeno 136 vad. Kolik je ppm?",
      opts: ["2500", "680", "136", "25 000"], ans: 0,
      a: R`<p>136 / (200·272) · 10⁶ = 2500 ppm.</p>` },
    { q: "Paretův diagram vychází z pravidla:",
      opts: ["80 % následků způsobí 20 % příčin", "50/50", "99,73 %", "5S"], ans: 0,
      a: R`<p>Pomáhá určit priority – řešit nejčastější vady.</p>` },
    { q: "Išikawův diagram je:",
      opts: ["diagram příčin a následků („rybí kost“)", "regulační diagram", "histogram", "síťový graf"], ans: 0,
      a: R`<p>Kategorie příčin 5M: člověk, stroj, metoda, materiál, měření (+ prostředí).</p>` },
    { q: "Vanová křivka – v jaké fázi je intenzita poruch přibližně konstantní?",
      opts: ["období normálního provozu (náhodné poruchy)", "časné poruchy", "poruchy dožitím", "během zahořování"], ans: 0,
      a: R`<p>Časné poruchy se odstraňují burn-inem.</p>` },
    { q: "5S zahrnuje Seiri, Seiton, Seiso, Seiketsu a Shitsuke. Co znamená Seiri?",
      opts: ["vytřídit (odstranit nepotřebné)", "uklízet", "standardizovat", "disciplína"], ans: 0,
      a: R`<p>Seiton – uspořádat, Seiso – čistit, Seiketsu – standardizovat, Shitsuke – disciplína; 6S + Safety.</p>` },
    { q: "Která norma stanoví požadavky na systém managementu kvality?",
      opts: ["ISO 9001", "ISO 14001", "ISO 19011", "IATF 16949 pro EMS"], ans: 0,
      a: R`<p>9000 pojmy, 9004 zlepšování, 14001 EMS, 19011 audity, IATF 16949 automotive, 13485 zdravotnictví.</p>` },
    { q: "PDCA cyklus je:",
      opts: ["Plan – Do – Check – Act", "Process – Design – Control – Audit", "Plan – Design – Correct – Approve", "Product – Defect – Cause – Action"], ans: 0,
      a: R`<p>Demingův cyklus neustálého zlepšování (Kaizen).</p>` },
    { q: "Co je MUDA?",
      opts: ["plýtvání (čekání, zásoby, transport, vady, nadvýroba…)", "japonská norma kvality", "typ regulačního diagramu", "metoda plánování experimentu"], ans: 0,
      a: R`<p>7+1 druhů; +1 = nevyužitý potenciál lidí.</p>` }
  ]
},

{
  id: "x5-k", num: "E2", kind: "Kartičky", src: "Přednáška Jakost (Ing. Skácel), Zkouška",
  title: "Kartičky: Jakost",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Definice kvality",
      a: R`Juran: způsobilost k užití. Crosby: soulad s požadavky. ISO 9001: stupeň splnění požadavků souborem inherentních znaků.` },
    { q: "7 základních nástrojů kvality",
      a: R`Išikawův diagram, kontrolní tabulka, histogram, Paretův diagram, korelační diagram, vývojový diagram, regulační diagram.` },
    { q: "4 věty systému jakosti",
      a: R`Řekni, co děláš! Napiš, co říkáš! Dělej, co máš napsáno! Zlepšuj to!` },
    { q: "MUDA 7+1",
      a: R`Čekání, zásoby, transport, vady, nadvýroba, nadbytečné zpracování, zbytečné pohyby + nevyužitý potenciál lidí.` }
  ]
},

{
  id: "x6", num: "F1", kind: "Doplňková kapitola", src: "Přednáška 9 – Eco (Ing. Skácel), Zkouška",
  title: "Legislativa a životní prostředí",
  task: "RoHS, WEEE, EuP/ErP, CE, ekodesign, LCA, MET matice, EMAS/ISO 14001, IRZ.",
  steps: [
    { q: "Limit kadmia podle RoHS v homogenním materiálu je:",
      opts: ["0,01 %", "0,1 %", "1 %", "0,001 %"], ans: 0,
      a: R`<p>Pb, Hg, Cr⁶⁺, PBB, PBDE (a ftaláty) 0,1 %.</p>` },
    { q: "Aktuální směrnice RoHS je:",
      opts: ["2011/65/EU", "2002/96/EC", "2012/19/EU", "2009/125/EC"], ans: 0,
      a: R`<p>2012/19/EU je WEEE, 2009/125/EC je ErP (ekodesign).</p>` },
    { q: "Značku CE:",
      opts: ["si výrobce deklaruje sám prohlášením o shodě", "uděluje státní zkušebna", "uděluje EU komise", "získá výrobek automaticky dovozem"], ans: 0,
      a: R`<p>Výrobce odpovídá za shodu se směrnicemi.</p>` },
    { q: "Kolik procent dopadů výrobku na ŽP je předurčeno ve fázi návrhu?",
      opts: ["~80 %", "~20 %", "~50 %", "~5 %"], ans: 0,
      a: R`<p>Proto ekodesign a LCA už při vývoji.</p>` },
    { q: "MET matice hodnotí:",
      opts: ["Material, Energy, Toxicity v jednotlivých fázích životního cyklu", "Mechanical, Electrical, Thermal vlastnosti", "Management, Environment, Technology", "Mean Exposure Time"], ans: 0,
      a: R`<p>Fáze: materiály, výroba, distribuce, užívání, konec života.</p>` },
    { q: "Na co se RoHS NEvztahuje?",
      opts: ["vojenská a kosmická technika", "spotřební elektronika", "hračky", "zdravotnické prostředky"], ans: 0,
      a: R`<p>Dále velké stacionární průmyslové nástroje, dopravní prostředky, FV panely, aktivní implantáty.</p>` },
    { q: "WEEE (2012/19/EU) se týká:",
      opts: ["sběru a recyklace elektroodpadu", "omezení nebezpečných látek", "energetické účinnosti", "značení CE"], ans: 0,
      a: R`<p>Cíl sběru 65 % hmotnosti uvedené na trh nebo 85 % vyprodukovaného odpadu.</p>` },
    { q: "Od kdy je v EU USB-C jednotným konektorem pro nabíjení telefonů?",
      opts: ["od podzimu 2024", "od 2019", "od 2030", "není povinný"], ans: 0,
      a: R`<p>Notebooky o 2 roky později.</p>` }
  ]
},

{
  id: "x6-k", num: "F2", kind: "Kartičky", src: "Přednáška 9 – Eco (Ing. Skácel), Zkouška",
  title: "Kartičky: Legislativa a ekologie",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "RoHS látky a limity",
      a: R`0,1 %: Pb, Hg, Cr⁶⁺, PBB, PBDE (+ ftaláty DEHP, BBP, DBP, DIBP); 0,01 %: Cd. Směrnice 2011/65/EU.` },
    { q: "Směrnice EU",
      a: R`RoHS 2011/65/EU (látky), WEEE 2012/19/EU (elektroodpad), ErP 2009/125/EC (ekodesign), CE (vlastní prohlášení o shodě).` },
    { q: "Fáze LCA",
      a: R`Těžba surovin → výroba DPS → montáž → používání (energie, EMC) → likvidace.` }
  ]
},

{
  id: "x7", num: "G1", kind: "Doplňková kapitola", src: "Zápočet, Cvičení HIO + Lab 1–6",
  title: "Návrh HIO a shrnutí laboratoří",
  task: "Co musíš umět k zápočtu: postup návrhu HIO, návrhová pravidla, výpočty, kontrolní otázky z laboratoří.",
  steps: [
    { q: "Doporučená šířka vodivé cesty v návrhu HIO:",
      opts: ["0,50 mm", "0,10 mm", "2,0 mm", "1,0 mm"], ans: 0,
      a: R`<p>Min 0,25, doporučeno 0,50, max 2,00 mm.</p>` },
    { q: "Doporučený přesah vodiče přes TLV rezistor:",
      opts: ["0,30 mm", "0,05 mm", "1,0 mm", "přesah není potřeba"], ans: 0,
      a: R`<p>Min 0,25, doporučeno 0,30 mm.</p>` },
    { q: "Koeficient plnění Kp při odhadu plochy substrátu HIO bývá:",
      opts: ["2,5–4", "0,5–1", "10–20", "přesně 1"], ans: 0,
      a: R`<p>Plocha = (součástky + vývody) · Kp.</p>` },
    { q: "V jakém pořadí se tisknou vrstvy HIO?",
      opts: ["vodivá → odporová → (krycí)", "odporová → vodivá", "krycí → vodivá → odporová", "na pořadí nezáleží"], ans: 0,
      a: R`<p>Vodiče mají nejvyšší teplotu výpalu; krycí sklo poslední při ~550 °C.</p>` },
    { q: "Do jaké hloubky se rýhuje substrát laserem pro dělení?",
      opts: ["25–30 % tloušťky", "90 % tloušťky", "5 % tloušťky", "prořízne se celý"], ans: 0,
      a: R`<p>Optimální pnutí pro rozlomení bez poškození elementů.</p>` },
    { q: "R = 30 kΩ, R□ = 10 kΩ/□, Umax = 48 V, P₀ = 60 mW/mm², s trimováním. Šířka rezistoru vyjde:",
      opts: ["≈ 0,82 mm", "≈ 1,44 mm", "≈ 1,52 mm", "≈ 2,4 mm"], ans: 0,
      a: R`<p>Rd = 24 kΩ, A = 2,4, P = 96 mW, S = 1,6 mm² → w = √(1,6/2,4) = 0,8165 mm, l = 1,96 mm.</p>` },
    { q: "Proč je důležitá soutisková značka v šablonách?",
      opts: ["pro přesné sesazení jednotlivých vrstev při tisku", "pro označení autora", "jako testovací rezistor", "pro odvod tepla"], ans: 0,
      a: R`<p>Každá vrstva (vodivá, odporové) má vlastní síto – musí na sebe přesně navazovat.</p>` }
  ]
},

{
  id: "x7-k", num: "G2", kind: "Kartičky", src: "Zápočet, Cvičení HIO + Lab 1–6",
  title: "Kartičky: Návrh HIO + laboratoře",
  task: "Řekni si odpověď, pak ji odkryj a porovnej.",
  steps: [
    { q: "Postup návrhu HIO",
      a: R`Plošné schéma (min. křížení) → volba součástek → výpočet rezistorů → rozměr substrátu a vývody → topologie → šablony vrstev + soutisková značka → multimotiv, pouzdření.` },
    { q: "Návrhová pravidla HIO (doporučené)",
      a: R`Cesta 0,5 mm, mezera 0,5 mm, od okraje 0,8 mm, přesah rezistoru 0,3 mm, rezistor 1–5 mm, součástky od sebe 0,5 / od okraje 0,8 mm, vývody 2,0 mm / rozteč 2,5 mm.` }
  ]
},

{
  id: "x7-lab", num: "G3", kind: "Laboratoře", src: "návody k laboratorním úlohám",
  title: "Kontrolní otázky z návodů",
  task: "Odpověz nahlas, pak odkryj vzorovou odpověď.",
  steps: [
    { q: "Lab 1 – šablona: Uveďte a vysvětlete základní parametry síťoviny.",
      a: R`Počet ok (mesh), průměr vlákna d, šířka oka w, světlost A₀ = (w/(w+d))², tloušťka tkaniny (2–3 d), materiál a napnutí. Viz <a href="#t2">téma 2</a>.` },
    { q: "Lab 1 – šablona: Vysvětlete vztah mezi typem šablony (přímá × nepřímá) a tloušťkou natištěné vrstvy.",
      a: R`Tloušťku vrstvy určuje tloušťka tkaniny + tloušťka šablony nad tkaninou (emulze/film). Nepřímá šablona (fólie) má přesně definovanou tloušťku a ostré hrany; u přímé závisí na počtu nánosů emulze nebo tloušťce kapilárního filmu.` },
    { q: "Lab 2 – sítotisk: Vysvětlete vlastními slovy princip sítotisku.",
      a: R`Pasta je těrkou protlačena oky síta v místech motivu na substrát pod sítem (odtrh); síto se za těrkou odlepí, pasta zůstane díky tixotropii a adhezi k substrátu.` },
    { q: "Lab 2 – sítotisk: K čemu slouží operace leveling?",
      a: R`Po tisku se nechá pasta 5–10 min v klidu – rozlije se, zmizí stopy po vláknech síta a vyhladí se povrch; pak se suší.` },
    { q: "Lab 3 – pouzdření: Popište způsoby kontaktování čipů a rozdíly mezi ball a wedge bondingem.",
      a: R`WB (TC, US, TS), FC, TAB, beam lead. Ball: kulička výbojem, kapilára, Au, libovolný směr, teplo. Wedge: klínek, Al, UZ, pokojová T, orientace v ose drátu. Viz <a href="#t6">téma 6</a>.` },
    { q: "Lab 3 – pouzdření: Zdůvodněte hlavní požadavky na pouzdra.",
      a: R`Elektrické připojení, odvod tepla, mechanická a klimatická ochrana, manipulace, spolehlivost, cena. Viz <a href="#x1">kapitola A</a>.` },
    { q: "Lab 3 – pouzdření: Jak se liší klasický holý čip od provedení flip chip?",
      a: R`Klasický čip: aktivní strana nahoru, plošky po obvodu, propojení drátky. Flip chip: aktivní strana dolů, bumpy po celé ploše, přímý spoj se substrátem – kratší spoje, víc vývodů, potřeba underfillu.` },
    { q: "Lab 4 – dokončovací operace: Popište rozdělení pájení do základních skupin a princip přetavení.",
      a: R`Měkké (< 450 °C) × tvrdé; strojní: vlnou (THT, lepené SMD) × přetavením (pasta + profil); ruční, selektivní. Přetavení: nanesení pasty, osazení, ohřev podle profilu. Viz <a href="#t8">téma 8</a>.` },
    { q: "Lab 5 – BGA: Shrňte rozdíly mezi způsoby ohřevu při opravách BGA.",
      a: R`Horký vzduch – levný, rychlý, ale ofukuje okolí a potřebuje trysky; IR – rovnoměrný, nezávislý na barvě (středovlnný), lze sledovat proces, clony; vždy spodní předehřev. Viz <a href="#t9">téma 9</a>.` },
    { q: "Lab 5 – BGA: Popište způsoby kontroly spojů BGA.",
      a: R`RTG (2D, CT), optická kontrola okraje endoskopem (ERSASCOPE), elektrický test (daisy-chain, boundary scan), destruktivní dye-and-pry a mikrovýbrus, SAM.` },
    { q: "Lab 5 – BGA: Vysvětlete princip samovystředění BGA.",
      a: R`Roztavená pájka minimalizuje svou povrchovou energii → povrchové napětí táhne pouzdro tak, aby kuličky byly souose s ploškami (toleruje až ~50 % přesah).` },
    { q: "Lab 6 – LTCC: Popište typy laminace z hlediska tlaku a počtu cyklů.",
      a: R`Tlak: uniaxiální (jeden směr, jednoduchá, málo vrstev) × izostatická (všesměrová v kapalině, > 20 vrstev). Cykly: jednorázová × postupná (dutiny, kanálky). Viz <a href="#x3">kapitola C</a>.` },
    { q: "Lab 6 – LTCC: Porovnejte LTCC a korundovou keramiku Al₂O₃.",
      a: R`LTCC: výpal ~850 °C najednou, vícevrstvá, Ag/Au, integrované pasivní prvky a dutiny, nižší λ (~3 W/m·K), smrštění. Al₂O₃: slinutá 1600 °C, jedna vrstva, tvrdá, λ 24–35 W/m·K, rozměrově stálá, TLV se vypalují postupně.` }
  ]
}

]);
})();
