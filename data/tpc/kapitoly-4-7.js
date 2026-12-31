/* Kapitoly 4–7: analogové a smíšené obvody, vývoj testů a ATE, výrobní testování, laboratorní úlohy na LDO.
   Podklady: „MPC-TPC: vysvětlené přednášky k testu“ (29. 12. 2026), page = strana PDF. Výsledky přepočítané. */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- 4 · Analogové a smíšené obvody ---------- */
{
  id: "tpc4-1", num: "4.1", kind: "Výpočet", page: 52,
  img: "img/kelvin.jpg", w: 1300, h: 488,
  title: "Kelvinovo (čtyřvodičové) připojení",
  task: "Jak velkou chybu napětí udělá dvouvodičové měření a) při 100 mA a odporu přívodů 0,8 Ω, b) při 50 mA a 0,4 Ω? Jak se jí zbavíš?",
  given: ["a) I = 100 mA, R = 0,8 Ω", "b) I = 50 mA, R = 0,4 Ω"],
  steps: [
    { q: "Chyba napětí ΔV_a", sym: "ΔV_a|dVa", unit: "mV", ans: 80, hint: "Úbytek na přívodech je I·R.", tex: R`\Delta V_a=I\,R_{leads}=0{,}1\cdot0{,}8=80\ \mathrm{mV}`, why: "" },
    { q: "Chyba napětí ΔV_b", sym: "ΔV_b|dVb", unit: "mV", ans: 20, hint: "Stejně.", tex: R`\Delta V_b=0{,}05\cdot0{,}4=20\ \mathrm{mV}`, why: "" },
    { q: "Proč na vodičích sense chyba nevznikne?", opts: ["Neteče jimi téměř žádný proud", "Mají nulový odpor", "Jsou stíněné", "Jejich odpor se odečte v programu"], ans: 0,
      a: R`<p>Pár force vede proud, pár sense měří napětí přímo u DUT. Kompenzace funguje jen v povoleném rozsahu a špatný kontakt nespasí.</p>` }
  ]
},
{
  id: "tpc4-2", num: "4.2", kind: "Výpočet", page: 54,
  title: "Zisk a offset ze dvou bodů",
  task: "Zesilovač dává pro −100 mV na vstupu −995 mV a pro +100 mV výstup +1005 mV. Urči zisk a offset.",
  given: ["x_1 = −100 mV, y_1 = −995 mV", "x_2 = +100 mV, y_2 = +1005 mV"],
  steps: [
    { q: "Zisk G", sym: "G", unit: "", ans: 10, hint: "Směrnice přímky: Δy / Δx.", tex: R`G=\frac{1005-(-995)}{100-(-100)}=\frac{2000}{200}=10`, why: "" },
    { q: "Offset na výstupu V_off", sym: "V_off|Voff", unit: "mV", ans: 5, tolAbs: 0.1, hint: "V_off = y_1 − G·x_1.", tex: R`V_{off}=-995-10\cdot(-100)=+5\ \mathrm{mV}`, why: "" },
    { q: "Offset přepočtený na vstup V_offin", sym: "V_offin|Voffin", unit: "mV", ans: 0.5, hint: "Vyděl ziskem.", tex: R`V_{off,in}=\frac{V_{off}}{G}=\frac{5}{10}=0{,}5\ \mathrm{mV}`, why: "Dva body neodhalí nelinearitu, protože dvěma body projde přímka vždycky." }
  ],
  tk: [[R`G=\frac{\Delta y}{\Delta x}`, "T"], [R`V_{off}=y_1-G\,x_1`, "T", "na výstupu"]]
},
{
  id: "tpc4-3", num: "4.3", kind: "Výpočet", page: 103,
  title: "Zisk a offset podruhé",
  task: "Zesilovač: −50 mV → −248 mV, +50 mV → +252 mV. Jaký má zisk a offset?",
  given: ["−50 mV → −248 mV", "+50 mV → +252 mV"],
  steps: [
    { q: "Zisk G", sym: "G", unit: "", ans: 5, hint: "Δy / Δx.", tex: R`G=\frac{252+248}{50+50}=5`, why: "" },
    { q: "Offset na výstupu V_off", sym: "V_off|Voff", unit: "mV", ans: 2, tolAbs: 0.05, hint: "y_1 − G·x_1.", tex: R`V_{off}=-248-5\cdot(-50)=+2\ \mathrm{mV}`, why: "" },
    { q: "Offset přepočtený na vstup V_offin", sym: "V_offin|Voffin", unit: "mV", ans: 0.4, hint: "Vyděl ziskem.", tex: R`V_{off,in}=\frac{2}{5}=0{,}4\ \mathrm{mV}`, why: "" }
  ]
},
{
  id: "tpc4-4", num: "4.4", kind: "Výpočet", page: 55,
  title: "Frekvenční odezva dolní propusti",
  task: "Dolní propust 1. řádu má mezní kmitočet f_c. Jaký je její zisk v dB při f / f_c = 0,3, 1, 3 a 10?",
  given: ["A = 1 / √(1 + (f / f_c)²)"],
  steps: [
    { q: "Zisk A_1 při f / f_c = 0,3", sym: "A_1|A1", unit: "dB", ans: -0.374, tolAbs: 0.03, hint: "20 log z přenosu, výsledek je záporný.", tex: R`A_1=-10\log(1+0{,}3^2)=-0{,}37\ \mathrm{dB}`, why: "" },
    { q: "Zisk A_2 při f = f_c", sym: "A_2|A2", unit: "dB", ans: -3.01, tolAbs: 0.05, hint: "Přenos je 1 / √2.", tex: R`A_2=20\log\frac{1}{\sqrt2}=-3{,}01\ \mathrm{dB}`, why: "" },
    { q: "Zisk A_3 při f / f_c = 3", sym: "A_3|A3", unit: "dB", ans: -10, tolAbs: 0.1, hint: "1 + 9 = 10.", tex: R`A_3=-10\log(1+3^2)=-10{,}0\ \mathrm{dB}`, why: "" },
    { q: "Zisk A_4 při f / f_c = 10", sym: "A_4|A4", unit: "dB", ans: -20.04, tolAbs: 0.1, hint: "1 + 100 = 101.", tex: R`A_4=-10\log(1+10^2)=-20{,}0\ \mathrm{dB}`, why: "Nad f_c klesá o 20 dB na dekádu. Do výsledku patří i zátěž a měřicí cesta, jinak změříš pásmo svého kabelu." }
  ],
  tk: [[R`|A|=\frac{1}{\sqrt{1+(f/f_c)^2}}`, "T", "na f_c je −3 dB"]]
},
{
  id: "tpc4-5", num: "4.5", kind: "Výpočet", page: 55,
  title: "PSRR stabilizátoru",
  task: "Spočítej PSRR: a) zvlnění 100 mV na vstupu a 1 mV na výstupu, b) 200 mV na vstupu a 0,5 mV na výstupu.",
  given: ["a) 100 mV → 1 mV", "b) 200 mV → 0,5 mV"],
  steps: [
    { q: "PSRR_a", sym: "PSRR_a|PSRRa", unit: "dB", ans: 40, tolAbs: 0.1, hint: "Poměr napětí, proto 20 log.", tex: R`PSRR_a=20\log\frac{100}{1}=40\ \mathrm{dB}`, why: "" },
    { q: "PSRR_b", sym: "PSRR_b|PSRRb", unit: "dB", ans: 52.04, tolAbs: 0.1, hint: "Poměr je 400.", tex: R`PSRR_b=20\log\frac{200}{0{,}5}=20\log400=52{,}0\ \mathrm{dB}`, why: "Obě amplitudy musí být ve stejné konvenci a na stejné frekvenci. Platí jen pro dané V_IN, I_OUT a výstupní kapacitu." }
  ],
  tk: [[R`PSRR=20\log\frac{V_{in}}{V_{out}}`, "T"]]
},
{
  id: "tpc4-6", num: "4.6", kind: "Výpočet", page: 51,
  img: "img/tia.jpg", w: 1200, h: 481,
  title: "BIST transimpedančního zesilovače",
  task: "Spínač S_TEST přivede do sčítacího uzlu známý proud. O kolik se má změnit výstup při změně proudu o 1 µA a jaký má zesilovač mezní kmitočet?",
  given: ["R_F = 1 MΩ", "C_F = 10 pF", "ΔI = 1 µA"],
  steps: [
    { q: "Velikost změny výstupu ΔV", sym: "ΔV|dV", unit: "V", ans: 1, hint: "Proud teče přes R_F.", tex: R`|\Delta V|=\Delta I\,R_F=10^{-6}\cdot10^6=1\ \mathrm V`, why: "" },
    { q: "Mezní kmitočet f_c", sym: "f_c|fc", unit: "kHz", ans: 15.915, hint: "f_c = 1 / (2π·R_F·C_F).", tex: R`f_c=\frac{1}{2\pi R_FC_F}=\frac{1}{2\pi\cdot10^6\cdot10\cdot10^{-12}}=15{,}9\ \mathrm{kHz}`, why: "" },
    { q: "Co analogový BIST bez přesné reference neprokáže?", kw: ["absolut|presnost"], hint: "Víš, že reaguje. Víš i jak přesně?", a: R`<p><b>Absolutní přesnost</b>. Ukáže reakci na interní podnět, ale jen tak přesně, jak přesný je I_TEST.</p>` }
  ]
},
{
  id: "tpc4-7", num: "4.7", kind: "Schéma", page: 53,
  img: "img/urovne.jpg", w: 1299, h: 617,
  title: "Logické úrovně a šumová imunita",
  task: "Vysvětli, co popisují VOL, VOH, VIL a VIH a jak se testují.",
  steps: [
    { q: "Rozdíl kterých dvou úrovní je šumová rezerva pro jedničku?", opts: ["VOH_min − VIH_min", "VIH_min − VIL_max", "VOH_min − VOL_max", "VIL_max − VOL_max"], ans: 0,
      a: R`<p>Výstup zaručí víc, než vstup potřebuje. Pro nulu je to VIL_max − VOL_max.</p>` },
    { q: "Proč se VOL a VOH měří pod zátěží?", kw: ["proud|budic|naprazdn|zhrout"], hint: "Co udělá slabý budič bez zátěže?", a: R`<p>Měření naprázdno neověří, že <b>budič</b> umí <b>proud</b> dodat nebo odvést. Slabý budič dá bez zátěže krásné napětí a pod proudem se zhroutí.</p>` },
    { q: "Je skutečný přepínací bod vstupu totéž co VIL_max nebo VIH_min?", opts: ["Ne, leží někde mezi nimi", "Ano, je to VIH_min", "Ano, je to VIL_max"], ans: 0, a: R`<p>VIL_max a VIH_min jsou garantované meze. Mezi nimi není nic zaručeno.</p>` }
  ]
},
{
  id: "tpc4-8", num: "4.8", kind: "Výpočet", page: 56,
  img: "img/loopback.jpg", w: 1297, h: 473,
  title: "Loopback DAC–ADC",
  task: "Kódy poslané do DAC a přečtené z ADC jsou 512 → 515, 2048 → 2052 a 3584 → 3595. Limit je odchylka nejvýše 8 LSB. Projde smyčka?",
  given: ["512 → 515", "2048 → 2052", "3584 → 3595", "limit 8 LSB"],
  steps: [
    { q: "Odchylka d_1 (kód 512)", sym: "d_1|d1", unit: "LSB", ans: 3, tolAbs: 0, hint: "ADC − DAC.", tex: R`d_1=515-512=3\ \mathrm{LSB}`, why: "" },
    { q: "Odchylka d_2 (kód 2048)", sym: "d_2|d2", unit: "LSB", ans: 4, tolAbs: 0, hint: "ADC − DAC.", tex: R`d_2=2052-2048=4\ \mathrm{LSB}`, why: "" },
    { q: "Odchylka d_3 (kód 3584)", sym: "d_3|d3", unit: "LSB", ans: 11, tolAbs: 0, hint: "ADC − DAC.", tex: R`d_3=3595-3584=11\ \mathrm{LSB}`, why: "11 > 8, bod je FAIL." },
    { q: "Který člen smyčky je vadný?", opts: ["Z loopbacku se to nedá poznat", "DAC", "ADC", "Reference"], ans: 0,
      a: R`<p>Znáš jen celkovou chybu smyčky. DAC s chybou +5 a ADC s chybou −5 dají dohromady nulu a test projde.</p>` }
  ]
},
{
  id: "tpc4-9", num: "4.9", kind: "Výpočet", page: 57,
  img: "img/fft.jpg", w: 1167, h: 464,
  title: "Koherentní vzorkování",
  task: "Vzorkuješ na f_s = 1 MHz, záznam má N = 4096 vzorků a má v něm být k = 37 celých period. Jaká je frekvence sinusovky a krok FFT?",
  given: ["f_s = 1 MHz", "N = 4096", "k = 37"],
  steps: [
    { q: "Frekvence vstupu f_IN", sym: "f_IN|fin", unit: "kHz", ans: 9.0332, tolAbs: 0.005, hint: "f_IN / f_s = k / N.", tex: R`f_{IN}=\frac{k}{N}f_s=\frac{37}{4096}\cdot10^6=9{,}033\ \mathrm{kHz}`, why: "" },
    { q: "Rozlišení FFT Δf", sym: "Δf|df", unit: "Hz", ans: 244.14, tolAbs: 0.5, hint: "f_s / N.", tex: R`\Delta f=\frac{f_s}{N}=\frac{10^6}{4096}=244{,}1\ \mathrm{Hz}`, why: "" },
    { q: "Proč je k = 37, a ne třeba 32?", opts: ["k a N mají být nesoudělná, jinak se opakují stejné vzorky", "Aby se signál vešel do rozsahu ADC", "Kvůli harmonickým", "Protože 37 je blízko odmocniny z N"], ans: 0,
      a: R`<p>gcd(k, N) = 1: každý vzorek padne na jiné místo sinusovky. Když je N mocnina dvou, stačí liché k.</p>` },
    { q: "Co koherence neodstraní? Vyber vše.", opts: ["Leakage", "Harmonické zdroje", "Jitter", "Šum"], ans: [1, 2, 3], a: R`<p>Koherence omezuje jen leakage.</p>` }
  ]
},
{
  id: "tpc4-10", num: "4.10", kind: "Výpočet", page: 103,
  title: "Volba koherentní frekvence",
  task: "f_s = 2 MHz, N = 1024 a chceš vstup kolem 100 kHz. Jakou přesnou frekvenci zvolíš?",
  given: ["f_s = 2 MHz", "N = 1024", "f_IN ≈ 100 kHz"],
  steps: [
    { q: "Počet period k_0 při přesně 100 kHz", sym: "k_0|k0", unit: "", ans: 51.2, tolAbs: 0.05, hint: "k = f_IN·N / f_s.", tex: R`k_0=\frac{100\,000\cdot1024}{2\,000\,000}=51{,}2`, why: "" },
    { q: "Zvolené celé k", sym: "k", unit: "", ans: 51, tolAbs: 0, hint: "Nejbližší celé číslo, u N = 2ⁿ liché.", tex: R`k=51,\quad\gcd(51,1024)=1`, why: "" },
    { q: "Přesná frekvence f_IN", sym: "f_IN|fin", unit: "Hz", ans: 99609.375, tolAbs: 5, hint: "f_IN = k·f_s / N.", tex: R`f_{IN}=\frac{51\cdot2\cdot10^6}{1024}=99\,609{,}375\ \mathrm{Hz}`, why: "" },
    { q: "Rozlišení Δf", sym: "Δf|df", unit: "Hz", ans: 1953.125, tolAbs: 2, hint: "f_s / N.", tex: R`\Delta f=\frac{2\cdot10^6}{1024}=1\,953{,}125\ \mathrm{Hz}`, why: "Delší záznam dá jemnější krok." }
  ],
  tk: [[R`\frac{f_{IN}}{f_s}=\frac{k}{N},\ \gcd(k,N)=1`, "T"], [R`\Delta f=\frac{f_s}{N}`, "T"]]
},
{
  id: "tpc4-11", num: "4.11", kind: "Výpočet", page: 59,
  img: "img/spektrum.jpg", w: 1298, h: 635,
  title: "SNR, THD, SNDR a ENOB",
  task: "Ze spektra vyšly lineární výkony: signál P_s = 1, šum P_n = 10⁻⁶ a harmonické P_h = 4·10⁻⁶. Spočítej SNR, THD, SNDR a ENOB.",
  given: ["P_s = 1", "P_n = 1·10⁻⁶", "P_h = 4·10⁻⁶"],
  steps: [
    { q: "SNR", sym: "SNR", unit: "dB", ans: 60, tolAbs: 0.05, hint: "Poměr výkonů, proto 10 log.", tex: R`SNR=10\log\frac{P_s}{P_n}=60{,}00\ \mathrm{dB}`, why: "" },
    { q: "THD", sym: "THD", unit: "dB", ans: -53.98, tolAbs: 0.05, hint: "Harmonické ku signálu, vyjde záporně.", tex: R`THD=10\log\frac{P_h}{P_s}=-53{,}98\ \mathrm{dB}`, why: "" },
    { q: "SNDR", sym: "SNDR|SINAD", unit: "dB", ans: 53.01, tolAbs: 0.05, hint: "Nejdřív sečti výkony šumu a harmonických.", tex: R`SNDR=10\log\frac{1}{5\cdot10^{-6}}=53{,}01\ \mathrm{dB}`, why: "Decibely se nikdy nesčítají." },
    { q: "ENOB", sym: "ENOB", unit: "bitu", ans: 8.51, tolAbs: 0.03, hint: "(SNDR − 1,76) / 6,02.", tex: R`ENOB=\frac{53{,}01-1{,}76}{6{,}02}=8{,}51\ \text{bitu}`, why: "Platí pro sinus přes celý rozsah." }
  ]
},
{
  id: "tpc4-12", num: "4.12", kind: "Výpočet", page: 103,
  title: "SNR, THD, SNDR a ENOB podruhé",
  task: "P_s = 1, P_n = 10⁻⁷, P_h = 3·10⁻⁷. Spočítej SNR, THD, SNDR a ENOB.",
  given: ["P_s = 1", "P_n = 1·10⁻⁷", "P_h = 3·10⁻⁷"],
  steps: [
    { q: "SNR", sym: "SNR", unit: "dB", ans: 70, tolAbs: 0.05, hint: "10 log(P_s / P_n).", tex: R`SNR=10\log10^7=70{,}0\ \mathrm{dB}`, why: "" },
    { q: "THD", sym: "THD", unit: "dB", ans: -65.23, tolAbs: 0.05, hint: "10 log(P_h / P_s).", tex: R`THD=10\log(3\cdot10^{-7})=-65{,}2\ \mathrm{dB}`, why: "" },
    { q: "SNDR", sym: "SNDR|SINAD", unit: "dB", ans: 63.98, tolAbs: 0.05, hint: "P_n + P_h = 4·10⁻⁷.", tex: R`SNDR=10\log\frac{1}{4\cdot10^{-7}}=63{,}98\ \mathrm{dB}`, why: "" },
    { q: "ENOB", sym: "ENOB", unit: "bitu", ans: 10.34, tolAbs: 0.03, hint: "(SNDR − 1,76) / 6,02.", tex: R`ENOB=\frac{63{,}98-1{,}76}{6{,}02}=10{,}34\ \text{bitu}`, why: "" }
  ],
  tk: [[R`SNDR=10\log\frac{P_s}{P_n+P_h}`, "T"], [R`ENOB=\frac{SNDR-1{,}76}{6{,}02}`, "T"]]
},
{
  id: "tpc4-13", num: "4.13", kind: "Výpočet", page: 59,
  title: "Rozlišení ADC a oversampling",
  task: "a) Kolik voltů je 1 LSB 12bitového převodníku s rozsahem 2 V? b) Kolik bitů teoreticky přidá oversampling OSR = 64?",
  given: ["n = 12 bitů, rozsah 2 V", "OSR = 64"],
  steps: [
    { q: "Velikost LSB", sym: "LSB", unit: "µV", ans: 488.28, tolAbs: 1, hint: "Rozsah / 2ⁿ.", tex: R`LSB=\frac{2}{2^{12}}=\frac{2}{4096}=488{,}28\ \mathrm{\mu V}`, why: "" },
    { q: "Zlepšení SNR díky oversamplingu ΔSNR", sym: "ΔSNR|dSNR", unit: "dB", ans: 18.06, tolAbs: 0.05, hint: "10 log(OSR).", tex: R`\Delta SNR=10\log64=18{,}06\ \mathrm{dB}`, why: "" },
    { q: "Počet přidaných bitů Δn", sym: "Δn|dn", unit: "bitů", ans: 3, tolAbs: 0.02, hint: "6,02 dB na bit.", tex: R`\Delta n=\frac{18{,}06}{6{,}02}=3`, why: "Jen pro bílý nekorelovaný šum a ve zmenšeném pásmu." },
    { q: "Offset 50 µV je pod jedním LSB. Pomůže průměrování milionu vzorků bez šumu a ditheru?", opts: ["Ne, každý vzorek padne do stejného kódu", "Ano, chyba klesne 1000×", "Ano, ale jen o polovinu"], ans: 0,
      a: R`<p>Průměr milionu stejných čísel nic nového neřekne.</p>` }
  ],
  tk: [[R`LSB=\frac{\text{rozsah}}{2^n}`, "T"], [R`\Delta SNR=10\log(OSR)`, "T", "jen ve zmenšeném pásmu"]]
},
{
  id: "tpc4-14", num: "4.14", kind: "Výpočet", page: 56,
  title: "Proudový test analogu: proč defekt zanikne",
  task: "Analogový blok má bias proud 2 mA s rozptylem ±10 %. Defekt přidá 20 µA. Najdeš ho pevným limitem?",
  given: ["I_bias = 2 mA ± 10 %", "I_defekt = 20 µA"],
  steps: [
    { q: "Rozptyl ± ΔI bias proudu", sym: "ΔI|dI", unit: "µA", ans: 200, hint: "10 % z 2 mA.", tex: R`\Delta I=0{,}1\cdot2\ \mathrm{mA}=200\ \mathrm{\mu A}`, why: "" },
    { q: "Kolikrát je defekt menší než rozptyl, r", sym: "r", unit: "", ans: 10, hint: "ΔI / I_defekt.", tex: R`r=\frac{200}{20}=10`, why: "Defekt v rozptylu zanikne." },
    { q: "Co pomůže?", a: R`<p>Zmenšit měřenou doménu, změnit stav, použít relativní profil mezi konfiguracemi, nebo měřit jinou veličinu. Proud domény může měřit senzor na čipu (<b>BICS</b>), sám ale přidá úbytek napětí, šum a plochu.</p>` }
  ]
},

/* ---------- 5 · Vývoj testů a ATE ---------- */
{
  id: "tpc5-1", num: "5.1", kind: "Schéma", page: 60,
  img: "img/vyvoj-testu.jpg", w: 1298, h: 452,
  title: "Tok vývoje testu",
  task: "Projdi osm kroků vývoje testu a pořadí testů ve výrobním programu.",
  steps: [
    { q: "Kam se vracejí poznatky z analýzy dat, hledání příčiny a analýzy pokrytí?", kw: ["vzor|program"], hint: "Zpětná šipka ve schématu.", a: R`<p>Do <b>vzorů a programu</b>. Zpětnou šipku ve schématu nevynechej.</p>` },
    { q: "Co musí být ve výrobním programu hned po inicializaci přístrojů a relé?", opts: ["Kontrola kontaktů (kontinuita)", "Zapnutí napájení", "Scan a BIST", "Analogové testy"], ans: 0,
      a: R`<p>Bez kontaktu nic dalšího neplatí a zkratovaný kus se nesmí zapnout. Pak napájení a gross IDD, DC, digitální a analogové testy, vyhodnocení a bezpečné vypnutí.</p>` },
    { q: "Které testy patří dopředu?", opts: ["Rychlé testy, které chytí hodně vad", "Nejpřesnější analogové testy", "Testy, které nejdéle trvají", "Na pořadí nezáleží"], ans: 0,
      a: R`<p>Pořadí je ekonomické rozhodnutí. Se stop on fail vadný kus nestojí čas dalších testů. Při charakterizaci se naopak měří vše.</p>` },
    { q: "Jak ověříš, že je testovací program správně?", a: R`<ul><li>pustíš ho na známé dobré i známé vadné kusy,</li><li>porovnáš výsledky s laboratoří (korelace),</li><li>změříš stejný kus mnohokrát a podíváš se na rozptyl,</li><li>projdeš cestu do každého binu,</li><li>uvolníš ho pod správou verzí s mezemi, revizí desky a stavem kalibrace.</li></ul>` }
  ]
},
{
  id: "tpc5-2", num: "5.2", kind: "Schéma", page: 62,
  img: "img/tester.jpg", w: 1299, h: 590,
  title: "Sestava testeru",
  task: "Popiš cestu mezi testerem a čipem a řekni, co na ní kazí měření.",
  steps: [
    { q: "Co nahradí socket a handler při testu waferu? Napiš obojí.", kw: ["probecard|jehl", "prober"], hint: "Jehly a stroj, který posouvá wafer.", a: R`<p>Místo socketu <b>probe card</b>, místo handleru <b>prober</b>.</p>` },
    { q: "Co udělá opotřebovaný socket?", opts: ["Roste přechodový odpor a přibývají falešné FAIL", "Zkracuje se doba testu", "Klesá proud do čipu, ale výsledky zůstanou stejné", "Tester se sám zkalibruje"], ans: 0,
      a: R`<p>Poznáš to podle chyb kontinuity a kusů, které při opakovaném testu projdou.</p>` },
    { q: "K čemu slouží load board?", a: R`<p>Propojí kanály testeru s piny čipu a nese relé, zátěže a blokovací kondenzátory. Pozor na odpor a svod cest, přeslechy a zemnění.</p>` }
  ]
},
{
  id: "tpc5-3", num: "5.3", kind: "Schéma", page: 63,
  img: "img/casovani.jpg", w: 1166, h: 408,
  title: "Časování digitálního testu",
  task: "Vysvětli drive edge, compare strobe a formáty NRZ, RZ, RO.",
  steps: [
    { q: "Co je drive edge?", opts: ["Okamžik, kdy tester změní vstup", "Okamžik, kdy tester čte výstup", "Aktivní hrana hodin čipu", "Konec testovacího vektoru"], ans: 0,
      a: R`<p>Musí být dost dlouho před hranou hodin, aby vyšel setup, a data musí vydržet i hold.</p>` },
    { q: "Proč nesmí být compare strobe moc brzy?", kw: ["ustal|zpozd"], hint: "Co dělá výstup hned po hraně?", a: R`<p>Výstup se čte až po <b>ustálení</b> odezvy včetně <b>zpoždění</b> desky a socketu.</p>` },
    { q: "Který formát se po pulzu vrátí do 1?", opts: ["NRZ", "RZ", "RO"], ans: 2, a: R`<p>NRZ drží hodnotu celý takt, RZ se vrátí do 0, RO do 1.</p>` },
    { q: "K čemu je v očekávaném výstupu X?", a: R`<p>Maskuje odezvu, která se nedá předpovědět, třeba výstup před resetem. Jinak by dobrý kus náhodně padal.</p>` }
  ]
},
{
  id: "tpc5-4", num: "5.4", kind: "Výpočet", page: 64,
  title: "Guardband",
  task: "Výstup má být podle datasheetu 1,8 V ± 2 %. Nejistota měření je ± 5 mV. Jaké meze nastavíš v testu?",
  given: ["V = 1,8 V ± 2 %", "nejistota ± 5 mV"],
  steps: [
    { q: "Dolní mez datasheetu V_L", sym: "V_L|VL", unit: "V", ans: 1.764, tolAbs: 0.0005, hint: "1,8·(1 − 0,02).", tex: R`V_L=1{,}8\cdot0{,}98=1{,}764\ \mathrm V`, why: "" },
    { q: "Horní mez datasheetu V_H", sym: "V_H|VH", unit: "V", ans: 1.836, tolAbs: 0.0005, hint: "1,8·(1 + 0,02).", tex: R`V_H=1{,}8\cdot1{,}02=1{,}836\ \mathrm V`, why: "" },
    { q: "Dolní mez testu V_TL", sym: "V_TL|VTL", unit: "V", ans: 1.769, tolAbs: 0.0005, hint: "Testovací mez je přísnější, posuň ji dovnitř.", tex: R`V_{TL}=1{,}764+0{,}005=1{,}769\ \mathrm V`, why: "" },
    { q: "Horní mez testu V_TH", sym: "V_TH|VTH", unit: "V", ans: 1.831, tolAbs: 0.0005, hint: "Posuň dovnitř o 5 mV.", tex: R`V_{TH}=1{,}836-0{,}005=1{,}831\ \mathrm V`, why: "Široký guardband zahazuje dobré kusy, úzký pustí vadné. Přesnější měření dovolí užší rezervu." }
  ],
  tk: [[R`\text{mez testu}=\text{mez datasheetu}\mp\text{nejistota}`, "d"]]
},

/* ---------- 6 · Výrobní testování ---------- */
{
  id: "tpc6-1", num: "6.1", kind: "Výpočet", page: 66,
  img: "img/cesta-cipu.jpg", w: 1300, h: 488,
  title: "Kdy se vyplatí test waferu",
  task: "Pouzdření a závěrečný test stojí dohromady 0,60 USD. Vyplatí se test waferu za 0,04 USD nebo za 0,08 USD na čip při výtěžnosti 90 % a při 70 %?",
  given: ["C_p = 0,60 USD", "Y = 90 % a 70 %", "test waferu 0,04 nebo 0,08 USD"],
  steps: [
    { q: "Průměrná ztráta Z_1 na čip bez testu waferu při výtěžnosti 90 %", sym: "Z_1|Z1", unit: "USD", ans: 0.06, hint: "Podíl vadných krát cena pouzdření.", tex: R`Z_1=(1-0{,}90)\cdot0{,}60=0{,}06\ \mathrm{USD}`, why: "" },
    { q: "Vyplatí se při 90 % test waferu za 0,08 USD?", opts: ["Ne", "Ano"], ans: 0, a: R`<p>0,08 &gt; 0,06, nevyplatí. Test za 0,04 USD ano.</p>` },
    { q: "Ztráta Z_2 při výtěžnosti 70 %", sym: "Z_2|Z2", unit: "USD", ans: 0.18, hint: "Vadných je 30 %.", tex: R`Z_2=0{,}30\cdot0{,}60=0{,}18\ \mathrm{USD}`, why: "Při 70 % se vyplatí i dražší test." },
    { q: "Proč je po testu waferu přesto nutný závěrečný test?", kw: ["pouzdr"], hint: "Co se s čipem mezitím stalo?", a: R`<p>Odhalí vady z <b>pouzdření</b> a montáže a ověří plnou funkci.</p>` }
  ]
},
{
  id: "tpc6-2", num: "6.2", kind: "Schéma", page: 66,
  img: "img/epa.jpg", w: 1165, h: 531,
  title: "Ochrana proti ESD: oblast EPA",
  task: "Popiš prvky chráněné oblasti EPA a vysvětli, proč fungují jen společně.",
  steps: [
    { q: "Co je společným cílem všech uzemněných prvků?", opts: ["Aby mezi předměty nevznikl rozdíl potenciálů", "Aby čipem tekl malý proud", "Aby se zvýšila vlhkost", "Aby se zkrátil test"], ans: 0, a: R`<p>Náramek, stůl, tester i podlaha jsou spojené se společným zemnicím bodem.</p>` },
    { q: "Čím se odstraní náboj z předmětu, který uzemnit nejde?", kw: ["ioniz"], hint: "Zařízení vpravo nahoře ve schématu.", a: R`<p><b>Ionizérem</b>, který náboj zneutralizuje.</p>` },
    { q: "Proč je v náramku odpor?", a: R`<p>Omezí proud při dotyku živé části. Náboj z člověka přes něj stejně odteče.</p>` },
    { q: "Nahrazuje ochrana ESD správné pořadí zapínání a proudové omezení?", opts: ["Ne", "Ano"], ans: 0, a: R`<p>Ani ochranu proti přepětí z testeru (EOS).</p>` }
  ]
},
{
  id: "tpc6-3", num: "6.3", kind: "Výpočet", page: 67,
  title: "Multisite: čtyři kusy najednou",
  task: "Test jednoho kusu trvá 2 s, čtyř kusů najednou 2,6 s, výměna kusů v handleru 0,5 s. O kolik se zrychlí výroba a jaká je efektivita multisite?",
  given: ["t_1 = 2 s", "t_4 = 2,6 s", "t_výměna = 0,5 s"],
  steps: [
    { q: "Čas T_1 na jeden kus s jedním sitem", sym: "T_1|T1", unit: "s", ans: 2.5, hint: "Test plus výměna.", tex: R`T_1=2+0{,}5=2{,}5\ \mathrm s`, why: "" },
    { q: "Čas T_4 na jeden kus se čtyřmi sity", sym: "T_4|T4", unit: "s", ans: 0.775, hint: "Test čtyř a výměna, děleno čtyřmi.", tex: R`T_4=\frac{2{,}6+0{,}5}{4}=\frac{3{,}1}{4}=0{,}775\ \mathrm s`, why: "" },
    { q: "Zrychlení S", sym: "S", unit: "", ans: 3.226, hint: "T_1 / T_4.", tex: R`S=\frac{2{,}5}{0{,}775}=3{,}2`, why: "Ne 4×, protože část přístrojů se sdílí." },
    { q: "Efektivita MSE", sym: "MSE", unit: "%", ans: 90, tolAbs: 0.5, hint: "1 − (t_N − t_1) / ((N − 1)·t_1).", tex: R`MSE=1-\frac{t_4-t_1}{(4-1)\,t_1}=1-\frac{0{,}6}{6}=90\ \%`, why: "Bez výměny kusů. Když se kusy měří jeden po druhém, platíš dražší desku a neušetříš čas." }
  ],
  tk: [[R`MSE=1-\frac{t_N-t_1}{(N-1)\,t_1}`, "T"]]
},

/* ---------- 7 · Laboratorní úlohy ---------- */
{
  id: "tpc7-1", num: "7.1", kind: "Úloha 1", page: 69,
  img: "img/kontinuita.jpg", w: 1198, h: 442,
  title: "Kontinuita padů IN a EN",
  task: "Z padu odebíráš −100 µA s clampem −2 V a měříš napětí proti zemi. Vyhodnoť, co naměříš.",
  given: ["I = −100 µA", "clamp −2 V", "PASS: −1,5 až −0,2 V"],
  steps: [
    { q: "Naměřil jsi −0,7 V. Co to je?", opts: ["Dobrý kontakt", "Zkrat na zem", "Přerušený kontakt", "Nabitý kondenzátor"], ans: 0, a: R`<p>Záporný proud otevřel ESD diodu mezi zemí a padem a vidíš její úbytek.</p>` },
    { q: "Naměřil jsi −0,02 V. Co to je?", opts: ["Dobrý kontakt", "Zkrat na zem", "Přerušený kontakt", "Zdroj na clampu"], ans: 1, a: R`<p>SHORT: bezpečně skončit a čip nezapínat.</p>` },
    { q: "Všechny pady ukazují −2 V. Kde hledáš chybu?", opts: ["Chybí GND, čip není usazený nebo je otočený", "Jeden kontakt má velký odpor", "Zkrat na desce", "Zdroj nedodává proud"], ans: 0, a: R`<p>Zdroj je na clampu, proud nikde neteče. Protože jde o všechny pady, je podezřelá společná věc. Jednotlivé kontakty se kontrolují až potom.</p>` },
    { q: "Co se udělá dřív: vynulování proudu, nebo rozepnutí relé?", kw: ["proud|nul"], hint: "Co by se stalo s kontakty relé?", a: R`<p>Nejdřív <b>vynulovat proud</b>, pak rozepnout relé. Rozepnutí pod proudem opotřebuje kontakty a na pinu udělá špičku.</p>` },
    { q: "Proč se každý fyzický pad IN měří zvlášť?", a: R`<p>IN mívá víc padů spojených uvnitř čipu. Kdybys je měřil dohromady, jeden dobrý kontakt by zakryl přerušení ostatních a v provozu by pak proud tekl přes míň padů.</p>` }
  ]
},
{
  id: "tpc7-2", num: "7.2", kind: "Úloha 2", page: 70,
  img: "img/prah-en.jpg", w: 1083, h: 553,
  title: "Práh vstupu EN: zapojení",
  task: "Navrhni zapojení pro měření prahového napětí vstupu EN regulátoru LDO a zdůvodni ho.",
  steps: [
    { q: "Proč na EN nestačí digitální kanál testeru?", opts: ["Umí jen 0 a 1, práh leží mezi nimi", "Nemá dost proudu", "Je moc pomalý", "Ruší výstup"], ans: 0, a: R`<p>Potřebuješ analogový zdroj, generátor průběhu (AWG), který udělá pomalou rampu.</p>` },
    { q: "S čím musí být spojený vývod FB?", kw: ["out|vystup"], hint: "Bez toho regulátor nemá zpětnou vazbu.", a: R`<p>S <b>OUT</b>.</p>` },
    { q: "K čemu je malá zátěž (10 mA) na výstupu?", opts: ["Aby se kondenzátory měly přes co vybít", "Aby se zvýšil práh", "Kvůli kontinuitě", "Aby regulátor nekmital při šumu"], ans: 0, a: R`<p>Bez zátěže by výstup po vypnutí klesal pomalu a práh vypnutí by vyšel špatně.</p>` },
    { q: "Proč se EN měří voltmetrem přímo na pinu, když napětí sám nastavuješ?", a: R`<p>Mezi generátorem a padem jsou relé, cesty a socket. Teče-li jimi proud, vznikne úbytek a na padu je něco jiného. Navíc je na signálu šum, proto se bere průměr z okolí prahu.</p>` }
  ]
},
{
  id: "tpc7-3", num: "7.3", kind: "Úloha 2", page: 71,
  img: "img/prah-en-prubeh.jpg", w: 1199, h: 525,
  title: "Práh vstupu EN: odečet z průběhu",
  task: "Z grafu ze zadání úlohy odečti prahové napětí zapnutí a vypnutí a spočítej hysterezi.",
  given: ["VEN roste, drží a klesá", "VOUT = 1,8 V, když je regulátor zapnutý"],
  steps: [
    { q: "Práh zapnutí V_on", sym: "V_on|Von", unit: "V", ans: 0.8, tolAbs: 0.05, hint: "Napětí VEN ve chvíli, kdy VOUT naskočí.", tex: R`V_{on}\approx0{,}8\ \mathrm V`, why: "" },
    { q: "Práh vypnutí V_off", sym: "V_off|Voff", unit: "V", ans: 0.5, tolAbs: 0.05, hint: "Napětí VEN ve chvíli, kdy VOUT spadne.", tex: R`V_{off}\approx0{,}5\ \mathrm V`, why: "" },
    { q: "Hystereze V_HYS", sym: "V_HYS|VHYS", unit: "V", ans: 0.3, tolAbs: 0.06, hint: "Rozdíl obou prahů.", tex: R`V_{HYS}=V_{on}-V_{off}\approx0{,}3\ \mathrm V`, why: "Díky hysterezi šum na pomalu rostoucím EN regulátor několikrát nezapne a nevypne." },
    { q: "Rampu zrychlíš desetkrát. Co se stane s naměřenou hysterezí?", opts: ["Vypadá větší, než je", "Vypadá menší", "Nezmění se"], ans: 0, a: R`<p>Výstup nestihne reagovat a EN mezitím ujede dál: práh zapnutí vyjde výš a práh vypnutí níž.</p>` }
  ]
},
{
  id: "tpc7-4", num: "7.4", kind: "Úloha 3", page: 72,
  img: "img/dropout.jpg", w: 1200, h: 375,
  title: "Dropout: zapojení a podmínky",
  task: "Popiš zapojení pro měření dropoutu LDO a podmínky, bez kterých výsledek nemá smysl.",
  steps: [
    { q: "Které podmínky musíš u výsledku uvést? Vyber všechny.", opts: ["Zatěžovací proud", "Teplotu", "Kritérium poklesu VOUT", "Barvu pouzdra"], ans: [0, 1, 2], a: R`<p>Bez nich se číslo nedá porovnat s datasheetem. Někde se bere pokles o 3 %, jinde o 100 mV.</p>` },
    { q: "Proč dropout roste s proudem zátěže?", kw: ["odpor|tranzistor"], hint: "Co je mezi IN a OUT?", a: R`<p>Průchozí <b>tranzistor</b> má <b>odpor</b>. Zátěž proto musí být při měření konstantní.</p>` },
    { q: "Proč nestačí odečíst VIN − VOUT při VIN = 2,7 V?", opts: ["Je to běžný rozdíl v normálním provozu, ne na hranici regulace", "VIN 2,7 V je mimo rozsah", "Výstup ještě nenaběhl", "Chybí hystereze"], ans: 0, a: R`<p>VIN musíš snižovat, dokud výstup nezačne klesat.</p>` },
    { q: "V jakém pořadí uděláš cleanup?", a: R`<p>EN na 0 V → zátěž odpojit → VIN na 0 V → zdroje vypnout → otevřít relé. Vypíná se od řízení k napájení, relé až nakonec. Cleanup se dělá vždy, i po chybě.</p>` }
  ]
},
{
  id: "tpc7-5", num: "7.5", kind: "Úloha 3", page: 72,
  img: "img/dropout-prubeh.jpg", w: 1300, h: 685,
  title: "Dropout: výpočet z průběhu",
  task: "Jmenovité VOUT je 1,800 V, kritérium je pokles o 3 %. V okamžiku, kdy VOUT kleslo na tuto hranici, bylo VIN 1,800 V. VIN klesá z 2,7 V na 1,2 V v 1000 vzorcích. (Čísla jsou vymyšlená.)",
  given: ["VOUT = 1,800 V", "pokles o 3 %", "VIN = 1,800 V na hranici", "1000 vzorků, 2,7 → 1,2 V"],
  steps: [
    { q: "Hranice V_3 pro VOUT", sym: "V_3|V3", unit: "V", ans: 1.746, tolAbs: 0.001, hint: "1,800·(1 − 0,03).", tex: R`V_{3\%}=1{,}800\cdot0{,}97=1{,}746\ \mathrm V`, why: "" },
    { q: "Dropout V_DO", sym: "V_DO|VDO", unit: "mV", ans: 54, tolAbs: 1, hint: "VIN − VOUT v tomto okamžiku.", tex: R`V_{DO}=1{,}800-1{,}746=0{,}054\ \mathrm V=54\ \mathrm{mV}`, why: "Platí jen pro uvedený proud a kritérium." },
    { q: "Krok VIN na jeden vzorek ΔV", sym: "ΔV|dV", unit: "mV", ans: 1.5, hint: "Rozsah rampy děleno počtem vzorků.", tex: R`\Delta V=\frac{2{,}7-1{,}2}{1000}=1{,}5\ \mathrm{mV}`, why: "Krok VIN omezuje rozlišení výsledku." }
  ]
},
{
  id: "tpc7-6", num: "7.6", kind: "Úloha 3", page: 73,
  img: "img/iq.jpg", w: 1200, h: 375,
  title: "Klidový proud IQ regulátoru",
  task: "Popiš, jak se měří klidový proud IQ zapnutého regulátoru, a čím se liší od IDDQ.",
  steps: [
    { q: "V jakém stavu je regulátor při měření IQ?", opts: ["Zapnutý, reguluje a IOUT = 0", "Vypnutý, EN = 0", "Zapnutý s plnou zátěží", "Bez napájení"], ans: 0, a: R`<p>VIN stabilní, EN HIGH, zátěž odpojená. Odpoj i všechno ostatní, co bere proud z VIN, jinak změříš i desku.</p>` },
    { q: "Kterým pinem teče měřený proud?", kw: ["in"], hint: "Kudy bere regulátor vlastní spotřebu?", a: R`<p>Pinem <b>IN</b>.</p>` },
    { q: "Čím se liší IQ a IDDQ?", a: R`<p><b>IDDQ</b> u digitálního čipu hledá vadu, protože zdravý CMOS v klidu skoro nic nebere. <b>IQ</b> u regulátoru je normální vlastnost, reference a zesilovač proud potřebují. Vadu prozradí až odchylka od očekávané hodnoty.</p>` }
  ]
}
].map(function (m) { m.src = "Vysvětlené přednášky"; return m; }));
})();
