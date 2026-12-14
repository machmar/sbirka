/* Výpočty ze cvičení a laboratoří: na původní stránce MTE to byly kalkulačky, tady příklady po krocích
   s jejich předvyplněnými hodnotami. Výsledky přepočítané. */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

{
  id: "v1", num: "3.1", kind: "Návrh HIO", src: "cvičení HIO, téma 1.3",
  title: "Návrh tlustovrstvého rezistoru",
  task: "Navrhni rezistor R = 30 kΩ z pasty R_{□} = 10 kΩ/□ pro napětí U = 48 V, měrné zatížení P_0 = 60 mW/mm². Rezistor se bude trimovat.",
  given: ["odpor R = 30 kΩ", "vrstvový odpor R_{□} = 10 kΩ/□", "napětí U = 48 V", "měrné zatížení P_0 = 60 mW/mm²"],
  steps: [
    { q: "Návrhová hodnota R_d", sym: "R_d|Rd", unit: "kΩ", ans: 24,
      hint: "Trimováním se odpor jen zvyšuje, proto se navrhuje na 0,8·R.",
      tex: R`R_d=0{,}8\cdot R=0{,}8\cdot30=24\ \mathrm{k\Omega}`, why: "Laser odpor vždy jen zvětší (řez zúží dráhu), takže se začíná pod cílovou hodnotou." },
    { q: "Počet čtverců A", sym: "A", unit: "–", ans: 2.4,
      hint: "A = R_d / R_{□}.",
      tex: R`A=\frac{l}{w}=\frac{R_d}{R_\square}=\frac{24}{10}=2{,}4`, why: "" },
    { q: "Ztrátový výkon P", sym: "P", unit: "mW", ans: 96,
      hint: "P = U² / R_d.",
      tex: R`P=\frac{U^2}{R_d}=\frac{48^2}{24\,000}=0{,}096\ \mathrm W=96\ \mathrm{mW}`, why: "" },
    { q: "Potřebná plocha S", sym: "S", unit: "mm²", ans: 1.6,
      hint: "S = P / P_0.",
      tex: R`S=\frac{P}{P_0}=\frac{96}{60}=1{,}6\ \mathrm{mm^2}`, why: "" },
    { q: "Šířka rezistoru w", sym: "w", unit: "mm", ans: 0.8165,
      hint: "S = l·w a l = A·w, tedy S = A·w².",
      tex: R`w=\sqrt{\frac{S}{A}}=\sqrt{\frac{1{,}6}{2{,}4}}=0{,}816\ \mathrm{mm}`, why: "" },
    { q: "Délka rezistoru l", sym: "l", unit: "mm", ans: 1.96,
      hint: "l = A·w.",
      tex: R`l=A\cdot w=2{,}4\cdot0{,}816=1{,}96\ \mathrm{mm}`,
      why: "Šířka vyšla pod 1 mm, což je minimum podle návrhových pravidel HIO. Zachovej A a oba rozměry zvětši (w = 1 mm, l = 2,4 mm): plocha jen naroste, výkonově je to v pořádku. K délce se přičte přesah na vodič 2 × 0,3 mm." }
  ],
  tk: [[R`R=R_\square\frac{l}{w}=R_\square A`, "T"], [R`S=\frac{P}{P_0},\ w=\sqrt{S/A},\ l=Aw`, "T"], [R`1\ \mathrm{W/in^2}=1{,}55\ \mathrm{mW/mm^2}`, "+"]]
},
{
  id: "v2", num: "3.2", kind: "Sítotisk", src: "Lab 1, téma 1.2",
  title: "Parametry síta",
  task: "Síto má šířku oka w = 45 µm a průměr vlákna d = 18 µm. Urči počet ok, světlost a orientační nejmenší šířku čáry.",
  given: ["šířka oka w = 45 µm", "průměr vlákna d = 18 µm"],
  steps: [
    { q: "Počet ok na palec n (mesh)", sym: "n", unit: "mesh", ans: 403, tolAbs: 1.5,
      hint: "Palec má 25,4 mm = 25 400 µm, jedna perioda síta je w + d.",
      tex: R`n=\frac{25\,400}{w+d}=\frac{25\,400}{63}=403\ \mathrm{mesh}\ \ (159\ \text{ok/cm})`, why: "" },
    { q: "Světlost síta A_0", sym: "A_0|A0", unit: "%", ans: 51.0, tolAbs: 0.3,
      hint: "Otevřená plocha jednoho oka vůči celé periodě, ve dvou směrech.",
      tex: R`A_0=\left(\frac{w}{w+d}\right)^2=\left(\frac{45}{63}\right)^2=0{,}510=51\ \%`, why: "Čím větší světlost, tím víc pasty projde a tím tlustší je vrstva." },
    { q: "Nejmenší šířka čáry b_min", sym: "b_min|bmin|b", unit: "µm", ans: 81,
      hint: "Čára musí pokrýt aspoň jedno celé oko a vlákna kolem něj.",
      tex: R`b_{min}\approx w+2d=45+36=81\ \mathrm{\mu m}`, why: "Tloušťka tkaniny je zhruba 2–3 d, tedy 36–54 µm." }
  ],
  tk: [[R`n=\frac{25{,}4}{w+d}\ [\mathrm{mesh}]`, "T"], [R`A_0=\left(\frac{w}{w+d}\right)^2`, "T"], [R`b_{min}\approx w+2d`, "+"]]
},
{
  id: "v3", num: "3.3", kind: "Šablona", src: "téma 1.9",
  title: "Šablona pro pájecí pastu: area ratio a aspect ratio",
  task: "Obdélníkový otvor šablony 0,8 × 0,3 mm, tloušťka šablony 0,12 mm. Uvolní se pasta dobře?",
  given: ["délka otvoru L = 0,8 mm", "šířka otvoru W = 0,3 mm", "tloušťka šablony t = 0,12 mm"],
  steps: [
    { q: "Area ratio AR", sym: "AR", unit: "–", ans: 0.909,
      hint: "Plocha otvoru děleno plochou jeho stěn: L·W / (2(L+W)·t).",
      tex: R`AR=\frac{LW}{2(L+W)t}=\frac{0{,}8\cdot0{,}3}{2\cdot1{,}1\cdot0{,}12}=0{,}909`,
      why: "AR ≥ 0,66: pasta drží víc na plošce než na stěnách otvoru a uvolní se. Pod 0,66 zůstane v otvoru, pomůže tenčí šablona nebo větší otvor. Pro kruh AR = D/(4t)." },
    { q: "Aspect ratio W/t", sym: "W/t|AS", unit: "–", ans: 2.5,
      hint: "Nejmenší rozměr otvoru děleno tloušťkou šablony.",
      tex: R`\frac{W}{t}=\frac{0{,}3}{0{,}12}=2{,}5`, why: "Má být aspoň 1,5, splněno." }
  ],
  tk: [[R`AR=\frac{LW}{2(L+W)t}>0{,}66,\ \ \frac{W}{t}>1{,}5`, "T"]]
},
{
  id: "v4", num: "3.4", kind: "TCR", src: "téma 1.3",
  title: "TCR z naměřených hodnot",
  task: "Rezistor má při 25 °C odpor 1000 Ω, při 125 °C 1015 Ω. Urči TCR a odpor při −55 °C.",
  given: ["odpor R_1 = 1000 Ω při teplotě T_1 = 25 °C", "odpor R_2 = 1015 Ω při teplotě T_2 = 125 °C"],
  steps: [
    { q: "Teplotní koeficient odporu TCR (HTCR)", sym: "TCR|HTCR", unit: "ppm/°C", ans: 150,
      hint: "Relativní změna odporu na stupeň, krát 10⁶.",
      tex: R`TCR=\frac{R_2-R_1}{R_1(T_2-T_1)}\cdot10^6=\frac{15}{1000\cdot100}\cdot10^6=150\ \mathrm{ppm/^\circ C}`,
      why: "Typická hodnota TLV rezistorů je ±100–150 ppm/°C. Mezi 25 a 125 °C jde o HTCR, mezi 25 a −55 °C o CTCR." },
    { q: "Odpor R při −55 °C (se stejným TCR)", sym: "R|R_-55|R3", unit: "Ω", ans: 988, tolAbs: 0.5,
      hint: "R(T) = R_0·[1 + TCR·(T − T_0)].",
      tex: R`R=1000\cdot\left[1+150\cdot10^{-6}\cdot(-55-25)\right]=988\ \Omega`,
      why: "Ve skutečnosti se CTCR od HTCR liší, závislost není přesně lineární." }
  ],
  tk: [[R`TCR=\frac{R_T-R_0}{R_0\,\Delta T}\cdot10^6`, "T"], [R`VCR=\frac{R_2-R_1}{R_1\,\Delta U}\cdot10^6`, "T"]]
},
{
  id: "v5", num: "3.5", kind: "Tepelný obvod", src: "téma 1.10",
  title: "Teplota přechodu tranzistoru na chladiči",
  task: "Tranzistor ztrácí P = 10 W při okolí 40 °C. tepelné odpory přechod–pouzdro R_{θJC} = 1,5 K/W, pouzdro–chladič R_{θCS} = 0,5 K/W, chladič–okolí R_{θSA} = 4 K/W, T_{j,max} = 150 °C. Urči teploty v obvodu a nejvyšší povolený výkon.",
  given: ["ztrátový výkon P = 10 W", "teplota okolí T_a = 40 °C", "tepelný odpor přechod–pouzdro R_{θJC} = 1,5 K/W", "tepelný odpor pouzdro–chladič R_{θCS} = 0,5 K/W", "tepelný odpor chladič–okolí R_{θSA} = 4 K/W", "max. teplota přechodu T_{j,max} = 150 °C"],
  steps: [
    { q: "Celkový tepelný odpor R_{θJA}", sym: "R_JA|RJA|R", unit: "K/W", ans: 6,
      hint: "Odpory jsou v sérii, sečti je.",
      tex: R`R_{\theta JA}=R_{\theta JC}+R_{\theta CS}+R_{\theta SA}=1{,}5+0{,}5+4=6\ \mathrm{K/W}`, why: "Analogie: teplota ↔ napětí, tepelný tok (výkon) ↔ proud, R_{θ} ↔ odpor." },
    { q: "Teplota přechodu T_j", sym: "T_j|Tj", unit: "°C", ans: 100,
      hint: "T_j = T_a + P·R_{θJA}.",
      tex: R`T_j=T_a+P\,R_{\theta JA}=40+10\cdot6=100\ ^\circ\mathrm C`, why: "Rezerva do 150 °C je 50 °C." },
    { q: "Teplota pouzdra T_c", sym: "T_c|Tc", unit: "°C", ans: 85,
      hint: "Od přechodu odečti úbytek na R_{θJC}.",
      tex: R`T_c=T_j-P\,R_{\theta JC}=100-15=85\ ^\circ\mathrm C`, why: "Na chladiči je T_s = T_c − P·R_{θCS} = 80 °C." },
    { q: "Nejvyšší výkon P_{max} s tímto chladičem", sym: "P_max|Pmax", unit: "W", ans: 18.33,
      hint: "Kdy dosáhne T_j právě T_{j,max}?",
      tex: R`P_{max}=\frac{T_{j,max}-T_a}{R_{\theta JA}}=\frac{150-40}{6}=18{,}3\ \mathrm W`, why: "" }
  ],
  tk: [[R`T_j=T_a+P\sum R_\theta`, "T"], [R`R_\theta=\frac{d}{\lambda S}`, "T"]]
},
{
  id: "v6", num: "3.6", kind: "Tepelný obvod", src: "téma 1.10",
  title: "Jaký chladič je potřeba",
  task: "Součástka ztrácí P = 20 W při okolí 40 °C, T_{j,max} = 150 °C, chceme rezervu 25 °C. Tepelné odpory přechod–pouzdro R_{θJC} = 1 K/W, pouzdro–chladič R_{θCS} = 0,3 K/W. Jaký tepelný odpor smí mít chladič?",
  given: ["ztrátový výkon P = 20 W", "teplota okolí T_a = 40 °C", "max. teplota přechodu T_{j,max} = 150 °C", "rezerva 25 °C", "tepelný odpor přechod–pouzdro R_{θJC} = 1 K/W", "tepelný odpor pouzdro–chladič R_{θCS} = 0,3 K/W"],
  steps: [
    { q: "Povolený celkový tepelný odpor R_{θJA}", sym: "R_JA|RJA", unit: "K/W", ans: 4.25,
      hint: "(T_{j,max} − rezerva − T_a) / P.",
      tex: R`R_{\theta JA}=\frac{150-25-40}{20}=4{,}25\ \mathrm{K/W}`, why: "" },
    { q: "Nejvyšší tepelný odpor chladiče R_{θSA}", sym: "R_SA|RSA", unit: "K/W", ans: 2.95,
      hint: "Od celkového odečti to, co je dané pouzdrem a podložkou.",
      tex: R`R_{\theta SA}\le4{,}25-1-0{,}3=2{,}95\ \mathrm{K/W}`, why: "Kdyby vyšlo záporné, žádný chladič nestačí: sniž výkon nebo T_a, nebo vezmi lepší pouzdro či TIM." }
  ]
},
{
  id: "v7", num: "3.7", kind: "Jakost", src: "téma 2.5",
  title: "Vadovost v ppm",
  task: "Na 200 deskách po 272 pájených spojích se našlo 136 vadných spojů. Urči vadovost v ppm.",
  given: ["vad: 136", "kusů: 200", "spojů na kus: 272"],
  steps: [
    { q: "Vadovost", sym: "ppm", unit: "ppm", ans: 2500,
      hint: "Skutečné vady děleno všemi možnými vadami, krát 10⁶.",
      tex: R`\mathrm{ppm}=\frac{136}{200\cdot272}\cdot10^6=2500\ \mathrm{ppm}=0{,}25\ \%`, why: "Pro srovnání: ±3σ je 99,73 % (2700 ppm mimo), šest sigma 3,4 ppm." }
  ],
  tk: [[R`\mathrm{ppm}=\frac{\text{vady}}{\text{kusy}\cdot\text{možné vady}}\cdot10^6`, "T"]]
},
{
  id: "v8", num: "3.8", kind: "Pouzdření", src: "téma 1.9",
  title: "Indukované napětí na bondovacím drátku",
  task: "Proud v obvodu s indukčností L = 5 nH (asi 5 mm drátku) se změní o 0,5 A za 1 ns. Jaké napětí se indukuje?",
  given: ["indukčnost L = 5 nH", "změna proudu ΔI = 0,5 A", "doba změny Δt = 1 ns"],
  steps: [
    { q: "Indukované napětí U", sym: "U", unit: "V", ans: 2.5,
      hint: "U = L · ΔI/Δt.",
      tex: R`U=L\frac{\Delta I}{\Delta t}=5\cdot10^{-9}\cdot\frac{0{,}5}{10^{-9}}=2{,}5\ \mathrm V`,
      why: "Bondovací drátek má zhruba 1 nH/mm. Rozhoduje celá proudová smyčka (pouzdro, plošky, prokovy, zpětná cesta), proto mají rychlá pouzdra krátké vývody (QFN, BGA, flip chip)." }
  ]
},
{
  id: "v9", num: "3.9", kind: "ESD", src: "téma 2.4",
  title: "ESD výboj podle modelu HBM",
  task: "Člověk nabitý na 2000 V se dotkne vývodu. Model HBM: 100 pF přes 1500 Ω. Urči špičkový proud a energii výboje.",
  given: ["napětí U = 2000 V", "kapacita C = 100 pF", "odpor R = 1500 Ω"],
  steps: [
    { q: "Špičkový proud I_{peak}", sym: "I|I_peak|Ipeak", unit: "A", ans: 1.333,
      hint: "Na začátku výboje je na kondenzátoru celé napětí a proud omezí jen odpor.",
      tex: R`I_{peak}\approx\frac{U}{R}=\frac{2000}{1500}=1{,}33\ \mathrm A`, why: "Časová konstanta RC = 150 ns." },
    { q: "Energie výboje E", sym: "E|W", unit: "µJ", ans: 200,
      hint: "Energie nabitého kondenzátoru.",
      tex: R`E=\tfrac12CU^2=\tfrac12\cdot100\cdot10^{-12}\cdot2000^2=200\ \mathrm{\mu J}`,
      why: "Součástka odolná právě do 2000 V má třídu HBM 2 (2–4 kV). Model MM má 200 pF a skoro nulový odpor, výboj kmitá a je mnohem tvrdší." }
  ],
  tk: [[R`I_{HBM}=\frac{U}{1500\ \Omega},\ E=\tfrac12CU^2`, "T"]]
},
{
  id: "v10", num: "3.10", kind: "Tepelná roztažnost", src: "téma 1.10",
  title: "Nesoulad roztažnosti čipu a desky",
  task: "Křemíkový čip délky 20 mm (teplotní roztažnost α = 2,6 ppm/K) je připájený na FR-4 (α = 16 ppm/K). Teplota vzroste o 100 K. Jakou deformaci musí přenést spoj?",
  given: ["délka čipu L_0 = 20 mm", "roztažnost Si α_Si = 2,6 ppm/K", "roztažnost FR-4 α_FR4 = 16 ppm/K", "změna teploty ΔT = 100 K"],
  steps: [
    { q: "Prodloužení čipu ΔL_1", sym: "ΔL_1|dL1|L1", unit: "µm", ans: 5.2,
      hint: "ΔL = α·L_0·ΔT.",
      tex: R`\Delta L_1=2{,}6\cdot10^{-6}\cdot20\cdot100=5{,}2\cdot10^{-3}\ \mathrm{mm}=5{,}2\ \mathrm{\mu m}`, why: "" },
    { q: "Prodloužení desky ΔL_2", sym: "ΔL_2|dL2|L2", unit: "µm", ans: 32,
      hint: "Stejný vzorec s α desky.",
      tex: R`\Delta L_2=16\cdot10^{-6}\cdot20\cdot100=32\ \mathrm{\mu m}`, why: "" },
    { q: "Nesoulad ΔL, který přenese spoj", sym: "Δ|d|ΔL", unit: "µm", ans: 26.8,
      hint: "Rozdíl obou prodloužení.",
      tex: R`\Delta=\Delta\alpha\,L_0\,\Delta T=13{,}4\cdot10^{-6}\cdot20\cdot100=26{,}8\ \mu\mathrm m`,
      why: "Tuto deformaci musí při každém teplotním cyklu snést pájka, underfill nebo lepidlo. Proto flip chip potřebuje underfill a proto se pro výkonové čipy volí AlN (α ≈ 4,5 ppm/K, blízko křemíku)." }
  ],
  tk: [[R`\Delta L=\alpha L_0\Delta T`, "T"]]
}

]);
})();
