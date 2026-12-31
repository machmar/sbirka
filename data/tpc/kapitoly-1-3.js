/* Kapitoly 1–3: úvod a ekonomika testu, vývoj SoC, DFT (poruchové modely, scan, boundary scan, BIST, IDDQ).
   Podklady: „MPC-TPC: vysvětlené přednášky k testu“ (29. 12. 2026), page = strana PDF. Výsledky přepočítané. */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- 1 · Úvod ---------- */
{
  id: "tpc1-1", num: "1.1", kind: "Schéma", page: 5,
  img: "img/test-experiment.jpg", w: 1300, h: 418,
  title: "Test jako experiment",
  task: "Popiš, co se při testu čipu děje, a řekni, co výsledek PASS opravdu znamená.",
  steps: [
    { q: "Co přesně znamená PASS?",
      opts: ["Čip za zvolených podmínek splnil zvolené meze", "Čip nemá žádný defekt", "Čip vydrží celou životnost", "Návrh čipu odpovídá specifikaci"], ans: 0,
      a: R`<p>PASS říká jen „splnil zvolené podmínky“. Defekt může v čipu být a přitom se neprojevit, životnost řeší spolehlivost a správnost návrhu verifikace.</p>` },
    { q: "Co je sekundární cíl testování (kromě rozhodnutí dobrý / vadný)?", kw: ["diagnost|pricin|lokaliz|kde"],
      hint: "Ptá se: kde a proč to selhalo?",
      a: R`<p><b>Diagnostika</b>: najít, kde a proč čip selhal. Primární cíl je ověřit, že se zařízení za stanovených podmínek chová správně.</p>` },
    { q: "Čím se liší DUT a CUT?",
      a: R`<p><b>DUT</b> (Device Under Test) je celé testované zařízení, typicky čip v testeru. <b>CUT</b> (Circuit Under Test) je testovaný obvod, často jen jeden blok uvnitř čipu.</p>` }
  ]
},
{
  id: "tpc1-2", num: "1.2", kind: "Pojmy", page: 5,
  title: "Defekt, porucha, chyba, selhání",
  task: "V čipu je přerušený kovový spoj. Přiřaď k jednotlivým projevům správný pojem.",
  steps: [
    { q: "Přerušený kovový spoj v křemíku je…", opts: ["defekt (defect)", "porucha (fault)", "chyba (error)", "selhání (failure)"], ans: 0,
      a: R`<p>Defekt je skutečná fyzická vada.</p>` },
    { q: "„Uzel je trvale v 0“ (stuck-at-0) je…", opts: ["defekt (defect)", "porucha (fault)", "chyba (error)", "selhání (failure)"], ans: 1,
      a: R`<p>Porucha je model defektu, se kterým se dá počítat.</p>` },
    { q: "Uvnitř obvodu je 0, měla tam být 1. To je…", opts: ["defekt (defect)", "porucha (fault)", "chyba (error)", "selhání (failure)"], ans: 2,
      a: R`<p>Chyba je špatná hodnota uvnitř obvodu.</p>` },
    { q: "Na výstupu čipu je špatná hodnota. To je…", opts: ["defekt (defect)", "porucha (fault)", "chyba (error)", "selhání (failure)"], ans: 3,
      a: R`<p>Selhání je špatné chování viditelné zvenku. Řetěz: defekt → porucha → chyba → selhání.</p>` },
    { q: "Která činnost hledá chyby z výroby, a ne chyby v návrhu?", opts: ["Verifikace", "Validace", "Testování"], ans: 2,
      a: R`<p>Verifikace: odpovídá návrh specifikaci? Validace: splňuje produkt potřeby aplikace? Testování: splňuje tento vyrobený kus kritéria přejímky?</p>` }
  ]
},
{
  id: "tpc1-3", num: "1.3", kind: "Výpočet", page: 102,
  title: "Výtěžnost a cena dobrého čipu",
  task: "Wafer s 600 čipy stál 240 000 Kč a testem neprošlo 120 čipů. Jaká je výtěžnost a cena dobrého kusu? Kolik by stál při výtěžnosti 85 %?",
  given: ["N = 600 čipů", "vadných 120", "C_wafer = 240 000 Kč"],
  steps: [
    { q: "Výtěžnost Y", sym: "Y", unit: "%", ans: 80, tolAbs: 0.5, hint: "Y = vyhovující / vyrobené.",
      tex: R`Y=\frac{600-120}{600}=\frac{480}{600}=80\ \%`, why: "" },
    { q: "Cena dobrého čipu C", sym: "C", unit: "Kč", ans: 500, hint: "Ve jmenovateli jsou jen dobré kusy, vadné se platí taky.",
      tex: R`C=\frac{240\,000}{480}=500\ \mathrm{Kč}`, why: "" },
    { q: "Cena dobrého čipu C_85 při výtěžnosti 85 %", sym: "C_85|C85", unit: "Kč", ans: 470.59, tolAbs: 1, hint: "Dobrých kusů je 0,85 · 600.",
      tex: R`C_{85}=\frac{240\,000}{0{,}85\cdot600}=\frac{240\,000}{510}=470{,}59\ \mathrm{Kč}`, a: R`<p>Vyrobilo se úplně stejně, jen se náklady rozdělí mezi víc dobrých kusů.</p>` }
  ],
  tk: [[R`Y=\frac{N_{dobré}}{N_{vyrobené}}`, "T"], [R`C=\frac{\text{celkové náklady}}{\text{expedované dobré kusy}}`, "T"]]
},
{
  id: "tpc1-4", num: "1.4", kind: "Výpočet", page: 7,
  title: "Výtěžnost po fázích a vliv plochy čipu",
  task: "a) Tři po sobě jdoucí fáze mají výtěžnost 0,98, 0,90 a 0,97. Jaká je celková? b) Hustota defektů je D_0 = 0,1 na cm². Jakou výtěžnost dává Poissonův model pro čip 1 cm² a 4 cm²?",
  given: ["Y_1 = 0,98; Y_2 = 0,90; Y_3 = 0,97", "D_0 = 0,1 cm⁻²", "A = 1 cm² a 4 cm²"],
  steps: [
    { q: "Celková výtěžnost Y", sym: "Y", unit: "%", ans: 85.55, tolAbs: 0.3, hint: "Dílčí výtěžnosti se násobí.",
      tex: R`Y=0{,}98\cdot0{,}90\cdot0{,}97=0{,}856=85{,}6\ \%`, why: "" },
    { q: "Výtěžnost Y_A čipu 1 cm²", sym: "Y_A|YA", unit: "%", ans: 90.48, tolAbs: 0.3, hint: "Poisson: Y = e na (−A·D_0).",
      tex: R`Y_A=e^{-A D_0}=e^{-1\cdot0{,}1}=90{,}5\ \%`, why: "" },
    { q: "Výtěžnost Y_B čipu 4 cm²", sym: "Y_B|YB", unit: "%", ans: 67.03, tolAbs: 0.3, hint: "Stejný vztah, A = 4 cm².",
      tex: R`Y_B=e^{-4\cdot0{,}1}=67{,}0\ \%`, why: "Větší čip má větší šanci, že do něj padne nějaký defekt." }
  ],
  tk: [[R`Y=\prod_i Y_i`, "T"], [R`Y=e^{-A D_0}`, "+", "Poissonův model, v přednáškách není"]]
},
{
  id: "tpc1-5", num: "1.5", kind: "Výpočet", page: 7,
  title: "Co ušetří víc: levnější test, nebo vyšší výtěžnost?",
  task: "Čip stojí 100 Kč, jeho test 5 Kč a výtěžnost je 90 %. Porovnej zlevnění testu o 10 % (na 4,50 Kč) se zvýšením výtěžnosti na 91 %.",
  given: ["C_čip = 100 Kč", "C_test = 5 Kč", "Y = 90 %"],
  steps: [
    { q: "Původní cena dobrého kusu C", sym: "C", unit: "Kč", ans: 116.667, tolAbs: 0.1, hint: "Vyrobit a otestovat se musí všechny kusy, platí to jen dobré.",
      tex: R`C=\frac{100+5}{0{,}90}=116{,}67\ \mathrm{Kč}`, why: "" },
    { q: "Úspora ΔC_1 s levnějším testem", sym: "ΔC_1|dC1", unit: "Kč", ans: 0.5556, tolAbs: 0.02, hint: "Spočítej cenu s testem za 4,50 Kč a odečti.",
      tex: R`\Delta C_1=116{,}67-\frac{104{,}50}{0{,}90}=116{,}67-116{,}11=0{,}56\ \mathrm{Kč}`, why: "" },
    { q: "Úspora ΔC_2 s výtěžností 91 %", sym: "ΔC_2|dC2", unit: "Kč", ans: 1.282, tolAbs: 0.03, hint: "Stejné náklady, jmenovatel 0,91.",
      tex: R`\Delta C_2=116{,}67-\frac{105}{0{,}91}=116{,}67-115{,}38=1{,}28\ \mathrm{Kč}`, a: R`<p>Zvýšení výtěžnosti o 1 % tu ušetří víc než zlevnění testu o 10 %.</p>` }
  ],
  tk: [[R`C=\frac{C_{čip}+C_{test}}{Y}`, "d"]]
},
{
  id: "tpc1-6", num: "1.6", kind: "Výpočet", page: 9,
  title: "Proč nestačí pokrytí 95 %: Williamsův–Brownův vztah",
  task: "Výtěžnost je 80 %. Kolik vadných kusů na milion dodaných (DPPM) zbude při pokrytí poruch 95 %, 99 % a 99,9 %?",
  given: ["Y = 80 %", "FC = 95 %, 99 %, 99,9 %"],
  steps: [
    { q: "DPPM_1 při pokrytí 95 %", sym: "DPPM_1|DPPM1", unit: "DPPM", ans: 11095, hint: "Podíl vadných mezi prošlými je DL = 1 − Y na (1 − FC).",
      tex: R`DL=1-Y^{1-FC}=1-0{,}8^{0{,}05}=0{,}0111\approx11\,100\ \mathrm{DPPM}`, why: "" },
    { q: "DPPM_2 při pokrytí 99 %", sym: "DPPM_2|DPPM2", unit: "DPPM", ans: 2229, hint: "Exponent je 0,01.",
      tex: R`DL=1-0{,}8^{0{,}01}\approx2\,230\ \mathrm{DPPM}`, why: "" },
    { q: "DPPM_3 při pokrytí 99,9 %", sym: "DPPM_3|DPPM3", unit: "DPPM", ans: 223, hint: "Exponent je 0,001.",
      tex: R`DL=1-0{,}8^{0{,}001}\approx220\ \mathrm{DPPM}`, why: "Poslední desetiny procenta pokrytí rozhodují nejvíc." }
  ],
  tk: [[R`DL=1-Y^{\,1-FC}`, "+", "v přednáškách není"]]
},
{
  id: "tpc1-7", num: "1.7", kind: "Výpočet", page: 9,
  title: "Podíl vadných mezi dodanými kusy",
  task: "Před testem je dobrých 90 % kusů. Test omylem zamítne 2 % dobrých (overkill) a propustí 1 % vadných (escape). Kolik vadných je mezi dodanými?",
  given: ["Y = 90 %", "a = 2 % (zamítnutí dobrého)", "b = 1 % (únik vadného)"],
  steps: [
    { q: "Podíl dobrých prošlých kusů P_G ze všech vyrobených", sym: "P_G|PG", unit: "%", ans: 88.2, tolAbs: 0.1, hint: "Dobré kusy, které test nezamítl: Y·(1 − a).",
      tex: R`P_G=Y(1-a)=0{,}90\cdot0{,}98=0{,}882=88{,}2\ \%`, why: "" },
    { q: "Podíl vadných prošlých kusů P_B ze všech vyrobených", sym: "P_B|PB", unit: "%", ans: 0.1, tolAbs: 0.002, hint: "Vadné kusy, které utekly: (1 − Y)·b.",
      tex: R`P_B=(1-Y)\,b=0{,}10\cdot0{,}01=0{,}001=0{,}1\ \%`, why: "" },
    { q: "Vadné mezi dodanými v DPPM", sym: "DPPM|D", unit: "DPPM", ans: 1132.5, hint: "Vadné prošlé děleno všemi prošlými, krát milion.",
      tex: R`\frac{P_B}{P_G+P_B}=\frac{0{,}001}{0{,}883}=0{,}00113\approx1\,130\ \mathrm{DPPM}`,
      why: "Test propustí 1 % vadných, ale mezi dodanými je jich jen asi 0,11 %. Když klesne výtěžnost, zhorší se DPPM i se stejným testem." }
  ],
  tk: [[R`DPPM=\frac{(1-Y)\,b}{Y(1-a)+(1-Y)\,b}\cdot10^6`, "T"]]
},
{
  id: "tpc1-8", num: "1.8", kind: "Schéma", page: 10,
  img: "img/vanova-krivka.jpg", w: 1197, h: 369,
  title: "Vanová křivka",
  task: "Popiš tři období vanové křivky a řekni, kde pomáhá test ve výrobě.",
  steps: [
    { q: "Jak se míra poruchovosti chová v období počátečních poruch?", opts: ["Klesá", "Je přibližně konstantní", "Roste"], ans: 0,
      a: R`<p>Umírají slabé kusy a kusy s výrobní vadou, takže jejich podíl časem klesá.</p>` },
    { q: "Co způsobuje růst míry poruchovosti na konci života?", kw: ["starnut|opotreb"], hint: "Kumuluje se s časem provozu.",
      a: R`<p>Kumuluje se <b>stárnutí</b>, proto se období jmenuje poruchy z opotřebení.</p>` },
    { q: "Jak se nazývá provoz při zvýšené teplotě a napětí, který slabé kusy vyřadí ještě u výrobce?", kw: ["burnin"], hint: "Dvě anglická slova.",
      a: R`<p><b>Burn-in</b>. Čip prvním obdobím projde ještě v továrně.</p>` },
    { q: "Čím se liší kvalita při expedici a spolehlivost v provozu?",
      a: R`<p><b>Kvalita</b>: splňuje čip specifikaci, když opouští výrobu? Měří se výtěžností a úniky (DPPM) a výrobní test ji řídí přímo. <b>Spolehlivost</b>: bude fungovat i za pět let? Popisuje ji míra poruchovosti λ(t), závisí i na návrhu, výrobě a provozních podmínkách, takže samotný test nestačí.</p>` }
  ]
},

/* ---------- 2 · SoC ---------- */
{
  id: "tpc2-1", num: "2.1", kind: "Schéma", page: 11,
  img: "img/brany.jpg", w: 1200, h: 287,
  title: "Brány vývoje čipu",
  task: "Vysvětli, co je milník ve vývoji čipu a co se u každé brány řeší.",
  steps: [
    { q: "Co je milník?", opts: ["Rozhodnutí podložené důkazy", "Datum v kalendáři", "Předání dat do výroby", "První funkční vzorek"], ans: 0,
      a: R`<p>U každé brány se řeší vstupní kritéria, důkazy, rozhodnutí a otevřené úkoly.</p>` },
    { q: "Jaká tři rozhodnutí může brána vydat?", hint: "Ano, ano s podmínkou, ne.",
      a: R`<p>Schválit, schválit s podmínkou, nebo zastavit. Otevřené úkoly pak mají odpovědnou osobu a termín.</p>` },
    { q: "Po které bráně je změna návrhu velmi drahá, protože finální data odešla do výroby?", kw: ["tapeout"], hint: "Předání GDS nebo OASIS.",
      a: R`<p><b>Tape-out</b>. Testovací logiku do hotového křemíku nepřidáš, proto se o testu rozhoduje už v architektuře.</p>` }
  ]
},
{
  id: "tpc2-2", num: "2.2", kind: "Postup", page: 14,
  title: "Oživení prvního křemíku a charakterizace",
  task: "Z výroby přišly první čipy. V jakém pořadí je oživíš a co změříš před uvolněním?",
  steps: [
    { q: "Které pořadí kroků je správné?",
      opts: ["Vizuální kontrola a spojitost → napájení → hodiny a reset → strukturní test → funkční test",
             "Funkční test → strukturní test → napájení → hodiny a reset → vizuální kontrola",
             "Napájení → vizuální kontrola a spojitost → funkční test → hodiny a reset → strukturní test",
             "Hodiny a reset → napájení → strukturní test → spojitost → funkční test"], ans: 0,
      a: R`<p>Jde se od nejjednoduššího, protože vzorků je málo a porucha se musí izolovat dřív, než ji zamlží software. Pokud proud překročí bezpečnou mez, okamžitě se zastaví.</p>` },
    { q: "Co platí pro charakterizaci, a ne pro výrobní test?", opts: ["Zjišťuje rezervy a rozdělení hodnot na vzorku kusů", "Měří každý vyrobený kus", "Trvá sekundy", "Výstupem je jen PASS nebo FAIL"], ans: 0,
      a: R`<p>Charakterizace určí meze a datový list, výrobní test pak rychle rozhoduje u každého kusu.</p>` },
    { q: "Jak se jmenuje 2D mapa (třeba napětí proti frekvenci), kde každé políčko říká, jestli čip prošel?", kw: ["shmoo"], hint: "Anglické slovo na S.",
      a: R`<p><b>Shmoo diagram</b>: na první pohled je vidět hranice funkčnosti a rezerva.</p>` }
  ]
},
{
  id: "tpc2-3", num: "2.3", kind: "Pojmy", page: 12,
  title: "FMEA a sledovatelnost testu k riziku",
  task: "Senzorový čip se má každou sekundu probudit. Projdi pro tuto funkci tabulku FMEA.",
  steps: [
    { q: "„Časovač se zastaví“ patří do sloupce…", opts: ["Funkce", "Způsob poruchy", "Důsledek", "Příčina", "Kontrolní opatření"], ans: 1,
      a: R`<p>Způsob poruchy odpovídá na otázku, jak může blok selhat.</p>` },
    { q: "„Defekt v oscilátoru“ patří do sloupce…", opts: ["Funkce", "Způsob poruchy", "Důsledek", "Příčina", "Kontrolní opatření"], ans: 3,
      a: R`<p>Příčina je mechanismus, který poruchu způsobí. Důsledek je „čip se neprobudí, data chybí“.</p>` },
    { q: "Co patří do kontrolních opatření?", kw: ["watchdog|testoscil"], hint: "Jak poruše předejít nebo ji najít?",
      a: R`<p>Test oscilátoru a watchdog. Pak se riziko ohodnotí, určí se opatření a přezkoumá zbytkové riziko.</p>` },
    { q: "Proč musí být každý test sledovatelný (traceable) k riziku?",
      a: R`<p>Když nevíš, proč test existuje, je zbytečný. Když riziko nemá test, máš díru.</p>` }
  ]
},

/* ---------- 3 · DFT ---------- */
{
  id: "tpc3-1", num: "3.1", kind: "Výpočet", page: 17,
  img: "img/optimum-dft.jpg", w: 1198, h: 496,
  title: "Kdy se vyplatí DFT",
  task: "Návrh a vývoj testu bez DFT stojí 2,0 mil. USD a kus 1,50 USD. S DFT stojí návrh 2,5 mil. USD a kus 1,00 USD. Která varianta je levnější a kde je zlom?",
  given: ["bez DFT: 2,0 mil. USD + 1,50 USD/kus", "s DFT: 2,5 mil. USD + 1,00 USD/kus", "N_1 = 200 000 kusů, N_2 = 5 mil. kusů"],
  steps: [
    { q: "Náklady C_1 bez DFT při 200 000 kusech", sym: "C_1|C1", unit: "mil. USD", ans: 2.3, hint: "Fixní náklady plus N krát cena kusu.",
      tex: R`C_1=2{,}0+0{,}2\cdot1{,}50=2{,}3\ \text{mil. USD}`, why: "" },
    { q: "Náklady C_2 s DFT při 200 000 kusech", sym: "C_2|C2", unit: "mil. USD", ans: 2.7, hint: "Stejně, s čísly druhé varianty.",
      tex: R`C_2=2{,}5+0{,}2\cdot1{,}00=2{,}7\ \text{mil. USD}`, why: "V malé sérii DFT prodělává." },
    { q: "Náklady C_3 bez DFT při 5 mil. kusů", sym: "C_3|C3", unit: "mil. USD", ans: 9.5, hint: "2,0 mil. + 5 mil. · 1,50.",
      tex: R`C_3=2{,}0+5\cdot1{,}50=9{,}5\ \text{mil. USD}`, why: "" },
    { q: "Náklady C_4 s DFT při 5 mil. kusů", sym: "C_4|C4", unit: "mil. USD", ans: 7.5, hint: "2,5 mil. + 5 mil. · 1,00.",
      tex: R`C_4=2{,}5+5\cdot1{,}00=7{,}5\ \text{mil. USD}`, why: "" },
    { q: "Počet kusů N_z, od kterého DFT vydělává", sym: "N_z|Nz", unit: "mil. kusů", ans: 1, hint: "Rozdíl fixních nákladů děleno úsporou na kus.",
      tex: R`N_z=\frac{2{,}5-2{,}0}{1{,}50-1{,}00}=\frac{0{,}5}{0{,}50}=1\ \text{mil. kusů}`, a: R`<p>Když kvalitu bez DFT vůbec nedosáhneš, náklady už nerozhodují.</p>` }
  ]
},
{
  id: "tpc3-2", num: "3.2", kind: "Schéma", page: 18,
  img: "img/cp-op.jpg", w: 1165, h: 640,
  title: "Control point a observation point",
  task: "Mezi bloky C1 a C2 je hradlo NOR s výstupem G. Rozhodni, co které zapojení b), c), d) umí.",
  steps: [
    { q: "Co zlepšuje control point (CP)?", opts: ["Řiditelnost", "Pozorovatelnost", "Předvídatelnost"], ans: 0,
      a: R`<p>CP je přidaný vstup, kterým v testu vnutíš uzlu hodnotu. Pozorovatelnost zlepšuje OP, odbočka z vodiče ven.</p>` },
    { q: "Jakou hodnotu má G* v zapojení b) při CP = 1?", sym: "G*|G", unit: "", ans: 0, tolAbs: 0, hint: "Jednička je pro NOR řídicí hodnota.",
      a: R`<p>NOR s jedničkou na kterémkoli vstupu dá 0. Pro CP = 0 platí G* = G, tedy normální funkce. Zapojení b) umí jen nulu (0-injection).</p>` },
    { q: "Která hradla umí vnutit jedničku? Vyber všechna.", opts: ["AND", "NOR", "OR", "NAND"], ans: [2, 3],
      a: R`<p>AND a NOR umí vnutit nulu, OR a NAND jedničku. Rozhoduje hodnota, která „přebije“ ostatní vstupy.</p>` },
    { q: "Jaké hodnoty CP1, CP2 nechají zapojení c) v normální funkci? Napiš dvě číslice.", kw: ["00"], hint: "NOR i OR musí svůj druhý vstup ignorovat.",
      a: R`<p>CP1 = 0, CP2 = 0. CP1 = 1, CP2 = 0 vnutí nulu; CP2 = 1 vnutí jedničku bez ohledu na CP1.</p>` }
  ]
},
{
  id: "tpc3-3", num: "3.3", kind: "Výpočet", page: 21,
  img: "img/deleni-citace.jpg", w: 1041, h: 781,
  title: "Šetření pinů a rozdělení čítače",
  task: "a) Na jediný výstup Z se přes multiplexer přivádí 16 observation pointů. Kolik pinů to stojí? b) O kolik se zkrátí test 16bitového čítače, když ho rozdělíš na dva osmibitové?",
  given: ["16 bodů OP", "čítač 16 bitů → 2 × 8 bitů"],
  steps: [
    { q: "Počet adresových bitů n pro 16 bodů", sym: "n", unit: "", ans: 4, tolAbs: 0, hint: "Multiplexer s n adresami vybírá z 2ⁿ vstupů.",
      tex: R`2^n=16\;\Rightarrow\;n=4`, why: "" },
    { q: "Celkový počet pinů P", sym: "P", unit: "", ans: 5, tolAbs: 0, hint: "Adresa a jeden výstup Z.",
      tex: R`P=n+1=5`, why: "Platíš časem, body se obsluhují postupně." },
    { q: "Počet taktů T_16 pro celý čítač", sym: "T_16|T16", unit: "", ans: 65536, tolAbs: 0, hint: "Musí projít všechny stavy.",
      tex: R`T_{16}=2^{16}=65\,536`, why: "" },
    { q: "Počet taktů T_8 pro dva osmibitové čítače po sobě", sym: "T_8|T8", unit: "", ans: 512, tolAbs: 0, hint: "Dvakrát 2 na 8.",
      tex: R`T_8=2\cdot2^8=512`, why: "To je 128× méně. Hradla mezi R_1 a R_2 dovolí každou polovinu řídit zvlášť." }
  ]
},
{
  id: "tpc3-4", num: "3.4", kind: "Výpočet", page: 22,
  img: "img/partitioning.jpg", w: 916, h: 979,
  title: "Rozdělení kombinačního obvodu (partitioning)",
  task: "Bloky C1 a C2 mají m = n = 10 vlastních vstupů, s = 4 společné a propojují je sběrnice D (p = 3) a E (q = 3). Kolik vektorů potřebuje úplný test celku a kolik po rozdělení multiplexery?",
  given: ["m = n = 10", "s = 4", "p = q = 3"],
  steps: [
    { q: "Vektorů pro úplný test celku N_0", sym: "N_0|N0", unit: "", ans: 16777216, hint: "Nezávislé vstupy celku jsou m, n a s.",
      tex: R`N_0=2^{m+n+s}=2^{24}=16\,777\,216`, why: "" },
    { q: "Vektorů pro samotný C1, N_1", sym: "N_1|N1", unit: "", ans: 131072, tolAbs: 100, hint: "V testu C1 řídíš jeho vstupy m, s a místo sběrnice E vzor C′ (q bitů).",
      tex: R`N_1=2^{m+s+q}=2^{17}=131\,072`, why: "" },
    { q: "Vektorů pro oba bloky dohromady N_r", sym: "N_r|Nr", unit: "", ans: 262144, tolAbs: 200, hint: "Přičti test C2: 2 na (n + s + p).",
      tex: R`N_r=2^{m+s+q}+2^{n+s+p}=2\cdot2^{17}=262\,144`, why: "" },
    { q: "Který režim nastaví T1 = 0, T2 = 1?", opts: ["Test C1", "Test C2", "Normální funkce"], ans: 0,
      a: R`<p>T2 = 1 přepne dolní MUX: místo E dostane C1 vzor C′ z pinů a jeho výstup D je vidět na G′.</p>` }
  ]
},
{
  id: "tpc3-5", num: "3.5", kind: "Princip", page: 24,
  img: "img/aktivace.jpg", w: 1300, h: 524,
  title: "Aktivace, propagace, pozorování",
  task: "Obvod y = (a·b) + c, uzel n = a·b. Vysvětli, proč vektor 110 odhalí poruchu n stuck-at-0.",
  steps: [
    { q: "Na jakou hodnotu musíš nastavit uzel, aby se aktivovala porucha stuck-at-0?", sym: "n", unit: "", ans: 1, tolAbs: 0, hint: "Dobrý a vadný obvod se musí lišit.",
      a: R`<p>Na opačnou, než na jaké vězí. Pro SA0 je potřeba 1, tedy a = b = 1.</p>` },
    { q: "Co se stane, když necháš a = b = 1, ale nastavíš c = 1?", opts: ["Porucha je aktivovaná, ale OR ji zakryje", "Porucha se neaktivuje", "Porucha se najde stejně", "Výstup bude neznámý (X)"], ans: 0,
      a: R`<p>Jednička je pro OR řídicí hodnota, takže y = 1 v dobrém i vadném obvodu. Vedlejší vstup musí mít neřídicí hodnotu.</p>` },
    { q: "Jakou neřídicí hodnotu potřebuje vedlejší vstup hradla AND nebo NAND?", sym: "v", unit: "", ans: 1, tolAbs: 0, hint: "Která hodnota AND neovlivní?",
      a: R`<p>1 pro AND a NAND, 0 pro OR a NOR.</p>` },
    { q: "Kde všude může tester rozdíl přečíst?", kw: ["vystup|scan"], hint: "Dvě místa, jedno je uvnitř čipu.",
      a: R`<p>Na primárním výstupu, nebo ve scan buňce.</p>` }
  ]
},
{
  id: "tpc3-6", num: "3.6", kind: "Testovací vektor", page: 102,
  title: "Vektor pro stuck-at-1",
  task: "Obvod y = (a + b)·c, uzel n = a + b. Najdi vektor, který odhalí n stuck-at-1.",
  given: ["y = (a + b)·c", "porucha n SA1"],
  steps: [
    { q: "Vstupy a, b pro aktivaci poruchy. Napiš dvě číslice.", kw: ["00"], hint: "n musí být správně 0.",
      a: R`<p>n = a + b má být 0, tedy a = 0, b = 0.</p>` },
    { q: "Vstup c pro propagaci", sym: "c", unit: "", ans: 1, tolAbs: 0, hint: "Vedlejší vstup hradla AND musí mít neřídicí hodnotu.",
      a: R`<p>c = 1. Vektor a b c = 001.</p>` },
    { q: "Výstup y dobrého obvodu", sym: "y", unit: "", ans: 0, tolAbs: 0, hint: "(0 + 0)·1", tex: R`y=(0+0)\cdot1=0`, why: "" },
    { q: "Výstup y_f obvodu s poruchou", sym: "y_f|yf", unit: "", ans: 1, tolAbs: 0, hint: "n je drženo v 1.", tex: R`y_f=1\cdot1=1`, why: "Výstupy se liší, test poruchu najde." }
  ]
},
{
  id: "tpc3-7", num: "3.7", kind: "Slučování poruch", page: 24,
  title: "Fault collapsing u hradel AND a NOR",
  task: "Dvouvstupové hradlo má poruchy SA0 a SA1 na a, b, y. Zmenši jejich seznam a najdi vektory, které pokryjí všechny.",
  steps: [
    { q: "Kolik stuck-at poruch má hradlo se třemi uzly?", sym: "N_f|Nf", unit: "", ans: 6, tolAbs: 0, hint: "Dvě na uzel.",
      tex: R`N_f=2n=2\cdot3=6`, why: "" },
    { q: "Kolik zástupců zbude u AND po sloučení ekvivalentních poruch?", sym: "N_e|Ne", unit: "", ans: 4, tolAbs: 0, hint: "a SA0, b SA0 a y SA0 dělají totéž.",
      tex: R`N_e=6-2=4`, why: "Zbudou: třída SA0, a SA1, b SA1, y SA1." },
    { q: "Kolik jich zbude, když využiješ i dominanci?", sym: "N_d|Nd", unit: "", ans: 3, tolAbs: 0, hint: "Každý test, který najde a SA1, najde i y SA1.",
      tex: R`N_d=4-1=3`, why: "Pokryjí je tři vektory: 11, 01, 10." },
    { q: "Které poruchy jsou ekvivalentní u hradla NOR?", opts: ["a SA1, b SA1, y SA0", "a SA0, b SA0, y SA0", "a SA1, b SA1, y SA1", "a SA0, b SA0, y SA1"], ans: 0,
      a: R`<p>Jednička na kterémkoli vstupu dá na výstupu 0.</p>` },
    { q: "Které tři vektory pokryjí všechny poruchy hradla NOR?", opts: ["00, 10, 01", "11, 10, 01", "00, 11, 01", "00, 11, 10"], ans: 0,
      a: R`<p>00 odhalí ekvivalentní třídu, 10 odhalí a SA0, 01 odhalí b SA0. Poslední dva zároveň odhalí y SA1.</p>` }
  ]
},
{
  id: "tpc3-8", num: "3.8", kind: "SCOAP", page: 27,
  title: "Míry testovatelnosti SCOAP",
  task: "Pro y = (a·b) + c s uzlem n = a·b spočítej řiditelnost a pozorovatelnost. Primární vstupy mají CC0 = CC1 = 1, výstup má CO = 0, každé hradlo přidá 1.",
  given: ["CC0 = CC1 = 1 pro a, b, c", "CO(y) = 0"],
  steps: [
    { q: "CC1(n)", sym: "CC1(n)|CC1n", unit: "", ans: 3, tolAbs: 0, hint: "Aby byl výstup AND 1, musí být 1 oba vstupy: sečti a přidej 1.", tex: R`CC1(n)=1+1+1=3`, why: "" },
    { q: "CC0(n)", sym: "CC0(n)|CC0n", unit: "", ans: 2, tolAbs: 0, hint: "Stačí jedna nula: vezmi minimum a přidej 1.", tex: R`CC0(n)=\min(1,1)+1=2`, why: "" },
    { q: "CC0(y)", sym: "CC0(y)|CC0y", unit: "", ans: 4, tolAbs: 0, hint: "OR dá 0, jen když jsou 0 oba vstupy.", tex: R`CC0(y)=CC0(n)+CC0(c)+1=2+1+1=4`, why: "" },
    { q: "CC1(y)", sym: "CC1(y)|CC1y", unit: "", ans: 2, tolAbs: 0, hint: "Stačí jedna jednička, lehčí je c.", tex: R`CC1(y)=\min(3,1)+1=2`, why: "" },
    { q: "CO(n)", sym: "CO(n)|COn", unit: "", ans: 2, tolAbs: 0, hint: "CO výstupu + nastavení c na neřídicí hodnotu + 1.", tex: R`CO(n)=CO(y)+CC0(c)+1=0+1+1=2`, why: "" },
    { q: "CO(a)", sym: "CO(a)|COa", unit: "", ans: 4, tolAbs: 0, hint: "Přes AND musí být b = 1.", tex: R`CO(a)=CO(n)+CC1(b)+1=2+1+1=4`, why: "Čím vyšší číslo, tím hůř. Řiditelnost se počítá od vstupů, pozorovatelnost od výstupů." }
  ]
},
{
  id: "tpc3-9", num: "3.9", kind: "Výpočet", page: 26,
  img: "img/path-delay.jpg", w: 1199, h: 465,
  title: "Path delay porucha",
  task: "Hradla na cestě mají zpoždění 0,30, 0,25, 0,35 a 0,20 ns, perioda hodin je 1,00 ns. Stihne cesta capture hranu?",
  given: ["t_1 = 0,30 ns; t_2 = 0,25 ns; t_3 = 0,35 ns; t_4 = 0,20 ns", "T_CLOCK = 1,00 ns"],
  steps: [
    { q: "Zpoždění celé cesty t_PATH", sym: "t_PATH|t", unit: "ns", ans: 1.1, hint: "Sečti všechna hradla.",
      tex: R`t_{PATH}=0{,}30+0{,}25+0{,}35+0{,}20=1{,}10\ \mathrm{ns}`, why: "" },
    { q: "O kolik cesta překročí periodu, Δt", sym: "Δt|dt", unit: "ns", ans: 0.1, hint: "t_PATH − T_CLOCK.",
      tex: R`\Delta t=1{,}10-1{,}00=0{,}10\ \mathrm{ns}`, why: "Žádné hradlo samo nevypadá podezřele, ale cesta nestihne." },
    { q: "Proč tuhle poruchu nenajde statický test?", opts: ["Čeká dost dlouho, logika je správně, jen pomalá", "Cesta není řiditelná", "Porucha se projeví jen v proudu", "Statický test neumí nastavit dva vstupy"], ans: 0,
      a: R`<p>Potřeba je at-speed test: launch spustí přechod, capture o jednu provozní periodu později zachytí výsledek.</p>` }
  ]
},
{
  id: "tpc3-10", num: "3.10", kind: "Výpočet", page: 102,
  title: "Pokrytí poruch a netestovatelné poruchy",
  task: "Z 2 000 modelovaných poruch jich test našel 1 900 a u 40 je dokázáno, že jsou netestovatelné. Jaké je pokrytí?",
  given: ["celkem 2 000", "N_d = 1 900 (detekované)", "N_t = 40 (netestovatelné)"],
  steps: [
    { q: "Celkové pokrytí FC", sym: "FC", unit: "%", ans: 95, tolAbs: 0.1, hint: "Detekované / všechny modelované.",
      tex: R`FC=\frac{N_d}{N_d+N_u+N_t}=\frac{1\,900}{2\,000}=95{,}0\ \%`, why: "" },
    { q: "Počet nedetekovaných poruch N_u", sym: "N_u|Nu", unit: "", ans: 60, tolAbs: 0, hint: "Zbytek po odečtení detekovaných a netestovatelných.",
      tex: R`N_u=2\,000-1\,900-40=60`, why: "Nedetekovanou může najít lepší vzor, netestovatelnost se musí dokázat." },
    { q: "Pokrytí testovatelných poruch FC_t", sym: "FC_t|FCt", unit: "%", ans: 96.94, tolAbs: 0.1, hint: "Ze jmenovatele vyhoď netestovatelné.",
      tex: R`FC_t=\frac{N_d}{N_d+N_u}=\frac{1\,900}{1\,960}=96{,}9\ \%`, why: "" }
  ],
  tk: [[R`FC=\frac{N_d}{N_d+N_u+N_t}`, "T"], [R`FC_t=\frac{N_d}{N_d+N_u}`, "T"]]
},
{
  id: "tpc3-11", num: "3.11", kind: "Schéma", page: 29,
  img: "img/scan-bunka.jpg", w: 1200, h: 323,
  title: "Scan buňka",
  task: "Vysvětli, co dělá multiplexer před klopným obvodem a co za něj platíš.",
  steps: [
    { q: "Co načte klopný obvod při SE = 1?", opts: ["Scan In, výstup předchozí buňky", "Funkční D z logiky", "Nic, hodiny stojí", "Hodnotu z primárního vstupu"], ans: 0,
      a: R`<p>SE = 1 je posuv (shift). SE = 0 načte funkční D: normální funkce, v testu capture.</p>` },
    { q: "Co určuje režim scan buňky?", opts: ["Scan Enable, hodiny běží pořád", "Zastavení hodin", "Reset klopných obvodů", "Primární vstupy"], ans: 0,
      a: R`<p>Režim určuje Scan Enable, ne zastavení hodin.</p>` },
    { q: "Co scan buňka stojí?", kw: ["zpozd|ploch"], hint: "Multiplexer je v každé funkční cestě.",
      a: R`<p>Přidá <b>zpoždění</b> do každé funkční cesty i <b>plochu</b>. Návrh proto musí znovu projít statickou časovou analýzou (STA).</p>` }
  ]
},
{
  id: "tpc3-12", num: "3.12", kind: "Výpočet", page: 102,
  img: "img/scan-retezec.jpg", w: 1300, h: 542,
  title: "Doba scan testu",
  task: "Čip má 24 000 klopných obvodů v 48 vyvážených řetězcích. Posouvá se na 100 MHz a vzorů je 2 000. Jak dlouho trvá posouvání a jak dlouho by trvalo s jediným řetězcem?",
  given: ["24 000 klopných obvodů", "48 řetězců", "F_shift = 100 MHz", "2 000 vzorů"],
  steps: [
    { q: "Délka jednoho řetězce L", sym: "L", unit: "", ans: 500, tolAbs: 0, hint: "Vyvážené řetězce jsou stejně dlouhé.", tex: R`L=\frac{24\,000}{48}=500`, why: "" },
    { q: "Čas posuvu na jeden vzor T_v", sym: "T_v|Tv", unit: "µs", ans: 5, hint: "Jeden takt posune řetězec o jednu pozici.", tex: R`T_v=\frac{L}{F_{shift}}=\frac{500}{100\cdot10^6}=5\ \mathrm{\mu s}`, why: "" },
    { q: "Celkový čas posouvání T", sym: "T", unit: "ms", ans: 10, hint: "Krát počet vzorů. Vysouvání odezvy se překrývá s nasouváním dalšího vzoru.", tex: R`T=2\,000\cdot5\ \mathrm{\mu s}=10\ \mathrm{ms}`, why: "" },
    { q: "Čas T_1 s jediným řetězcem", sym: "T_1|T1", unit: "ms", ans: 480, hint: "L = 24 000, tedy 240 µs na vzor.", tex: R`T_1=2\,000\cdot\frac{24\,000}{100\cdot10^6}=2\,000\cdot240\ \mathrm{\mu s}=0{,}48\ \mathrm{s}`, why: "48× víc." }
  ]
},
{
  id: "tpc3-13", num: "3.13", kind: "Výpočet", page: 30,
  title: "Proč mají být scan řetězce vyvážené",
  task: "10 000 klopných obvodů, posuv 50 MHz, 1 000 vzorů. Porovnej 100 vyvážených řetězců se 100 řetězci, z nichž nejdelší má 400 buněk.",
  given: ["10 000 klopných obvodů", "F_shift = 50 MHz", "1 000 vzorů"],
  steps: [
    { q: "Čas T_a se 100 vyváženými řetězci", sym: "T_a|Ta", unit: "ms", ans: 2, hint: "L = 100, čas na vzor L / F_shift.", tex: R`T_a=1\,000\cdot\frac{100}{50\cdot10^6}=1\,000\cdot2\ \mathrm{\mu s}=2\ \mathrm{ms}`, why: "" },
    { q: "Čas T_b, když má nejdelší řetězec 400 buněk", sym: "T_b|Tb", unit: "ms", ans: 8, hint: "Rozhoduje nejdelší řetězec.", tex: R`T_b=1\,000\cdot\frac{400}{50\cdot10^6}=1\,000\cdot8\ \mathrm{\mu s}=8\ \mathrm{ms}`, why: "Jeden špatně vyvážený řetězec test čtyřikrát prodlouží, kratší řetězce čekají." }
  ],
  tk: [[R`T\approx\frac{L_{max}}{F_{shift}}`, "T", "na jeden vzor"], [R`(N+1)\,L+N`, "+", "přesný počet taktů pro N vzorů"]]
},
{
  id: "tpc3-14", num: "3.14", kind: "Schéma", page: 34,
  img: "img/bsc.jpg", w: 1197, h: 344,
  title: "Boundary scan buňka",
  task: "Projdi režimy boundary scan buňky a vysvětli, proč má dva klopné obvody.",
  steps: [
    { q: "Co je na Data Out při Test Mode = 0?", opts: ["Přímo Data In", "Hodnota z update obvodu", "Hodnota z capture obvodu", "Sin z předchozí buňky"], ans: 0,
      a: R`<p>Normální provoz: Data In projde rovnou na Data Out. Test Mode = 1 pustí na výstup hodnotu z update obvodu.</p>` },
    { q: "Jak se buňka nastaví pro capture?", opts: ["ShiftDR = 0, hrana ClockDR", "ShiftDR = 1, hrany ClockDR", "Hrana UpdateDR", "Test Mode = 1"], ans: 0,
      a: R`<p>ShiftDR = 0 vybere Data In a ClockDR ho uloží. S ShiftDR = 1 se data posouvají řetězcem.</p>` },
    { q: "K čemu je druhý (update) klopný obvod?", kw: ["stabil|drzi|nemen|klid"], hint: "Co by se dělo na pinech při posuvu?",
      a: R`<p>Drží výstup <b>stabilní</b>, dokud není nasunutý celý vzor. S jedním klopným obvodem by na pinech při posuvu probíhala náhodná data.</p>` },
    { q: "Kolik buněk potřebuje obousměrný pin?", sym: "n", unit: "", ans: 3, tolAbs: 0, hint: "Data ven, data dovnitř a povolení budiče.",
      a: R`<p>Tři: výstupní data, vstupní data a control BSC pro EN třístavového budiče. Bez ní by dva čipy mohly budit stejný vodič proti sobě.</p>` }
  ]
},
{
  id: "tpc3-15", num: "3.15", kind: "Výpočet", page: 36,
  img: "img/jtag.jpg", w: 1164, h: 288,
  title: "JTAG řetězec a BYPASS",
  task: "Na desce jsou v JTAG řetězci tři čipy po 100 boundary buňkách. Testuješ jen jeden z nich. Kolik bitů posouváš a v jakém pořadí nahraješ instrukce pro test spojů?",
  given: ["3 čipy", "100 buněk na čip"],
  steps: [
    { q: "Délka řetězce n_0 bez BYPASS", sym: "n_0|n0", unit: "bitů", ans: 300, tolAbs: 0, hint: "Data jdou sériově přes všechny čipy.", tex: R`n_0=3\cdot100=300`, why: "" },
    { q: "Délka řetězce n_B s BYPASS na dvou čipech", sym: "n_B|nB", unit: "bitů", ans: 102, tolAbs: 0, hint: "BYPASS registr má jeden bit.", tex: R`n_B=100+1+1=102`, why: "" },
    { q: "Která instrukce testuje spoje mezi čipy na desce?", kw: ["extest"], hint: "Ven z čipu, ne dovnitř.",
      a: R`<p><b>EXTEST</b>: piny, pouzdra, pájené spoje a vodiče desky. INTEST testuje logiku uvnitř čipu.</p>` },
    { q: "Proč se před ní musí nahrát SAMPLE/PRELOAD?", opts: ["Aby piny nezačaly budit náhodný obsah registru", "Aby se resetoval TAP", "Aby se zkrátil řetězec", "Aby se přečetl IDCODE"], ans: 0,
      a: R`<p>Od nahrání EXTEST budí piny registr BSR. PRELOAD do něj předem připraví bezpečné hodnoty.</p>` }
  ]
},
{
  id: "tpc3-16", num: "3.16", kind: "Schéma", page: 38,
  img: "img/bist.jpg", w: 1083, h: 369,
  title: "Základní BIST",
  task: "Popiš čtyři bloky BIST, jejich realizaci a co říká výsledná signatura.",
  steps: [
    { q: "Čím se typicky realizuje generátor vzorů (TPG)?", kw: ["lfsr"], hint: "Posuvný registr s lineární zpětnou vazbou.",
      a: R`<p><b>LFSR</b>. Vzory jsou pseudonáhodné: stejný seed dá vždy stejnou posloupnost.</p>` },
    { q: "Čím se typicky realizuje analyzátor odezev (ORA)?", kw: ["misr"], hint: "Do LFSR se v každém taktu přixoruje odezva.",
      a: R`<p><b>MISR</b> zhustí odezvy do signatury. Zhuštění je ztrátové.</p>` },
    { q: "Signatura souhlasí. Co to znamená?", opts: ["Test nenašel rozdíl", "Obvod je zaručeně bez chyby", "Víme, kde je porucha", "Pokrytí je 100 %"], ans: 0,
      a: R`<p>Porucha mohla uniknout kvůli neúplnému pokrytí nebo aliasingu. Neshoda zase neříká, kde porucha je.</p>` },
    { q: "Kam patří nonconcurrent BIST, který běží, když je systém zapnutý, ale v klidu?", opts: ["On-line BIST", "Off-line BIST"], ans: 0,
      a: R`<p>Systém je zapnutý, jen zrovna nic nedělá, takže pořád on-line. Off-line BIST běží, když systém svou funkci nevykonává.</p>` }
  ]
},
{
  id: "tpc3-17", num: "3.17", kind: "Schéma", page: 38,
  img: "img/bist-centr-distr.jpg", w: 1197, h: 333,
  title: "Centralizovaný a distribuovaný BIST",
  task: "Porovnej obě architektury podle hardwaru, doby testu a diagnostiky.",
  steps: [
    { q: "Která architektura potřebuje méně hardwaru?", opts: ["Centralizovaná", "Distribuovaná"], ans: 0,
      a: R`<p>Jeden společný LFSR a MISR pro všechny CUT.</p>` },
    { q: "Která má kratší test a lepší diagnostiku?", opts: ["Centralizovaná", "Distribuovaná"], ans: 1,
      a: R`<p>Bloky běží paralelně a hned víš, který selhal.</p>` },
    { q: "Auto musí nastartovat rychle a při chybě říct, který blok selhal. Co zvolíš a na co si dáš pozor?",
      a: R`<p>Distribuovaný BIST: krátký start a potřeba diagnostiky. Pozor na spotřebu, když běží všechno najednou.</p>` }
  ]
},
{
  id: "tpc3-18", num: "3.18", kind: "Schéma", page: 40,
  img: "img/stumps.jpg", w: 1200, h: 341,
  title: "STUMPS: BIST nad scan řetězci",
  task: "Vysvětli průběh testu STUMPS a k čemu jsou phase shifter a output compactor.",
  steps: [
    { q: "V jakém pořadí test běží?", opts: ["Shift → capture → compact", "Capture → shift → compact", "Compact → shift → capture"], ans: 0,
      a: R`<p>LFSR naplní řetězce, funkční hodiny zachytí odezvu a při dalším posuvu tečou odezvy do MISR.</p>` },
    { q: "K čemu je phase shifter?", opts: ["Omezuje korelaci dat v sousedních řetězcích", "Zpožďuje hodiny MISR", "Slučuje výstupy řetězců", "Maskuje neznámé hodnoty X"], ans: 0,
      a: R`<p>Jsou to XOR hradla mezi LFSR a řetězci. Bez nich by sousední řetězce dostávaly téměř stejná, jen posunutá data.</p>` },
    { q: "Co přidává scan proti samotnému LFSR a MISR?",
      a: R`<p>Dostane vzory dovnitř sekvenční logiky. Samotný LFSR a MISR testují jen to, co je vidět na vstupech a výstupech bloku.</p>` }
  ]
},
{
  id: "tpc3-19", num: "3.19", kind: "Výpočet", page: 43,
  img: "img/mbist.jpg", w: 1167, h: 469,
  title: "Doba March testu a MBIST",
  task: "March C− je ↕(w0); ↑(r0, w1); ↑(r1, w0); ↓(r0, w1); ↓(r1, w0); ↕(r0). Jak dlouho trvá na paměti s 1 milionem adres při 100 MHz a proč se v MBIST používá komparátor?",
  given: ["1 000 000 adres", "f = 100 MHz, jedna operace za takt"],
  steps: [
    { q: "Počet operací k na jednu buňku", sym: "k", unit: "", ans: 10, tolAbs: 0, hint: "Sečti čtení a zápisy ve všech šesti prvcích.", tex: R`k=1+2+2+2+2+1=10`, why: "" },
    { q: "Doba testu T", sym: "T", unit: "s", ans: 0.1, hint: "Počet operací děleno kmitočtem.", tex: R`T=\frac{10\cdot10^6}{100\cdot10^6}=0{,}1\ \mathrm{s}`, why: "Doba roste lineárně s počtem buněk." },
    { q: "Proč se adresy procházejí oběma směry?", opts: ["Kvůli coupling poruchám: záleží na pořadí zápisu do agresora a oběti", "Aby se test zkrátil", "Kvůli obnovení obsahu paměti", "Aby se snížila spotřeba"], ans: 0,
      a: R`<p>Vzestupný průchod chytí jen část dvojic, sestupný doplní zbytek.</p>` },
    { q: "Proč má MBIST komparátor, a ne MISR?", kw: ["adres|alias"], hint: "Co přesně chceš o vadné buňce vědět?",
      a: R`<p>U paměti víš, co má být na každé <b>adrese</b>. Přímé porovnání nemá <b>aliasing</b> a rovnou dá vadnou adresu, podle které se paměť opraví záložními řádky.</p>` }
  ]
},
{
  id: "tpc3-20", num: "3.20", kind: "LFSR", page: 44,
  img: "img/lfsr.jpg", w: 1200, h: 434,
  title: "LFSR s polynomem x⁴ + x + 1",
  task: "Registr má bity q3 q2 q1 q0, zpětná vazba q1 ⊕ q0 jde do q3 a zbytek se posouvá doprava. Seed je 0001. Krokuj registr.",
  given: ["P(x) = x⁴ + x + 1", "seed 0001"],
  steps: [
    { q: "Stav po 1. taktu (čtyři bity)", kw: ["1000"], hint: "Vlevo napiš q1 ⊕ q0 = 0 ⊕ 1, zbytek opiš posunutý doprava.", tex: R`0001:\ q_1\oplus q_0=0\oplus1=1\;\Rightarrow\;1000`, why: "" },
    { q: "Stav po 2. taktu", kw: ["0100"], hint: "0 ⊕ 0 = 0.", tex: R`1000:\ 0\oplus0=0\;\Rightarrow\;0100`, why: "" },
    { q: "Stav po 3. taktu", kw: ["0010"], hint: "0 ⊕ 0 = 0.", tex: R`0100:\ 0\oplus0=0\;\Rightarrow\;0010`, why: "" },
    { q: "Stav po 4. taktu", kw: ["1001"], hint: "q1 = 1, q0 = 0.", tex: R`0010:\ 1\oplus0=1\;\Rightarrow\;1001`, why: "" },
    { q: "Perioda T registru (polynom je primitivní)", sym: "T", unit: "", ans: 15, tolAbs: 0, hint: "Nulový stav je vyloučený.", tex: R`T=2^n-1=2^4-1=15`, why: "Neprimitivní x⁴ + x³ + x² + x + 1 má ze stejného seedu periodu jen 5." },
    { q: "Který seed je zakázaný?", kw: ["0000|nul"], hint: "XOR nul je nula.", a: R`<p><b>0000</b>: registr by v nule zůstal navždy.</p>` }
  ]
},
{
  id: "tpc3-21", num: "3.21", kind: "LFSR", page: 102,
  title: "LFSR s polynomem x³ + x + 1",
  task: "LFSR má polynom x³ + x + 1 a seed 001 (q2 q1 q0). Vypiš posloupnost stavů a periodu.",
  given: ["P(x) = x³ + x + 1", "seed 001"],
  steps: [
    { q: "Které bity jdou do zpětné vazby?", opts: ["q1 a q0", "q2 a q0", "q2 a q1", "všechny tři"], ans: 0,
      a: R`<p>Nejvyšší exponent je délka registru. Odbočky jsou x¹ → q1 a 1 = x⁰ → q0, jejich XOR jde do q2.</p>` },
    { q: "Stav po 1. taktu (tři bity)", kw: ["100"], hint: "0 ⊕ 1 = 1 vlevo, zbytek posuň.", tex: R`001\to100`, why: "" },
    { q: "Stav po 3. taktu", kw: ["101"], hint: "Po 2. taktu je 010.", tex: R`001\to100\to010\to101`, why: "" },
    { q: "Stav po 5. taktu", kw: ["111"], hint: "Po 4. taktu je 110.", tex: R`101\to110\to111`, why: "" },
    { q: "Perioda T", sym: "T", unit: "", ans: 7, tolAbs: 0, hint: "Pokračuj až zpět k 001.", tex: R`001\to100\to010\to101\to110\to111\to011\to001,\quad T=7=2^3-1`, why: "Polynom je primitivní." }
  ],
  tk: [[R`T_{max}=2^n-1`, "T", "primitivní polynom a nenulový seed"]]
},
{
  id: "tpc3-22", num: "3.22", kind: "Výpočet", page: 45,
  title: "Kolik náhodných vzorů potřebuji",
  task: "Porucha má pravděpodobnost detekce jedním vzorem P_d = 0,01. S jakou pravděpodobností ji najde 100 vzorů? Kolik vzorů je potřeba pro 99 %? A kolik pro P_d = 0,005 a 99,9 %?",
  given: ["P_d = 0,01; N = 100", "C = 99 %", "P_d = 0,005; C = 99,9 %"],
  steps: [
    { q: "Pravděpodobnost detekce P po 100 vzorech", sym: "P", unit: "%", ans: 63.4, tolAbs: 0.3, hint: "1 − pravděpodobnost, že ji minou všechny.", tex: R`P=1-(1-P_d)^N=1-0{,}99^{100}=63{,}4\ \%`, why: "100 vzorů při 1 % není jistota." },
    { q: "Počet vzorů N_1 pro P_d = 0,01 a C = 99 %", sym: "N_1|N1", unit: "", ans: 459, tolAbs: 0, hint: "N ≥ ln(1 − C) / ln(1 − P_d), zaokrouhli nahoru.", tex: R`N_1\ge\frac{\ln0{,}01}{\ln0{,}99}=458{,}2\;\Rightarrow\;459`, why: "" },
    { q: "Počet vzorů N_2 pro P_d = 0,005 a C = 99,9 %", sym: "N_2|N2", unit: "", ans: 1379, tolAbs: 0, hint: "Stejný vztah, zaokrouhli nahoru.", tex: R`N_2\ge\frac{\ln0{,}001}{\ln0{,}995}=1\,378{,}1\;\Rightarrow\;1\,379`, why: "Platí pro konstantní P_d a nezávislé vzory." }
  ],
  tk: [[R`P=1-(1-P_d)^N`, "T"], [R`N\ge\frac{\ln(1-C)}{\ln(1-P_d)}`, "T", "zaokrouhlit nahoru"]]
},
{
  id: "tpc3-23", num: "3.23", kind: "MISR", page: 45,
  img: "img/misr.jpg", w: 1199, h: 642,
  title: "MISR krok za krokem",
  task: "MISR podle obrázku má počáteční stav 0000 (q3 q2 q1 q0). Odezvy jsou postupně 1011, 0110, 1100, 0101. Najdi signaturu.",
  given: ["S_0 = 0000", "Y = 1011, 0110, 1100, 0101"],
  steps: [
    { q: "Stav po 1. cyklu (čtyři bity)", kw: ["1011"], hint: "Posunutý stav XOR odezva.", tex: R`0000\oplus1011=1011`, why: "" },
    { q: "Stav po 2. cyklu", kw: ["0011"], hint: "Posun stavu 1011: vlevo q1 ⊕ q0 = 1 ⊕ 1 = 0, tedy 0101.", tex: R`0101\oplus0110=0011`, why: "" },
    { q: "Stav po 3. cyklu", kw: ["1101"], hint: "Posun stavu 0011 je 0001.", tex: R`0001\oplus1100=1101`, why: "" },
    { q: "Signatura po 4. cyklu", kw: ["1011"], hint: "Posun stavu 1101 je 1110.", tex: R`1110\oplus0101=1011`, why: "Jiné pořadí bitů, seed nebo odbočky dají jinou signaturu, proto musí model, RTL i dokumentace používat stejnou konvenci." }
  ]
},
{
  id: "tpc3-24", num: "3.24", kind: "MISR", page: 102,
  title: "Pozná MISR vadný obvod? Aliasing",
  task: "Stejný MISR (vlevo q1 ⊕ q0, zbytek se posouvá doprava, pak XOR s odezvou), počáteční stav 0000. Dobrý obvod dává odezvy 1100, 0011, 1010, vadný 1100, 0111, 1010.",
  given: ["dobrý: 1100, 0011, 1010", "vadný: 1100, 0111, 1010"],
  steps: [
    { q: "Dobrý obvod: stav po 2. cyklu", kw: ["0101"], hint: "Po 1. cyklu je 1100, jeho posun je 0110.", tex: R`0110\oplus0011=0101`, why: "" },
    { q: "Dobrý obvod: signatura po 3. cyklu", kw: ["0000"], hint: "Posun stavu 0101 je 1010.", tex: R`1010\oplus1010=0000`, why: "Nulová signatura je u MISR normální výsledek, zakázaný je jen nulový seed LFSR bez vstupů." },
    { q: "Vadný obvod: stav po 2. cyklu", kw: ["0001"], hint: "0110 XOR 0111.", tex: R`0110\oplus0111=0001`, why: "" },
    { q: "Vadný obvod: signatura po 3. cyklu", kw: ["0010"], hint: "Posun stavu 0001 je 1000.", tex: R`1000\oplus1010=0010`, why: "0010 ≠ 0000, výsledek je FAIL. Aliasing nenastal." },
    { q: "Přibližná pravděpodobnost aliasingu P_al u osmibitového MISR", sym: "P_al|Pal|P", unit: "%", ans: 0.390625, tolAbs: 0.01, hint: "Asi 2 na −m.", tex: R`P_{al}\approx2^{-8}=\frac{1}{256}=0{,}39\ \%`, why: "Idealizovaný odhad, ne obecná záruka. Proto se používají širší registry." }
  ],
  tk: [[R`P_{al}\approx2^{-m}`, "T"]]
},
{
  id: "tpc3-25", num: "3.25", kind: "Schéma", page: 47,
  img: "img/iddq-invertor.jpg", w: 1165, h: 440,
  title: "IDDQ: vada v invertoru",
  task: "Invertor má na vstupu 0. Vysvětli, proč se defekt projeví v proudu, a ne nutně na výstupu.",
  steps: [
    { q: "Který tranzistor invertoru vede při vstupu 0?", kw: ["pmos"], hint: "Výstup má být 1.", a: R`<p><b>PMOS</b>, NMOS je zavřený. V klidu vede vždy jen jedna polovina, proto je proud skoro nulový.</p>` },
    { q: "Co se stane, když defekt přemostí zavřený NMOS?", opts: ["Vznikne cesta VDD → GND, proud vzroste a výstup se může pořád číst jako 1", "Výstup bude vždy 0 a proud nulový", "Nic, tranzistor je zavřený", "Výstup bude plavat a držet starou hodnotu"], ans: 0,
      a: R`<p>Defekt může zvýšit proud i bez změny logické hodnoty. IDDQ proto najde vady, které logický test nevidí.</p>` },
    { q: "Kterou ze tří podmínek detekce (aktivace, propagace, pozorování na výstupu) IDDQ nepotřebuje řešit?", kw: ["propag"], hint: "„Výstupem“ je napájení.", a: R`<p><b>Propagaci</b> na výstup. Stačí defekt aktivovat, projeví se v napájecím proudu.</p>` },
    { q: "Při kterých hodnotách A, B teče proud můstkem mezi dvěma vodiči? Vyber všechny.", opts: ["00", "01", "10", "11"], ans: [1, 2],
      a: R`<p>Jen při opačných hodnotách. Při 00 a 11 mají oba vodiče podobný potenciál.</p>` }
  ]
},
{
  id: "tpc3-26", num: "3.26", kind: "Schéma", page: 48,
  img: "img/iddq-cas.jpg", w: 1199, h: 438,
  title: "Kdy měřit IDDQ",
  task: "Popiš časový průběh jednoho měření IDDQ a zdůvodni, proč se čeká.",
  steps: [
    { q: "Co by se stalo, kdybys měřil hned po změně vzoru?", opts: ["Přechodová špička by se vyhodnotila jako porucha", "Proud by byl nulový", "Defekt by se neaktivoval", "Nic, proud je pořád stejný"], ans: 0,
      a: R`<p>Po změně vzoru se nabíjejí kapacity a proud udělá špičku. Měřit se smí až po ustálení.</p>` },
    { q: "V jakém stavu jsou hodiny při ustálení a měření?", kw: ["stoj|zastav|vypnut"], hint: "Nic se nesmí přepínat.", a: R`<p>Hodiny <b>stojí</b>. Zastavení hodin samo ale nemusí zastavit všechny zdroje aktivity, třeba interní oscilátor.</p>` },
    { q: "Proč se neměří IDDQ u každého vzoru?", a: R`<p>Ustálení a počet vzorů určují cenu testu, proto se měří jen vybrané vzory.</p>` }
  ]
},
{
  id: "tpc3-27", num: "3.27", kind: "Výpočet", page: 49,
  img: "img/iddq-profil.jpg", w: 1167, h: 564,
  title: "Proudový profil a ΔIDDQ",
  task: "V grafu je IDDQ referenčního a sledovaného kusu pro vzory V1 až V8. Absolutní limit je 50 µA. Je sledovaný kus dobrý?",
  given: ["I_limit = 50 µA", "V4: 22 µA, V5: 44 µA (sledovaný kus)"],
  steps: [
    { q: "Projde sledovaný kus absolutním limitem?", opts: ["Ano", "Ne"], ans: 0, a: R`<p>Nejvyšší hodnota je 44 µA, pod limitem 50 µA.</p>` },
    { q: "Rozdíl ΔI mezi V5 a V4 u sledovaného kusu", sym: "ΔI|dI", unit: "µA", ans: 22, tolAbs: 1, hint: "I(V5) − I(V4).", tex: R`\Delta I=44-22=22\ \mathrm{\mu A}`, why: "Mezi ostatními vzory se proud mění jen o jednotky µA." },
    { q: "Co znamená, že je celý profil kusu posunutý asi o 8 µA nad referencí?", opts: ["Jen vyšší pozadí, kus může být v pořádku", "Kus je určitě vadný", "Je špatně zvolený limit", "Vzory neaktivují žádný defekt"], ans: 0,
      a: R`<p>Společný posun znamená jen vyšší pozadí. Podezřelá je lokální odchylka u jednoho vzoru: právě V5 aktivuje defekt.</p>` }
  ]
},
{
  id: "tpc3-28", num: "3.28", kind: "Výpočet", page: 103,
  title: "ΔIDDQ ze čtyř vzorů",
  task: "IDDQ pro vzory V1 až V4 je 8, 9, 31 a 9 µA, absolutní limit je 40 µA. Je kus dobrý?",
  given: ["I = 8; 9; 31; 9 µA", "I_limit = 40 µA"],
  steps: [
    { q: "Největší rozdíl ΔI mezi sousedními vzory", sym: "ΔI|dI", unit: "µA", ans: 22, tolAbs: 0.1, hint: "Porovnej V3 s V2 a V4.", tex: R`\Delta I=31-9=22\ \mathrm{\mu A}`, why: "Ostatní rozdíly jsou nejvýš 1 µA." },
    { q: "Jak kus ohodnotíš?", opts: ["Absolutním limitem projde, ale je podezřelý", "Je dobrý, žádná hodnota nepřekročila limit", "Neprošel absolutním limitem"], ans: 0,
      a: R`<p>Vzor V3 pravděpodobně aktivuje defekt. I ΔIDDQ ale potřebuje charakterizaci, protože i bezporuchový proud se mezi vzory trochu mění.</p>` }
  ],
  tk: [[R`I_{total}=I_{background}+I_{defect}`, "T"]]
}
].map(function (m) { m.src = "Vysvětlené přednášky"; return m; }));
})();
