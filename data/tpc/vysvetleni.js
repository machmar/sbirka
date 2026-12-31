/* Vysvětlení pro režim Pochopit: ke každému schématu a grafu z podkladů. Spojuje se s příkladem přes id = num.
   Souřadnice částí jsou v % šířky a výšky obrázku. */
(function () {
const R = String.raw;
window.NAI_EX = [

/* ---------- 1 a 2 ---------- */
{ id: "1.1",
  idea: R`Test je řízený experiment: známý podnět, změřená odezva, porovnání s očekáváním, PASS nebo FAIL.`,
  parts: {
    GEN: { b: [3, 42, 17, 27], c: "o", t: "generátor" }, STIM: { a: [[20, 55.5], [28, 55.5]], c: "o", t: "podnět" },
    DUT: { b: [28.3, 42, 16, 27], c: "b", t: "DUT" }, COND: { b: [23, 23, 27, 9], c: "p", t: "podmínky" },
    RESP: { a: [[44.5, 55.5], [52.5, 55.5]], c: "g", t: "odezva" }, CMP: { b: [52.5, 42, 19, 27], c: "t", t: "porovnání" },
    LIM: { b: [52, 83, 20, 9], c: "p", t: "mez" }, OUT: { b: [81, 36, 16, 40], c: "r", t: "PASS / FAIL" }
  },
  steps: [
    { t: "Podnět a testovaný čip", h: ["GEN", "STIM", "DUT", "COND"], x: R`<p>Generátor pošle do čipu známý podnět (<b>stimulus</b>). Čip má při tom dané podmínky: napájení, teplotu a zátěž. Bez nich výsledek nic neznamená.</p>` },
    { t: "Odezva a porovnání", h: ["RESP", "CMP", "LIM"], x: R`<p>Přečte se odezva (<b>response</b>) a porovná se s očekávanou hodnotou a mezí (<b>evaluation</b>).</p>` },
    { t: "Výsledek", h: ["OUT"], x: R`<p>PASS znamená jen „splnil zvolené podmínky“. FAIL slouží k vyřazení a k diagnostice: kde a proč to selhalo.</p>`,
      m: R`Defekt může v čipu být a přitom se vůbec neprojevit. Test musí vytvořit podmínky, za kterých se projeví.` }
  ],
  res: R`podnět → DUT → odezva → porovnání s mezí → PASS / FAIL` },

{ id: "1.8",
  idea: R`Míra poruchovosti v čase má tvar vany: nejdřív umřou slabé kusy, pak je dlouho klid, nakonec přijde stárnutí.`,
  parts: {
    E: { b: [17, 1, 9.5, 87], c: "r", t: "počáteční" }, N: { b: [26.5, 1, 36, 87], c: "g", t: "náhodné" }, W: { b: [62.7, 1, 9.5, 87], c: "o", t: "opotřebení" },
    LIFE: { a: [[22, 37], [66.5, 37]], c: "t", t: "provozní životnost" }, TAKE: { n: [22.2, 84], c: "b", t: "převzetí zákazníkem" }
  },
  steps: [
    { t: "Počáteční poruchy", h: ["E"], x: R`<p>Umírají slabé kusy a výrobní vady, míra poruchovosti <b>klesá</b>. <b>Screening</b> má tímto obdobím čip provést ještě v továrně, typicky burn-inem (vyšší teplota a napětí).</p>` },
    { t: "Náhodné poruchy", h: ["N"], x: R`<p>Užitná životnost. Míra poruchovosti je přibližně <b>konstantní</b>.</p>` },
    { t: "Poruchy z opotřebení", h: ["W"], x: R`<p>Kumuluje se stárnutí a míra poruchovosti <b>roste</b>.</p>` },
    { t: "Kvalita a spolehlivost", h: ["TAKE", "LIFE"], x: R`<p><b>Kvalita při expedici</b> je stav při převzetí, výrobní test ji řídí přímo (výtěžnost, DPPM). <b>Spolehlivost</b> je chování během provozní životnosti a samotný test na ni nestačí.</p>`,
      w: R`Meze životnosti se musí pro produkt definovat, na slidu je jako příklad 0,1 % poruch z opotřebení.` }
  ],
  res: R`klesá → konstantní → roste` },

{ id: "2.1",
  idea: R`Milník je rozhodnutí podložené důkazy, ne datum v kalendáři.`,
  parts: {
    SPEC: { b: [1, 4, 31, 33], c: "b", t: "zadání a architektura" }, FRZ: { b: [36.5, 4, 11, 33], c: "p", t: "zmrazení" }, TO: { b: [54, 4, 10, 33], c: "r", t: "tape-out" },
    SI: { b: [71.5, 4, 27, 33], c: "g", t: "křemík a uvolnění" }, IN: { b: [5.3, 59, 19.7, 38], c: "b", t: "vstup" }, EV: { b: [28.3, 59, 19.8, 38], c: "t", t: "důkazy" },
    DEC: { b: [51.2, 59, 19.8, 38], c: "o", t: "rozhodnutí" }, OPEN: { b: [74, 59, 19.8, 38], c: "r", t: "úkoly" }
  },
  steps: [
    { t: "Pořadí bran", h: ["SPEC", "FRZ", "TO", "SI"], x: R`<p>Požadavky → architektura → zmrazení návrhu → tape-out → křemík → uvolnění.</p>`, w: R`Po tape-outu je změna velmi drahá. DFT, testovací režimy a odhad pokrytí musí být hotové předtím.` },
    { t: "Co se řeší u každé brány", h: ["IN", "EV", "DEC", "OPEN"], x: R`<ol><li>Vstupní kritéria: je hotová požadovaná práce?</li><li>Důkazy: výsledky verifikace a měření.</li><li>Rozhodnutí: schválit, schválit s podmínkou, nebo zastavit.</li><li>Otevřené úkoly: každý má odpovědnou osobu a termín.</li></ol>` }
  ],
  res: R`6 bran, u každé 4 věci: vstupní kritéria, důkazy, rozhodnutí, otevřené úkoly` },

/* ---------- 3 ---------- */
{ id: "3.1",
  idea: R`S rozsahem DFT klesá cena testu a roste cena implementace. Hledá se minimum součtu, ne maximum DFT.`,
  parts: {
    TEST: { b: [13, 12, 21, 20], c: "t", t: "cena testu klesá" }, IMPL: { b: [62, 8, 20.5, 46], c: "r", t: "cena DFT roste" },
    SUM: { b: [13, 38, 21, 18], c: "o", t: "součet" }, OPT: { n: [50.7, 59.5], c: "g", t: "optimum" }
  },
  steps: [
    { t: "Dvě protichůdné křivky", h: ["TEST", "IMPL"], x: R`<p>Vývoj a provedení testu je s DFT levnější: jednodušší ATPG, kratší test, menší paměť testeru. Implementace naopak přidá plochu, piny, zpoždění a práci na návrhu.</p>` },
    { t: "Minimum součtu", h: ["SUM", "OPT"], x: R`<p>Celkové náklady mají minimum někde uprostřed.</p>`, m: R`Cílem není maximum DFT, ale nejnižší celková cena při požadovaném pokrytí a kvalitě.` },
    { t: "Porovnání variant v číslech", h: ["SUM"], x: R`<p>Varianty porovnávej vždy pro stejný objem výroby $N$. Fixní náklady se u velké série rozpočítají, rozhoduje cena kusu.</p>`,
      g: [R`C=C_{fix}+N\,C_{kus}`], eq: [R`N=0{,}2\text{ mil.: }2{,}3\text{ vs. }2{,}7\text{ mil. USD}`, R`N=5\text{ mil.: }9{,}5\text{ vs. }7{,}5\text{ mil. USD}`] },
    { t: "Zlom", h: ["OPT"], x: R`<p>Dodatečný fixní náklad se vydělí úsporou na kus.</p>`, eq: [R`N_z=\frac{0{,}5\text{ mil.}}{0{,}50}=1\text{ mil. kusů}`], r: R`Pod $1$ mil. kusů DFT prodělává, nad ním vydělává.` }
  ],
  res: R`$2{,}3$; $2{,}7$; $9{,}5$; $7{,}5$ mil. USD, zlom $1$ mil. kusů`,
  tk: [[R`C=C_{implementace}+C_{vývoj}+N\,C_{kus}`, "T"]] },

{ id: "3.2",
  idea: R`Control point uzel řídí, observation point ho jen zpřístupní. V normálním režimu se obvod musí chovat jako předtím.`,
  parts: {
    A: { b: [5, 14, 33, 20], c: "s", t: "a) původní" }, NOR: { b: [65, 14, 10.5, 15.5], c: "r", t: "0-injekce" }, CPB: { b: [51, 33, 13, 6], c: "o", t: "CP" }, OP: { b: [79, 10, 16, 8], c: "g", t: "OP" },
    C: { b: [14.5, 58, 20.5, 30], c: "p", t: "0/1-injekce" }, CPC: { b: [1, 75, 12, 11], c: "o", t: "CP1, CP2" }, MUX: { b: [79.3, 62.5, 7.2, 21], c: "b", t: "MUX" }, CPD: { b: [68, 74, 11, 22], c: "o", t: "CP1, CP2 (výběr)" }
  },
  steps: [
    { t: "Zapojení b): jen nula a odbočka OP", h: ["A", "NOR", "CPB", "OP"], x: R`<p>NOR dostane další vstup CP. Pro CP = 0 platí G* = G, pro CP = 1 je G* = 0. OP je jen drát ven, zlepší pozorovatelnost.</p>` },
    { t: "Která hodnota jde vnutit", h: ["NOR", "CPB"], x: R`<p>Rozhoduje hodnota, která „přebije“ ostatní vstupy hradla.</p><table><tr><th>Hradlo</th><th>CP v testu</th><th>Vnutí</th><th>CP normálně</th></tr><tr><td>AND</td><td>0</td><td>0</td><td>1</td></tr><tr><td>NOR</td><td>1</td><td>0</td><td>0</td></tr><tr><td>OR</td><td>1</td><td>1</td><td>0</td></tr><tr><td>NAND</td><td>0</td><td>1</td><td>1</td></tr></table>`, m: R`AND a NOR umí vnutit nulu, OR a NAND jedničku.` },
    { t: "Zapojení c) a d): nula i jednička", h: ["C", "CPC", "MUX", "CPD"], x: R`<p>c) Za NOR s CP1 je OR s CP2: 00 = normální funkce, 10 = nula, CP2 = 1 dá jedničku. d) Multiplexer vybírá mezi původním G a hodnotou CP1, CP2 je výběrový vstup.</p>`, w: R`Cena: plocha, zpoždění hradla v cestě a piny.` }
  ],
  res: R`CP = řiditelnost, OP = pozorovatelnost` },

{ id: "3.3",
  idea: R`Piny šetříš časem (body se obsluhují postupně), čas u dlouhého čítače šetříš rozdělením na kratší části.`,
  parts: {
    R1A: { b: [42.5, 12.5, 10.5, 16], c: "s", t: "R1" }, R2A: { b: [69.5, 12.5, 10.5, 16], c: "s", t: "R2" }, INH: { b: [17, 57, 13, 38], c: "o", t: "inhibit" }, TST: { b: [28, 51, 17, 47], c: "r", t: "test data, test clock" },
    OP: { a: [[55.7, 71], [55.7, 85]], c: "g", t: "OP" }, CP2: { b: [50, 50, 22, 18], c: "p", t: "CP pro R2" }
  },
  steps: [
    { t: "Sdílení pinů", h: [], x: R`<p>Multiplexer s $n$ adresovými bity vybere z $2^n$ odboček jednu na společný výstup Z. Pro řízení bodů slouží demultiplexer se záchytnými prvky, které hodnotu CP podrží.</p>`, g: [R`P=n+1`], eq: [R`2^n=16\Rightarrow n=4,\quad P=5`] },
    { t: "Dlouhý čítač", h: ["R1A", "R2A"], x: R`<p>R1 a R2 tvoří jeden registr R. Test musí projít všechny stavy.</p>`, eq: [R`2^{16}=65\,536\text{ taktů}`] },
    { t: "Rozdělení hradly", h: ["INH", "TST", "CP2", "OP"], x: R`<p>Signály <b>inhibit</b> odpojí R1 od obvodu C, <b>test data</b> a <b>test clock</b> přivedou vlastní data a hodiny. OP sleduje mezistav a další CP budí vstup R2.</p>`, eq: [R`2\cdot2^8=512\text{ taktů}`], r: R`$128\times$ kratší test` }
  ],
  res: R`$5$ pinů; $65\,536$ → $512$ taktů` },

{ id: "3.4",
  idea: R`Multiplexery na hranici oddělí bloky, takže se exponenty nesčítají přes celý obvod.`,
  parts: {
    ORIG: { b: [32, 8, 41, 26], c: "s", t: "původní obvod" }, C1: { b: [6, 55, 14, 22], c: "b", t: "C1" }, C2: { b: [49, 55, 14, 22], c: "g", t: "C2" },
    MD: { b: [35.2, 52, 9, 12.5], c: "r", t: "MUX D / A'" }, ME: { b: [35.2, 67, 9, 12], c: "p", t: "MUX E / C'" }, MF: { b: [6, 82.5, 14, 7], c: "r", t: "MUX F'" }, MG: { b: [49, 82.5, 14.3, 7], c: "p", t: "MUX G'" },
    TAB: { b: [71, 66, 26.5, 18], c: "o", t: "režimy" }
  },
  steps: [
    { t: "Bez rozdělení", h: ["ORIG"], x: R`<p>C1 a C2 jsou propojené sběrnicemi D ($p$ signálů) a E ($q$ signálů). Test jednoho bloku závisí na druhém, takže se zkouší všechny kombinace vstupů celku.</p>`, eq: [R`N_0=2^{m+n+s}=2^{24}\approx16{,}8\cdot10^6`] },
    { t: "Test C1", h: ["C1", "ME", "MG"], x: R`<p>T2 = 1: místo E dostane C1 vzor C′ z pinů a jeho výstup D je vidět na G′. Řídíš $m$, $s$ a $q$ bitů.</p>`, eq: [R`N_1=2^{m+s+q}=2^{17}=131\,072`] },
    { t: "Test C2 a součet", h: ["C2", "MD", "MF"], x: R`<p>T1 = 1: místo D dostane C2 vzor A′ z pinů a jeho výstup E je vidět na F′. Řídíš $n$, $s$ a $p$ bitů.</p>`, eq: [R`N_r=2^{17}+2^{17}=262\,144`], r: R`$64\times$ méně vektorů` },
    { t: "Režimy", h: ["TAB"], x: R`<p>00 = normální funkce, 01 = test C1, 10 = test C2.</p>` }
  ],
  res: R`$16\,777\,216$ → $262\,144$ vektorů` },

{ id: "3.5",
  idea: R`Aby se porucha našla, musí se aktivovat, propagovat a pozorovat. Nejdůležitější princip celého předmětu.`,
  parts: {
    IN: { b: [3, 28, 10, 24], c: "b", t: "a = b = 1" }, AND: { b: [26, 26, 13, 29], c: "b", t: "AND" }, N: { n: [44, 40.5], c: "r", t: "n SA0" },
    C: { b: [3, 62, 6, 9], c: "g", t: "c = 0" }, OR: { b: [61.7, 34, 12.7, 29], c: "g", t: "OR" }, OUT: { b: [84, 42, 11, 13], c: "o", t: "y se liší" }
  },
  steps: [
    { t: "Aktivace", h: ["IN", "AND", "N"], x: R`<p>Uzel nastav na opačnou hodnotu, než na jaké vězí. Pro n SA0 je potřeba n = 1, tedy a = b = 1.</p>` },
    { t: "Propagace", h: ["C", "OR"], x: R`<p>Vedlejší vstupy hradel na cestě musí mít <b>neřídicí</b> hodnotu: 1 pro AND a NAND, 0 pro OR a NOR. Tady c = 0.</p>`, w: R`Při c = 1 dá OR jedničku v obou případech a porucha zůstane skrytá, i když je aktivovaná.` },
    { t: "Pozorování", h: ["OUT"], x: R`<p>Rozdíl musí dorazit na primární výstup nebo do scan buňky. Dobrý obvod dá y = 1, vadný y = 0.</p>`, r: R`Vektor a b c = 110` }
  ],
  res: R`aktivace → propagace → pozorování` },

{ id: "3.9",
  idea: R`Žádné hradlo není samo pomalé, ale součet zpoždění celé cesty překročí periodu hodin.`,
  parts: {
    G: { b: [9, 2, 52, 16], c: "b", t: "cesta" }, L: { a: [[27.2, 97], [27.2, 30]], c: "g", t: "launch" }, CAP: { a: [[78.4, 97], [78.4, 30]], c: "r", t: "capture" },
    STEP: { b: [28, 40, 34, 40], c: "o", t: "přechod jde cestou" }, LATE: { n: [78.4, 89], c: "r", t: "stále 0" }
  },
  steps: [
    { t: "Zpoždění cesty", h: ["G", "L", "STEP"], x: R`<p><b>Launch</b> je hrana, která spustí přechod. Ten prochází hradly a zpoždění se sčítají.</p>`, g: [R`t_{PATH}=t_1+t_2+t_3+t_4`], eq: [R`t_{PATH}=0{,}30+0{,}25+0{,}35+0{,}20=1{,}10\,\text{ns}`] },
    { t: "Capture nestihne", h: ["CAP", "LATE"], x: R`<p><b>Capture</b> přijde o jednu provozní periodu později a zachytí starou hodnotu.</p>`, g: [R`t_{PATH}>T_{CLOCK}\Rightarrow\text{porucha}`], eq: [R`1{,}10-1{,}00=0{,}10\,\text{ns}`] },
    { t: "Jak ji najít", h: ["L", "CAP"], x: R`<p>Statický test čeká dost dlouho, takže ji nenajde. Potřeba je at-speed test se dvěma vektory, vedlejší vstupy musí cestu senzitizovat.</p>`, m: R`Transition delay je jeden pomalý uzel, path delay součet celé cesty.` }
  ],
  res: R`$t_{PATH}=1{,}10$ ns, chybí $0{,}10$ ns`,
  tk: [[R`t_1+t_2+\dots>T_{CLOCK}`, "T"]] },

{ id: "3.11",
  idea: R`Multiplexer před klopným obvodem vybírá mezi funkčním D a výstupem předchozí buňky.`,
  parts: {
    D: { a: [[13.5, 32.5], [21.7, 32.5]], c: "b", t: "funkční D" }, SI: { a: [[13.5, 51], [21.7, 51]], c: "o", t: "Scan In" }, MUX: { b: [21.7, 26, 9, 34], c: "g", t: "MUX" },
    FF: { b: [38.7, 29, 12.3, 27], c: "p", t: "D-FF" }, SE: { a: [[26.3, 82], [26.3, 57]], c: "r", t: "Scan Enable" }, DET: { b: [64, 24, 34, 68], c: "s", t: "zapojení z hradel" }
  },
  steps: [
    { t: "SE = 1: posuv", h: ["SI", "MUX", "FF", "SE"], x: R`<p>Klopný obvod načte Scan In, tedy výstup předchozí buňky. Buňky tvoří posuvný registr.</p>` },
    { t: "SE = 0: normální funkce nebo capture", h: ["D", "MUX", "FF", "SE"], x: R`<p>Klopný obvod načte funkční D z logiky.</p>`, m: R`Režim určuje Scan Enable, ne zastavení hodin. Hodiny běží pořád.` },
    { t: "Cena", h: ["MUX", "DET"], x: R`<p>Multiplexer je v každé funkční cestě, přidává zpoždění i plochu. Návrh musí znovu projít statickou časovou analýzou (STA).</p>` }
  ],
  res: R`SE = 1 posouvá, SE = 0 zachytí` },

{ id: "3.12",
  idea: R`Stav všech klopných obvodů se nasune a vysune posuvným registrem, takže sekvenční problém se změní na kombinační.`,
  parts: {
    LOG: { b: [18.3, 17.5, 63.2, 17], c: "s", t: "kombinační logika" }, B: { b: [18.3, 54, 63.2, 17], c: "b", t: "scan buňky" }, SH: { a: [[9.5, 62.5], [91, 62.5]], c: "o", t: "posuv SI → SO" },
    D: { a: [[22, 34], [22, 54]], c: "g", t: "capture D" }, Q: { a: [[30.4, 54], [30.4, 34]], c: "p", t: "pseudo-PI" }, SE: { b: [6, 77, 64, 7], c: "r", t: "SE" }
  },
  steps: [
    { t: "Délka řetězce", h: ["B", "SH"], x: R`<p>Jeden takt posune obsah o jednu pozici, řetězec délky $L$ potřebuje $L$ taktů. Bit pro poslední buňku se posílá první.</p>`, eq: [R`L=\frac{24\,000}{48}=500`] },
    { t: "Jeden scan test", h: ["SH", "D", "Q", "SE"], x: R`<ol><li><b>Shift-in</b>: SE = 1, $L$ taktů.</li><li><b>Capture</b>: SE = 0, jedna aktivní hrana.</li><li><b>Shift-out</b>: SE = 1, vysouvá se odezva a zároveň se nasouvá další vzor.</li></ol><p><img src="../data/tpc/img/scan-casovani.jpg" alt="Časování scan testu: shift-in, capture, shift-out" style="max-width:100%;background:#fff"></p>`, eq: [R`T_v=\frac{500}{100\,\text{MHz}}=5\,\text{µs}`] },
    { t: "Celková doba", h: ["SH"], x: R`<p>Rozhoduje nejdelší řetězec, proto mají být řetězce vyvážené.</p>`, eq: [R`T=2\,000\cdot5\,\text{µs}=10\,\text{ms}`, R`T_1=2\,000\cdot240\,\text{µs}=0{,}48\,\text{s}`] },
    { t: "Co tím získá ATPG", h: ["LOG", "D", "Q"], x: R`<p>Výstupy scan buněk jsou pro logiku další vstupy (pseudo-PI), vstupy buněk další výstupy (pseudo-PO). Hledá se jeden vektor místo sekvence.</p>` }
  ],
  res: R`$L=500$, $5$ µs na vzor, $10$ ms celkem, s jedním řetězcem $0{,}48$ s`,
  tk: [[R`T\approx\frac{L_{max}}{F_{shift}}`, "T", "na jeden vzor"]] },

{ id: "3.14",
  idea: R`Boundary scan dělá na pinech totéž co scan uvnitř: jeden klopný obvod posouvá, druhý drží klidný výstup.`,
  parts: {
    M1: { b: [17.5, 28, 11, 30], c: "b", t: "vstupní MUX" }, CAP: { b: [34.5, 29, 13, 28.5], c: "o", t: "capture / shift" }, UPD: { b: [55, 29, 12.5, 28.5], c: "g", t: "update" }, M2: { b: [74, 24.5, 11, 30], c: "p", t: "výstupní MUX" },
    THRU: { a: [[8, 18], [69.7, 18], [69.7, 30], [74, 30]], c: "s", t: "normální cesta" }, SER: { a: [[8, 50], [17.5, 50]], c: "r", t: "Sin" }, SOUT: { a: [[50, 42], [50, 85], [97, 85]], c: "r", t: "Sout" }
  },
  steps: [
    { t: "Normální provoz", h: ["THRU", "M2"], x: R`<p>Test Mode = 0: Data In projde rovnou na Data Out.</p>` },
    { t: "Capture a shift", h: ["M1", "CAP", "SER", "SOUT"], x: R`<p>ShiftDR = 0 a hrana ClockDR: buňka uloží Data In. ShiftDR = 1: data se posouvají řetězcem ze Sin na Sout.</p>` },
    { t: "Update a řízení pinu", h: ["UPD", "M2"], x: R`<p>Hrana UpdateDR přepíše nasunutou hodnotu na stabilní výstup. Test Mode = 1 ji pustí na pin.</p>`, m: R`S jedním klopným obvodem by při každém posuvu na pinech probíhala náhodná data.` },
    { t: "Obousměrný pin", h: [], x: R`<p>Potřebuje tři buňky: pro výstupní data, pro vstupní data a control BSC, která ovládá EN třístavového budiče.</p>`, w: R`Bez řízení EN by dva čipy mohly budit stejný vodič proti sobě a zkratovat se.` }
  ],
  res: R`2 multiplexery, 2 klopné obvody; signály ShiftDR, ClockDR, UpdateDR, Test Mode` },

{ id: "3.15",
  idea: R`Data jdou čipy sériově, řízení paralelně. Čip, který test nezajímá, zabere s BYPASS jediný bit.`,
  parts: {
    DATA: { a: [[7, 24], [93, 24]], c: "r", t: "TDI → TDO sériově" }, CTL: { b: [1, 65, 79, 31], c: "t", t: "TCK a TMS paralelně" },
    IC1: { b: [12.8, 6, 16.8, 36], c: "b", t: "IC 1" }, IC2: { b: [37.8, 6, 16.8, 36], c: "o", t: "IC 2" }, IC3: { b: [62.8, 6, 16.8, 36], c: "g", t: "IC 3" }
  },
  steps: [
    { t: "Sériová data", h: ["DATA", "IC1", "IC2", "IC3"], x: R`<p>TDO jednoho čipu vede na TDI dalšího. Bez BYPASS posouváš boundary registry všech čipů.</p>`, eq: [R`n_0=3\cdot100=300\text{ bitů}`] },
    { t: "BYPASS", h: ["IC1", "IC3"], x: R`<p>Každý čip může mít jinou instrukci. Čipy s BYPASS zapojí jednobitový registr. V obrázku jsou jako příklad zvýrazněné IC 1 a IC 3.</p>`, eq: [R`n_B=100+1+1=102\text{ bitů}`] },
    { t: "Paralelní řízení", h: ["CTL"], x: R`<p>TCK a TMS jdou ke všem paralelně, takže všechny čipy jsou stále ve stejném stavu automatu TAP.</p>`, m: R`Nejdřív instrukce, pak data: Update-IR vybere registr, další průchod větví DR přenese data.` },
    { t: "Test spojů na desce", h: ["DATA", "IC1", "IC2"], x: R`<ol><li>Reset: pět taktů s TMS = 1.</li><li>Do IR SAMPLE/PRELOAD.</li><li>Do BSR vzor a Update-DR.</li><li>Do IR EXTEST, piny začne budit BSR.</li><li>Capture-DR v přijímacím čipu.</li><li>Shift-DR, vysunout a porovnat.</li></ol>`, w: R`Bez PRELOAD by EXTEST vyslal na piny náhodný obsah registru.` }
  ],
  res: R`$300$ bitů bez BYPASS, $102$ s BYPASS` },

{ id: "3.16",
  idea: R`BIST přesune tester dovnitř čipu: vzory vznikají i vyhodnocují se na čipu, ven jde jen start a výsledek.`,
  parts: {
    TPG: { b: [1.7, 5, 24, 36], c: "o", t: "LFSR" }, CUT: { b: [36.5, 5, 24, 36], c: "b", t: "testovaný obvod" }, ORA: { b: [73.5, 5, 24, 36], c: "g", t: "MISR" }, CTL: { b: [36.5, 69, 24, 27], c: "r", t: "řadič" }
  },
  steps: [
    { t: "Generátor vzorů", h: ["TPG", "CUT"], x: R`<p>TPG je typicky LFSR. Vypadá jako náhodný generátor, ale stejný seed dá vždy stejnou posloupnost.</p>` },
    { t: "Analyzátor odezev", h: ["CUT", "ORA"], x: R`<p>ORA je typicky MISR. Po posledním vzoru v něm zbude signatura, která se porovná s referencí.</p>`, w: R`Shoda neznamená obvod bez chyby (neúplné pokrytí, aliasing). Neshoda neříká, kde porucha je.` },
    { t: "Řadič a druhy BIST", h: ["CTL"], x: R`<p>IDLE → INITIALIZE → RUN TEST → COMPARE → DONE. <b>On-line</b> BIST běží za provozu: concurrent současně s funkcí, nonconcurrent v klidu. <b>Off-line</b> běží, když systém svou funkci nevykonává.</p>`, m: R`BIST externí tester úplně nenahradí: kontakty, proudy a úrovně se musí změřit zvenku.` }
  ],
  res: R`TPG (LFSR) → CUT → ORA (MISR), pod nimi řadič` },

{ id: "3.17",
  idea: R`Plocha proti času a diagnostice.`,
  parts: {
    CEN: { b: [1.5, 10, 59, 76], c: "o", t: "centralizovaný" }, MUX: { b: [37, 35, 10, 26], c: "r", t: "MUX" }, DIS: { b: [62.5, 10, 37, 76], c: "g", t: "distribuovaný" }, ROW: { b: [62.5, 10, 37, 20], c: "b", t: "samostatná trojice" }
  },
  steps: [
    { t: "Centralizovaný", h: ["CEN", "MUX"], x: R`<p>Jeden LFSR a jeden MISR pro všechny CUT, mezi nimi multiplexer. Méně hardwaru, ale bloky se testují po sobě a diagnostika je horší.</p>` },
    { t: "Distribuovaný", h: ["DIS", "ROW"], x: R`<p>Každý blok má vlastní LFSR a MISR. Víc hardwaru, bloky běží paralelně a hned víš, který selhal.</p>`, w: R`Pozor na spotřebu, když běží všechno najednou.` },
    { t: "Jak vybrat", h: ["CEN", "DIS"], x: R`<p>Málo místa a dost času: centralizovaný. Krátký start (auto) a potřeba diagnostiky: distribuovaný. V praxi se kombinují.</p>` }
  ],
  res: R`centralizovaný = menší plocha, distribuovaný = kratší test a lepší diagnostika` },

{ id: "3.18",
  idea: R`LFSR plní paralelní scan řetězce a MISR zhušťuje, co z nich vyteče. Tím se BIST dostane do sekvenční logiky.`,
  parts: {
    LFSR: { b: [0.8, 50, 11.7, 22], c: "o", t: "LFSR" }, PS: { b: [20.5, 32, 7.3, 57], c: "p", t: "phase shifter" }, SC: { b: [32, 32, 18.3, 57], c: "b", t: "scan řetězce" },
    CMP: { b: [56.5, 38, 17.2, 38], c: "r", t: "compactor" }, MISR: { b: [77, 58, 22.5, 20], c: "g", t: "MISR a signatura" }
  },
  steps: [
    { t: "Shift", h: ["LFSR", "PS", "SC"], x: R`<p>LFSR plní řetězce přes phase shifter (XOR hradla).</p>`, m: R`Bez phase shifteru by sousední řetězce dostávaly téměř stejná, jen posunutá data.` },
    { t: "Capture", h: ["SC"], x: R`<p>Funkční hodiny zachytí odezvu logiky do řetězců.</p>` },
    { t: "Compact", h: ["SC", "CMP", "MISR"], x: R`<p>Při dalším posuvu tečou odezvy přes compactor do MISR. Compactor výstupy sloučí, aby MISR nemusel být tak široký.</p>` }
  ],
  res: R`shift → capture → compact` },

{ id: "3.19",
  idea: R`Řadič prochází paměť March testem a komparátor rovnou řekne, na které adrese se četla špatná hodnota.`,
  parts: {
    CTL: { b: [2.5, 32, 18, 38], c: "o", t: "řadič March" }, GEN: { b: [27.3, 16, 18.5, 79], c: "p", t: "adresa, data, čtení/zápis" }, MEM: { b: [54, 28, 19.3, 56], c: "b", t: "paměť" }, CMP: { b: [80.8, 37, 16.7, 23], c: "g", t: "komparátor" }, RES: { b: [80.8, 77, 16.7, 19], c: "r", t: "výsledek" }
  },
  steps: [
    { t: "March test", h: ["CTL", "GEN", "MEM"], x: R`<p>↑(r0, w1) znamená: jdi vzestupně, na každé adrese přečti 0 a zapiš 1. March C− má 10 operací na buňku.</p>`, eq: [R`T=\frac{10\cdot10^6}{100\,\text{MHz}}=0{,}1\,\text{s}`], m: R`Doba roste lineárně s počtem buněk.` },
    { t: "Oba směry", h: ["GEN", "MEM"], x: R`<p>U coupling poruch záleží na tom, jestli se dřív zapisuje do agresora, nebo do oběti. Vzestupný průchod chytí jen část dvojic.</p>` },
    { t: "Komparátor místo MISR", h: ["CMP", "RES"], x: R`<p>U paměti víš, co má být na každé adrese. Porovnání nemá aliasing a dá vadnou adresu, podle které se paměť opraví záložními řádky.</p>`, w: R`LBIST paměť nepokrývá. MBIST ji přepíše, takže se data i ECC inicializují znovu.` }
  ],
  res: R`$10$ operací na buňku, $0{,}1$ s` },

{ id: "3.20",
  idea: R`Spočítej XOR odboček, napiš ho vlevo, zbytek opiš posunutý o jedno doprava a poslední bit zahoď.`,
  parts: {
    REG: { b: [6, 13.5, 77, 20], c: "b", t: "registr q3…q0" }, Q1: { a: [[66, 24], [66, 41], [56.8, 41], [56.8, 68], [52.8, 68]], c: "o", t: "q1" }, Q0: { a: [[85.3, 24], [85.3, 53], [66, 53], [66, 73.5], [52.8, 73.5]], c: "g", t: "q0" },
    X: { b: [44, 62.5, 8.7, 16.5], c: "r", t: "XOR" }, FB: { a: [[44, 71], [1.8, 71], [1.8, 23.5], [6, 23.5]], c: "r", t: "zpětná vazba" }
  },
  steps: [
    { t: "Z polynomu na schéma", h: ["REG", "Q1", "Q0"], x: R`<p>Nejvyšší exponent je délka registru: 4 bity. Ostatní exponenty jsou odbočky: $x^1$ je q1, $1=x^0$ je q0.</p>`, g: [R`P(x)=x^4+x+1`] },
    { t: "Krokování", h: ["X", "FB", "REG"], x: R`<p>Zpětná vazba q1 ⊕ q0 jde do q3, ostatní bity se posunou doprava.</p>`, eq: [R`0001\to1000\to0100\to0010\to1001\to\dots`] },
    { t: "Perioda", h: ["REG"], x: R`<p>Primitivní polynom projde všech 15 nenulových stavů: 0001 → 1000 → 0100 → 0010 → 1001 → 1100 → 0110 → 1011 → 0101 → 1010 → 1101 → 1110 → 1111 → 0111 → 0011 → 0001.</p>`, g: [R`T_{max}=2^n-1`], eq: [R`T=2^4-1=15`], m: R`Maximální perioda = primitivní polynom a nenulový seed.`, w: R`XOR nul je nula: ze stavu 0000 se registr nikdy nedostane.` }
  ],
  res: R`1000, 0100, 0010, 1001, …; perioda $15$`,
  tk: [[R`T_{max}=2^n-1`, "T"]] },

{ id: "3.23",
  idea: R`MISR je LFSR, do kterého se v každém taktu navíc přixoruje odezvové slovo.`,
  parts: {
    Y: { b: [10.5, 10, 80, 23], c: "o", t: "odezva Y a XOR" }, FF: { b: [9.5, 43, 82, 16], c: "b", t: "stav q3…q0" }, F1: { a: [[72.6, 51], [72.6, 5.5], [1.7, 5.5], [1.7, 24], [11, 24]], c: "r", t: "zpětná vazba q1" }, F0: { a: [[95.2, 51], [95.2, 76], [5.5, 76], [5.5, 28.5], [11, 28.5]], c: "r", t: "zpětná vazba q0" }, EQ: { b: [30, 84, 37, 14], c: "g", t: "rovnice" }
  },
  steps: [
    { t: "Jeden takt", h: ["Y", "FF", "F1", "F0", "EQ"], x: R`<p>Posuň starý stav jako u LFSR (vlevo q1 ⊕ q0) a přixoruj odezvu. Všechny bity vpravo v rovnicích jsou hodnoty před hodinovou hranou.</p>`, g: [R`S'=\text{posun}(S)\oplus Y`], eq: [R`0000\oplus1011=1011`] },
    { t: "Celá posloupnost", h: ["Y", "FF"], x: R`<table><tr><th>Cyklus</th><th>Stav předtím</th><th>Posunutý</th><th>Y</th><th>Nový stav</th></tr><tr><td>1</td><td>0000</td><td>0000</td><td>1011</td><td>1011</td></tr><tr><td>2</td><td>1011</td><td>0101</td><td>0110</td><td>0011</td></tr><tr><td>3</td><td>0011</td><td>0001</td><td>1100</td><td>1101</td></tr><tr><td>4</td><td>1101</td><td>1110</td><td>0101</td><td>1011</td></tr></table>`, r: R`Signatura 1011` },
    { t: "Aliasing", h: ["FF"], x: R`<p>Bezporuchové odezvy 1011, 0010, 1110, 0101 skončí stejnou signaturou 1011: rozdíly se navzájem vyruší a vadný obvod by prošel.</p>`, g: [R`P\approx2^{-m}`], w: R`Na slidu je u této kolize napsaná signatura 1010, s rovnicemi z obrázku vychází 1011. Na principu to nic nemění.` }
  ],
  res: R`1011 → 0011 → 1101 → 1011`,
  tk: [[R`P_{al}\approx2^{-m}`, "T"]] },

{ id: "3.25",
  idea: R`V klidu vede v CMOS hradle jen jedna polovina. Defekt přes zavřený tranzistor otevře cestu z VDD do GND.`,
  parts: {
    OK: { b: [6, 13, 28, 72], c: "g", t: "bez defektu" }, P: { b: [73, 22, 19, 16], c: "b", t: "PMOS vede" }, NM: { b: [73, 50, 19, 19], c: "r", t: "defekt přes NMOS" }, I: { a: [[70, 27], [70, 71]], c: "r", t: "IDDQ" }, Y: { b: [80, 41, 12, 10], c: "o", t: "Y se čte jako 1" }
  },
  steps: [
    { t: "Zdravý invertor", h: ["OK"], x: R`<p>Vstup 0: PMOS vede, NMOS je zavřený, výstup je 1. Zbývají jen svody, proud je skoro nulový.</p>` },
    { t: "Defekt přes zavřený NMOS", h: ["P", "NM", "I"], x: R`<p>Vznikne přímá cesta VDD → PMOS → defekt → GND a proud vyskočí.</p>` },
    { t: "Proč to logický test nevidí", h: ["Y", "I"], x: R`<p>Výstup může zůstat dost vysoko na to, aby se četl jako 1. IDDQ nepotřebuje propagaci na výstup, stačí aktivace, protože „výstupem“ je napájení.</p>`, w: R`Přerušení klidový proud typicky nezvýší. IDDQ doplňuje stuck-at a delay testy, nenahrazuje je.` },
    { t: "Můstek mezi vodiči", h: [], x: R`<p>Můstek mezi vodiči A a B táhne proud jen při opačných hodnotách: VDD → budič A → můstek → budič B → GND.</p>` }
  ],
  res: R`aktivace stačí, propagace není potřeba` },

{ id: "3.26",
  idea: R`Nastav vzor, zastav hodiny, počkej na ustálení a teprve pak měř.`,
  parts: {
    LOAD: { b: [17, 7, 27, 80], c: "b", t: "zavedení vzoru" }, SET: { b: [44, 7, 25.7, 80], c: "o", t: "ustálení" }, PK: { n: [44.5, 68.5], c: "r", t: "špička" }, MEAS: { b: [69.8, 48, 18.2, 39], c: "g", t: "okno měření" }
  },
  steps: [
    { t: "Zavedení vzoru", h: ["LOAD"], x: R`<p>SCAN_EN = 1, hodiny běží, proud kolísá s přepínáním.</p>` },
    { t: "Ustálení", h: ["SET", "PK"], x: R`<p>Hodiny stojí. Nabíjejí se kapacity a proud udělá špičku, která musí odeznít.</p>`, w: R`Příliš brzké měření vyhodnotí normální přechodový proud jako poruchu.` },
    { t: "Měření", h: ["MEAS"], x: R`<p>MEASURE_EN = 1, vzorkuje se stabilní proud. Pak další vzor. Ustálení a počet vzorů určují cenu testu, proto se měří jen vybrané vzory.</p>` }
  ],
  res: R`vzor → ustálení → měření → další vzor` },

{ id: "3.27",
  idea: R`Rozdíl proudu mezi vzory prozradí defekt, který pevný limit pustí.`,
  parts: {
    REF: { b: [13, 56, 80, 8], c: "g", t: "reference" }, DUT: { b: [13, 45, 80, 7], c: "o", t: "vyšší pozadí" }, V4: { n: [47.6, 46.3], c: "b", t: "V4: 22" }, V5: { n: [58.5, 13], c: "r", t: "V5: 44" }, LIM: { b: [9.5, 2.5, 87, 3.5], c: "s", t: "limit 50" }
  },
  steps: [
    { t: "Absolutní limit", h: ["LIM", "V5"], x: R`<p>Pravidlo IDDQ &gt; I_limit = FAIL. Nejvyšší hodnota je 44 µA, takže kus limitem 50 µA projde.</p>`, w: R`Univerzální limit neexistuje: závisí na technologii, napětí, teplotě a stavu. Nízký limit dělá overkill, vysoký escape.` },
    { t: "Rozdíl mezi vzory", h: ["V4", "V5"], x: R`<p>Lokální odchylka u jednoho vzoru znamená, že právě on aktivuje defekt.</p>`, eq: [R`\Delta I=44-22=22\,\text{µA}`] },
    { t: "Společný posun", h: ["REF", "DUT"], x: R`<p>Celý profil je proti referenci posunutý o zhruba 8 µA. To znamená jen vyšší pozadí, samo o sobě to vada není.</p>` }
  ],
  res: R`limitem projde, $\Delta I=22$ µA u V5 je podezřelý`,
  tk: [[R`I_{total}=I_{background}+I_{defect}`, "T"]] },

/* ---------- 4 ---------- */
{ id: "4.1",
  idea: R`Kelvin měří napětí až na součástce, ne na začátku přívodů.`,
  parts: {
    R1: { b: [23.4, 36, 6.3, 7], c: "r", t: "odpor přívodu" }, R2: { b: [23.4, 65, 6.3, 7], c: "r", t: "odpor přívodu" }, F: { a: [[65.5, 36.5], [86, 36.5]], c: "o", t: "force" }, F2: { a: [[86, 71.5], [65.5, 71.5]], c: "o", t: "force zpět" }, S: { b: [65.5, 45, 20.7, 18], c: "g", t: "sense" }
  },
  steps: [
    { t: "Dva vodiče", h: ["R1", "R2"], x: R`<p>Měřicí proud teče přes odpor přívodů a jeho úbytek se přičte k výsledku.</p>`, g: [R`V_{meas}=V_{DUT}+I\,R_{leads}`], eq: [R`100\,\text{mA}\cdot0{,}8\,\Omega=80\,\text{mV}`, R`50\,\text{mA}\cdot0{,}4\,\Omega=20\,\text{mV}`] },
    { t: "Čtyři vodiče", h: ["F", "F2", "S"], x: R`<p>Pár <b>force</b> vede proud, pár <b>sense</b> měří napětí přímo u DUT. V sense téměř neteče proud, takže na něm není úbytek.</p>`, w: R`Kompenzace funguje jen v povoleném rozsahu a špatný kontakt nespasí. Sense musí být co nejblíž pinu.` }
  ],
  res: R`chyba $80$ mV a $20$ mV`,
  tk: [[R`V_{meas}=V_{DUT}+I\,R_{leads}`, "T"]] },

{ id: "4.6",
  idea: R`Do sčítacího uzlu se spínačem přivede známý proud a kontroluje se, jestli se výstup změní podle očekávaného zisku.`,
  parts: {
    BIST: { b: [1, 53, 31, 45], c: "o", t: "testovací proud" }, SUM: { n: [26.1, 47], c: "r", t: "sčítací uzel" }, RF: { b: [34, 18, 5, 14], c: "b", t: "R_F" }, CF: { b: [34, 1, 5, 15], c: "p", t: "C_F" }, OUT: { n: [56.6, 47], c: "g", t: "VOUT" }, EVAL: { b: [69.8, 36, 29.2, 21.5], c: "t", t: "vyhodnocení" }
  },
  steps: [
    { t: "Zisk", h: ["BIST", "SUM", "RF", "OUT"], x: R`<p>Transimpedanční zesilovač převádí proud na napětí. Proud ze sčítacího uzlu teče přes $R_F$.</p>`, g: [R`|\Delta V|=\Delta I\,R_F`], eq: [R`1\,\text{µA}\cdot1\,\text{M}\Omega=1\,\text{V}`] },
    { t: "Šířka pásma", h: ["RF", "CF"], x: R`<p>Kondenzátor $C_F$ paralelně k $R_F$ určuje mezní kmitočet.</p>`, eq: [R`f_c=\frac{1}{2\pi R_FC_F}=15{,}9\,\text{kHz}`] },
    { t: "Vyhodnocení", h: ["OUT", "EVAL"], x: R`<p>ADC výstup navzorkuje a porovná s limitem. Analogový BIST ukáže reakci na interní podnět, ne absolutní přesnost bez reference.</p>` }
  ],
  res: R`$1$ V na $1$ µA, $f_c=15{,}9$ kHz`,
  tk: [[R`f_c=\frac{1}{2\pi RC}`, "d"]] },

{ id: "4.7",
  idea: R`Výstup musí zaručit víc, než vstup potřebuje. Rozdíl je šumová rezerva.`,
  parts: {
    OH: { b: [18.3, 21, 21.2, 13], c: "r", t: "výstup 1" }, OL: { b: [18.3, 79, 21.2, 13], c: "b", t: "výstup 0" }, IH: { b: [60.5, 21, 21, 24.5], c: "r", t: "vstup bere 1" }, IL: { b: [60.5, 67.5, 21, 24.5], c: "b", t: "vstup bere 0" },
    N1: { a: [[42, 34], [42, 45]], c: "g", t: "rezerva 1" }, N0: { a: [[42, 79], [42, 68]], c: "g", t: "rezerva 0" }, U: { b: [60.5, 45.5, 21, 22], c: "s", t: "negarantováno" }
  },
  steps: [
    { t: "Úrovně výstupu", h: ["OH", "OL"], x: R`<p>VOL se měří při proudu dovnitř (sink) a musí být ≤ VOL_max. VOH při proudu ven (source) a musí být ≥ VOH_min.</p>`, w: R`Měření naprázdno je k ničemu: slabý budič dá bez zátěže krásné napětí a pod proudem se zhroutí.` },
    { t: "Úrovně vstupu", h: ["IH", "IL", "U"], x: R`<p>VIL_max je nejvyšší napětí, které je ještě zaručeně 0. VIH_min nejnižší, které je už zaručeně 1. Skutečný přepínací bod leží mezi nimi.</p>` },
    { t: "Šumová rezerva", h: ["N1", "N0"], x: R`<p>Pro jedničku VOH_min − VIH_min, pro nulu VIL_max − VOL_max.</p>` }
  ],
  res: R`VOH co výstup dá, VIH co vstup potřebuje` },

{ id: "4.8",
  idea: R`Výstup DAC se vrátí rovnou do ADC. Test je rychlý, ale opačné chyby se můžou vykrýt.`,
  parts: {
    IN: { b: [3, 37, 15, 18.5], c: "s", t: "zadaný kód" }, DAC: { b: [25.2, 37, 10.6, 18.5], c: "o", t: "DAC" }, SW: { b: [40.4, 37, 15, 18.5], c: "b", t: "přepínač" }, ADC: { b: [60, 37, 10.6, 18.5], c: "g", t: "ADC" }, CMP: { b: [76.8, 37, 20, 18.5], c: "r", t: "porovnání" }
  },
  steps: [
    { t: "Smyčka", h: ["DAC", "SW", "ADC"], x: R`<p>Přepínač v testu spojí výstup DAC se vstupem ADC. Analogový signál neopustí čip.</p>` },
    { t: "Porovnání kódů", h: ["IN", "CMP"], x: R`<p>Od přečteného kódu odečti zadaný a porovnej s limitem 8 LSB.</p>`, eq: [R`515-512=3`, R`2052-2048=4`, R`3595-3584=11>8`], r: R`Třetí bod je FAIL.` },
    { t: "Co loopback neřekne", h: ["DAC", "ADC"], x: R`<p>Znáš jen celkovou chybu. Nevíš, jestli za ni může DAC, ADC nebo reference.</p>`, w: R`Maskování: DAC s chybou +5 a ADC s −5 dají nulu a test projde.` }
  ],
  res: R`$+3$, $+4$, $+11$ LSB; smyčka neprošla` },

{ id: "4.9",
  idea: R`Když je v záznamu celý počet period, energie sinusovky padne do jediného binu.`,
  parts: {
    ONE: { b: [25.5, 34, 2.5, 53], c: "g", t: "jeden bin" }, LEAK: { b: [64, 37, 34, 50], c: "r", t: "leakage" }
  },
  steps: [
    { t: "Podmínka koherence", h: ["ONE"], x: R`<p>FFT předpokládá, že se záznam pořád opakuje. V $N$ vzorcích proto musí být celých $k$ period.</p>`, g: [R`\frac{f_{IN}}{f_s}=\frac{k}{N}`], eq: [R`f_{IN}=\frac{37}{4096}\cdot1\,\text{MHz}=9{,}033\,\text{kHz}`, R`\Delta f=\frac{f_s}{N}=244{,}1\,\text{Hz}`] },
    { t: "Proč liché k", h: ["ONE"], x: R`<p>$k$ a $N$ mají být nesoudělná, aby každý vzorek padl na jiné místo sinusovky. S $k=4$ a $N=16$ by se dokola opakovaly čtyři stejné hodnoty.</p>` },
    { t: "Bez koherence", h: ["LEAK"], x: R`<p>Na spoji záznamu vznikne skok a energie se rozlije do okolí. Pomůže okno: leakage klesne, ale hlavní lalok se rozšíří a musí se opravit zisk a šumová šířka pásma.</p>`, w: R`Koherence neodstraní harmonické zdroje, jitter ani šum.` }
  ],
  res: R`$f_{IN}=9{,}033$ kHz, $\Delta f=244{,}1$ Hz`,
  tk: [[R`\frac{f_{IN}}{f_s}=\frac{k}{N},\ \gcd(k,N)=1`, "T"], [R`\Delta f=\frac{f_s}{N}`, "T"]] },

{ id: "4.11",
  idea: R`Sečti lineární výkony toho, co do parametru patří, a teprve pak logaritmuj.`,
  parts: {
    S: { b: [20, 24, 2.3, 60], c: "b", t: "signál" }, H2: { b: [38.6, 54, 2, 30], c: "o", t: "2. harm." }, H3: { b: [57, 60.5, 2, 23.5], c: "o", t: "3. harm." }, SP: { b: [70, 45.5, 2.3, 38.5], c: "r", t: "největší rušení" }, NF: { b: [8, 72.5, 85, 5.5], c: "g", t: "šum" }, SF: { a: [[82.5, 25], [82.5, 45.5]], c: "p", t: "SFDR" }
  },
  steps: [
    { t: "SNR", h: ["S", "NF"], x: R`<p>Jen šum, bez DC a bez harmonických.</p>`, g: [R`SNR=10\log\frac{P_s}{P_n}`], eq: [R`10\log10^6=60{,}00\,\text{dB}`] },
    { t: "THD", h: ["S", "H2", "H3"], x: R`<p>Součet vybraných harmonických ku signálu, vyjde záporně.</p>`, g: [R`THD=10\log\frac{P_h}{P_s}`], eq: [R`10\log(4\cdot10^{-6})=-53{,}98\,\text{dB}`] },
    { t: "SNDR", h: ["S", "NF", "H2", "H3"], x: R`<p>Šum a zkreslení dohromady.</p>`, g: [R`SNDR=10\log\frac{P_s}{P_n+P_h}`], eq: [R`10\log\frac{1}{5\cdot10^{-6}}=53{,}01\,\text{dB}`], w: R`Decibely se nikdy nesčítají.` },
    { t: "ENOB a SFDR", h: ["S", "SP", "SF"], x: R`<p><b>ENOB</b> říká, kolikabitový ideální převodník by měl stejný SNDR. <b>SFDR</b> počítá jen s jedinou největší rušivou složkou.</p>`, g: [R`ENOB=\frac{SNDR-1{,}76}{6{,}02}`], eq: [R`\frac{53{,}01-1{,}76}{6{,}02}=8{,}51\text{ bitu}`] }
  ],
  res: R`SNR $60{,}00$ dB, THD $-53{,}98$ dB, SNDR $53{,}01$ dB, ENOB $8{,}51$ bitu`,
  tk: [[R`SNDR=10\log\frac{P_s}{P_n+P_h}`, "T"], [R`ENOB=\frac{SNDR-1{,}76}{6{,}02}`, "T"]] },

/* ---------- 5 a 6 ---------- */
{ id: "5.1",
  idea: R`Test se vylepšuje podle dat: poznatky z měření se vracejí do vzorů a programu.`,
  parts: {
    PREP: { b: [3, 24, 69, 18.5], c: "b", t: "příprava" }, PRG: { b: [77.3, 24, 19.5, 18.5], c: "o", t: "program" }, RUN: { b: [77.3, 72.5, 19.5, 18.5], c: "g", t: "měření na ATE" }, ANA: { b: [3, 72.5, 69, 18.5], c: "p", t: "analýza" }, FB: { a: [[13, 72], [13, 57.5], [81.5, 57.5], [81.5, 43]], c: "r", t: "zpětná vazba" }
  },
  steps: [
    { t: "Od plánu k vzorům", h: ["PREP"], x: R`<p>Plán (cíle, pokrytí, peníze) → specifikace (podmínky, postup a meze) → vzory (ATPG a funkce).</p>` },
    { t: "Program a jeho pořadí", h: ["PRG", "RUN"], x: R`<ol><li>Inicializace přístrojů a relé</li><li>Kontinuita</li><li>Napájení a gross IDD</li><li>DC testy</li><li>Digitální testy: scan, BIST, funkční vektory</li><li>Analogové a výkonové testy</li><li>Vyhodnocení, bin, log</li><li>Bezpečné vypnutí, i když některý krok selhal</li></ol>`, m: R`Pořadí je ekonomické rozhodnutí: rychlé testy, které chytí hodně vad, patří dopředu.` },
    { t: "Zpětná vazba", h: ["ANA", "FB"], x: R`<p>Analýza dat, hledání příčiny a analýza pokrytí ukážou, co test ještě nechytá.</p>`, w: R`Zkrácený vývoj testu kvůli rychlému uvedení na trh znamená víc úniků nebo nižší výtěžnost na začátku.` }
  ],
  res: R`plán → specifikace → vzory → program → provedení → analýza dat → příčina → pokrytí → zpět` },

{ id: "5.2",
  idea: R`Měří se celá cesta, nejen čip.`,
  parts: {
    ATE: { b: [3, 17, 24.3, 40], c: "b", t: "ATE" }, LB: { b: [35.7, 17, 24.3, 40], c: "o", t: "load board" }, SO: { b: [68.3, 17, 28.6, 40], c: "r", t: "socket" }, DUT: { b: [72.5, 31, 20.3, 19], c: "g", t: "DUT" }, HA: { b: [68.3, 68, 28.6, 17], c: "p", t: "handler" }
  },
  steps: [
    { t: "Tester a load board", h: ["ATE", "LB"], x: R`<p>ATE má zdroje, měřiče, digitální kanály a program. Load board propojí kanály s piny a nese relé, zátěže a kondenzátory.</p>`, w: R`Odpor a svod cest, přeslechy a zemnění jsou součástí měření. Co nejde odstranit návrhem, odečte se v programu.` },
    { t: "Socket a čip", h: ["SO", "DUT"], x: R`<p>Socket drží zapouzdřený čip. Opotřebením mu roste přechodový odpor a dělá falešné FAIL.</p>` },
    { t: "Handler, nebo prober", h: ["HA"], x: R`<p>Handler podává pouzdra, drží teplotu a třídí do binů. Při testu waferu je místo socketu probe card a místo handleru prober.</p>` }
  ],
  res: R`ATE → load board → socket → DUT; handler podává a třídí` },

{ id: "5.3",
  idea: R`Vstup se mění dost dlouho před hranou hodin, výstup se čte až po ustálení.`,
  parts: {
    DE: { a: [[31.8, 91], [31.8, 4]], c: "b", t: "drive edge" }, CK: { n: [51, 13], c: "t", t: "hrana hodin" }, SU: { b: [31.8, 26, 19.2, 14], c: "o", t: "setup" }, HO: { b: [51, 26, 7.7, 14], c: "p", t: "hold" }, Q: { b: [55, 66, 30.5, 13], c: "g", t: "platný výstup" }, ST: { a: [[72, 91], [72, 4]], c: "r", t: "strobe" }
  },
  steps: [
    { t: "Vstup: setup a hold", h: ["DE", "CK", "SU", "HO"], x: R`<p><b>Drive edge</b> je okamžik, kdy tester změní vstup. Data musí být stabilní dobu setup před hranou a hold po ní.</p>` },
    { t: "Výstup: compare strobe", h: ["Q", "ST"], x: R`<p>Tester čte výstup až po ustálení odezvy včetně zpoždění desky a socketu. Rezerva se měří posouváním hrany nebo strobu, dokud kus nezačne padat.</p>` },
    { t: "Vektory a formáty", h: ["CK"], x: R`<p>Vektor říká, co přivést na vstupy a co čekat na výstupech. X maskuje, co se nedá předpovědět. Formáty: <b>NRZ</b> drží celý takt, <b>RZ</b> se vrátí do 0, <b>RO</b> do 1.</p>`, m: R`Vektory ze simulace nestačí jen převést: simulace nezná desku, socket ani kanály testeru.` }
  ],
  res: R`drive edge → setup → hrana → hold → ustálení → strobe` },

{ id: "6.1",
  idea: R`Test waferu se vyplatí, když stojí míň než pouzdra, která by se zbytečně dala na vadné čipy.`,
  parts: {
    WT: { b: [19.2, 22, 13, 21], c: "b", t: "test waferu" }, W1: { a: [[25.6, 42], [25.6, 58]], c: "r", t: "vadné ven" }, PK: { b: [51.7, 22, 12.7, 21], c: "o", t: "pouzdření" }, FT: { b: [67.8, 22, 13, 21], c: "g", t: "závěrečný test" }, W2: { a: [[74.2, 42], [74.2, 58]], c: "r", t: "i vady pouzdření" }, COST: { a: [[3, 83], [97, 83]], c: "p", t: "roste cena vady" }
  },
  steps: [
    { t: "Test waferu", h: ["WT", "W1", "PK"], x: R`<p>Vadné čipy se zapíšou do mapy waferu a pouzdro se na ně neplatí. Ušetří se podíl vadných krát cena pouzdření a závěrečného testu.</p>`, g: [R`Z=(1-Y)\,C_p`], eq: [R`Z_1=0{,}1\cdot0{,}60=0{,}06\,\text{USD}`] },
    { t: "Vliv výtěžnosti", h: ["WT", "PK"], x: R`<p>Čím horší výtěžnost, tím dražší test se ještě vyplatí.</p>`, eq: [R`Z_2=0{,}3\cdot0{,}60=0{,}18\,\text{USD}`], r: R`Při $90\,\%$ se vyplatí test za $0{,}04$ USD, za $0{,}08$ USD ne. Při $70\,\%$ oba.` },
    { t: "Proč ještě závěrečný test", h: ["FT", "W2"], x: R`<p>Odhalí vady z pouzdření a montáže, ověří plnou funkci a roztřídí kusy do binů.</p>` },
    { t: "Pravidlo deseti", h: ["COST"], x: R`<p>Cena odhalení vady roste s každým stupněm zhruba desetkrát.</p>`, m: R`U vícečipových pouzder je test waferu nutný: jeden vadný čip znehodnotí celou sestavu.` }
  ],
  res: R`$0{,}06$ USD při $90\,\%$, $0{,}18$ USD při $70\,\%$` },

{ id: "6.2",
  idea: R`Všechno má stejný potenciál, takže nemá co přeskočit.`,
  parts: {
    OP: { b: [4, 22, 14.5, 46], c: "o", t: "náramek" }, TAB: { b: [24.8, 23.5, 22.2, 27], c: "t", t: "disipativní stůl" }, TST: { b: [56.3, 23.5, 21, 27], c: "b", t: "tester" }, ION: { b: [82, 14, 12.2, 22], c: "y", t: "ionizér" }, MON: { b: [82, 58, 12.2, 15.5], c: "g", t: "hlídání země" }, GND: { a: [[8, 80], [92, 80]], c: "g", t: "společná zem" }
  },
  steps: [
    { t: "Společná zem", h: ["OP", "TAB", "TST", "GND"], x: R`<p>Operátor s náramkem, stůl i tester jsou spojené s jedním zemnicím bodem, takže mezi nimi nevznikne rozdíl potenciálů. Odpor v náramku omezí proud při dotyku živé části, disipativní povrch nechá náboj odtéct pomalu, bez jiskry.</p>` },
    { t: "Co uzemnit nejde", h: ["ION"], x: R`<p>Ionizér zneutralizuje náboj na předmětech, které uzemnit nejde. Mimo stůl chrání čip ESD obaly a tácky.</p>` },
    { t: "Kontrola", h: ["MON", "GND"], x: R`<p>Ochrana funguje, jen když je celá cesta v pořádku. Proto se uzemnění hlídá.</p>`, w: R`Ochrana proti ESD nenahrazuje správné pořadí zapínání, proudové omezení ani ochranu proti přepětí z testeru (EOS).` }
  ],
  res: R`náramek, stůl, tester a podlaha na společné zemi, k tomu ionizér a hlídání` },

/* ---------- 7 ---------- */
{ id: "7.1",
  task: R`Z padu odebíráš −100 µA s clampem −2 V a měříš napětí proti zemi. Vyhodnoť, co naměříš. Průběh testu na testeru si můžeš odkrokovat ve <a href="test-conti/">vizualizéru Test_Conti</a>.`,
  idea: R`Malý záporný proud otevře ochrannou diodu mezi zemí a padem. Dobrý kontakt poznáš podle jejího úbytku.`,
  parts: {
    SRC: { b: [11, 48, 8, 28], c: "o", t: "zdroj −100 µA" }, VM: { b: [22, 55, 8, 20], c: "b", t: "voltmetr" }, D: { b: [48.5, 45, 4, 9], c: "g", t: "ESD dioda" }, I: { a: [[54.5, 84], [54.5, 45], [9.2, 45], [9.2, 74]], c: "r", t: "proud" }, Z: { b: [70, 18, 6, 68], c: "s", t: "ostatní piny 0 V" },
    SH: { b: [78, 47, 15, 14], c: "r", t: "zkrat" }, OK: { b: [78, 61, 15, 23], c: "g", t: "PASS" }, OPN: { b: [78, 84, 15, 15], c: "o", t: "přerušeno" }
  },
  steps: [
    { t: "Zapojení", h: ["SRC", "VM", "D", "I", "Z"], x: R`<p>Metoda <b>FI/MV</b>: vnutíš proud a měříš napětí. Čip není napájený, ostatní piny jsou na 0 V.</p>`, m: R`Kontinuita je vždy první: bez kontaktu je každé další měření nesmysl a zkratovaný kus se nesmí zapnout.` },
    { t: "Vyhodnocení", h: ["SH", "OK", "OPN"], x: R`<ul><li>−1,5 až −0,2 V: dioda vede, <b>PASS</b>.</li><li>skoro 0 V: <b>zkrat</b> na zem, čip nezapínat.</li><li>pod −1,5 V, u clampu: <b>přerušený kontakt</b>.</li><li>kolísá: nabitý kondenzátor, svod nebo vadné relé, REVIEW.</li></ul>` },
    { t: "Hledání chyby", h: ["OPN", "Z"], x: R`<p>Všechny pady u clampu: chybí GND, čip není usazený nebo je otočený. Jeden pad: jeho kontakt, relé nebo mapování kanálu. Jen jeden site: jeho socket, relé nebo cesty.</p>` },
    { t: "Pořadí kroků", h: ["SRC"], x: R`<ol><li>Vynuluj zdroje a vybij kondenzátory.</li><li>Připoj relé, proud zatím 0.</li><li>Zapni −100 µA s clampem −2 V.</li><li>Počkej na ustálení, změř 32 vzorků.</li><li>Vrať proud na 0 a teprve pak otevři relé.</li><li>Porovnej s mezemi a ulož data.</li></ol>`, w: R`Každý fyzický pad se měří zvlášť, jinak dobrý kontakt zakryje přerušení ostatních.` }
  ],
  res: R`−0,7 V dobrý, ~0 V zkrat, −2 V (clamp) přerušeno` },

{ id: "7.2",
  task: R`Navrhni zapojení pro měření prahového napětí vstupu EN regulátoru LDO a zdůvodni ho. Test si můžeš odkrokovat ve <a href="test-conti/">vizualizéru Test_Conti</a>.`,
  idea: R`Na EN pomalá analogová rampa, na OUT voltmetr. Práh je napětí na EN ve chvíli, kdy výstup naskočí nebo spadne.`,
  parts: {
    DC: { b: [5.5, 11, 11, 22], c: "r", t: "zdroj na IN" }, AWG: { b: [5.5, 43, 11, 22], c: "o", t: "AWG na EN" }, V1: { b: [25.3, 63, 9.2, 18], c: "b", t: "voltmetr EN" }, FB: { a: [[86.3, 28], [86.3, 59.5], [81, 59.5]], c: "p", t: "FB = OUT" }, V2: { b: [88, 36, 9.5, 19], c: "g", t: "voltmetr OUT" }
  },
  steps: [
    { t: "Buzení", h: ["DC", "AWG"], x: R`<p>IN napájí stejnosměrný zdroj, na EN je generátor průběhu (AWG).</p>`, w: R`Digitální povel nestačí: umí jen 0 a 1, práh leží mezi nimi. Maximum rampy musí být pod katalogovým maximem EN.` },
    { t: "Zpětná vazba a zátěž", h: ["FB"], x: R`<p>FB musí být spojené s OUT, jinak regulátor nemá zpětnou vazbu. Na výstupu je malá zátěž (10 mA), aby se kondenzátory měly přes co vybít.</p>` },
    { t: "Měření", h: ["V1", "V2"], x: R`<p>EN se měří přímo na pinu, protože nastavená hodnota není skutečná: relé a cesty mají odpor. EN a OUT se ukládají současně.</p>`, w: R`Přístroje mají různé hodiny. Ve cvičení je EN čtyřikrát pomalejší než OUT, takže se pořadí vzorku musí přepočítat.` }
  ],
  res: R`DC zdroj na IN, AWG a voltmetr na EN, voltmetr a zátěž na OUT, FB = OUT` },

{ id: "7.3",
  task: R`Z grafu ze zadání úlohy odečti prahové napětí zapnutí a vypnutí a spočítej hysterezi. Test si můžeš odkrokovat ve <a href="test-conti/">vizualizéru Test_Conti</a>.`,
  idea: R`Vstup zapíná při vyšším napětí a vypíná při nižším. Rozdíl je hystereze.`,
  parts: {
    UP: { a: [[16, 91], [43, 46]], c: "b", t: "vzestupná rampa" }, ON: { n: [34.2, 59], c: "g", t: "zapnutí" }, DN: { a: [[61, 46], [90, 91]], c: "b", t: "sestupná rampa" }, OFF: { n: [75.7, 70], c: "r", t: "vypnutí" }, OUT: { b: [34.2, 16, 41.5, 4], c: "o", t: "VOUT = 1,8 V" }
  },
  steps: [
    { t: "Zapnutí", h: ["UP", "ON", "OUT"], x: R`<p>Na vzestupné rampě najdi okamžik, kdy výstup naskočí, a odečti VEN.</p>`, eq: [R`V_{on}\approx0{,}8\,\text{V}`] },
    { t: "Vypnutí", h: ["DN", "OFF", "OUT"], x: R`<p>Totéž na sestupné rampě.</p>`, eq: [R`V_{off}\approx0{,}5\,\text{V}`] },
    { t: "Hystereze", h: ["ON", "OFF"], x: R`<p>Kdyby byl práh jen jeden, šum na pomalu rostoucím EN by regulátor několikrát zapnul a vypnul.</p>`, g: [R`V_{HYS}=V_{EN(RISE)}-V_{EN(FALL)}`], eq: [R`V_{HYS}\approx0{,}8-0{,}5=0{,}3\,\text{V}`] },
    { t: "Rychlost rampy", h: ["UP", "DN"], x: R`<p>Rychlá rampa přičte k prahu zpoždění startu a vybíjení výstupu. Práh zapnutí vyjde výš, vypnutí níž a hystereze vypadá větší, než je.</p>`, m: R`Rampa musí být pomalá. Práh se bere jako průměr několika vzorků EN kolem okamžiku přepnutí.` }
  ],
  res: R`$V_{on}\approx0{,}8$ V, $V_{off}\approx0{,}5$ V, $V_{HYS}\approx0{,}3$ V`,
  tk: [[R`V_{HYS}=V_{EN(RISE)}-V_{EN(FALL)}`, "T"]] },

{ id: "7.4",
  idea: R`EN trvale HIGH, konstantní zátěž a VIN, které klesá, dokud výstup nezačne padat s ním.`,
  parts: {
    SRC: { b: [1.5, 39, 20, 35.5], c: "o", t: "klesající VIN" }, EN: { b: [51.7, 15, 17.3, 13], c: "g", t: "EN HIGH" }, DUT: { b: [46.5, 38, 22.2, 43], c: "b", t: "LDO" }, LOAD: { b: [79.3, 39, 19, 35.5], c: "r", t: "konstantní zátěž" }, IN: { n: [46.5, 57], c: "p", t: "měř VIN zde" }, OUT: { n: [68.7, 57], c: "p", t: "měř VOUT zde" }
  },
  steps: [
    { t: "Podmínky", h: ["SRC", "EN", "LOAD"], x: R`<p>Ve cvičení: EN = 1,2 V, zátěž 1 mA, VIN z 2,7 V na 1,2 V nejmíň v 1000 vzorcích.</p>`, w: R`Dropout roste s proudem, protože průchozí tranzistor má odpor. Bez proudu, teploty a kritéria je číslo k ničemu.` },
    { t: "Kde měřit", h: ["DUT", "IN", "OUT"], x: R`<p>VIN i VOUT se zaznamenávají současně a přímo na vývodech čipu (Kelvin). U velkého proudu by úbytek na cestách vyšel jako součást dropoutu.</p>` },
    { t: "Proč se VIN snižuje", h: ["SRC", "DUT"], x: R`<p>Rozdíl VIN − VOUT při 2,7 V je jen běžný provoz. Dropout je hodnota na hranici, kdy je průchozí tranzistor otevřený naplno a regulátor přestává regulovat.</p>` },
    { t: "Cleanup", h: ["EN", "LOAD", "SRC"], x: R`<p>EN na 0 V → zátěž odpojit → VIN na 0 V → zdroje vypnout → otevřít relé.</p>`, m: R`Cleanup je vždy poslední, i po chybě.` }
  ],
  res: R`výsledek platí jen s uvedeným proudem, teplotou a kritériem` },

{ id: "7.5",
  idea: R`Dropout se odečítá v místě, kde VOUT kleslo o 3 % pod jmenovitou hodnotu.`,
  parts: {
    REF: { b: [9.3, 14, 13, 70], c: "s", t: "reference" }, REG: { b: [22.3, 14, 20.5, 70], c: "g", t: "reguluje" }, DROP: { b: [42.8, 14, 50, 70], c: "o", t: "přestal regulovat" }, P3: { a: [[9.5, 46.3], [47.8, 46.3]], c: "r", t: "−3 %" }, VDO: { a: [[47.8, 46], [47.8, 38.5]], c: "p", t: "dropout" }
  },
  steps: [
    { t: "Referenční hodnota a hranice", h: ["REF", "P3"], x: R`<p>Prvních 100 vzorků je VIN konstantní, jmenovité VOUT je průměr posledních 20 z nich. Hranice je o 3 % níž.</p>`, eq: [R`V_{3\%}=1{,}800\cdot0{,}97=1{,}746\,\text{V}`] },
    { t: "Dropout", h: ["REG", "DROP", "VDO"], x: R`<p>V okamžiku, kdy VOUT protne hranici, odečti VIN (průměr 10 vzorků kolem) a VOUT.</p>`, g: [R`V_{DO}=V_{IN}-V_{OUT}`], eq: [R`1{,}800-1{,}746=0{,}054\,\text{V}=54\,\text{mV}`] },
    { t: "Rozlišení", h: ["DROP"], x: R`<p>Krok VIN omezuje, jak přesně hranici najdeš.</p>`, eq: [R`\frac{2{,}7-1{,}2}{1000}=1{,}5\,\text{mV}`] }
  ],
  res: R`$V_{DO}=54$ mV, krok $1{,}5$ mV`,
  tk: [[R`V_{DO}=V_{IN}-V_{OUT}`, "T", "při poklesu V_OUT o 3 %"]] },

{ id: "7.6",
  idea: R`IQ je normální vlastní spotřeba zapnutého regulátoru bez zátěže, ne příznak vady.`,
  parts: {
    SRC: { b: [1.5, 39, 20, 35.5], c: "o", t: "zdroj VIN" }, I: { b: [27.3, 39, 16.5, 35.5], c: "r", t: "měření proudu do IN" }, EN: { b: [51.7, 15, 17.3, 13], c: "g", t: "EN HIGH" }, DUT: { b: [49.7, 38, 21.3, 43], c: "b", t: "LDO" }, LOAD: { b: [79.3, 39, 19, 35.5], c: "s", t: "IOUT = 0" }
  },
  steps: [
    { t: "Stav regulátoru", h: ["EN", "DUT", "LOAD"], x: R`<p>VIN stabilní, EN HIGH, zátěž odpojená. Regulátor reguluje, ale nedodává proud.</p>` },
    { t: "Měření", h: ["SRC", "I"], x: R`<p>Měří se proud do IN. Počkej 10 až 100 ms, vezmi 64 až 256 vzorků a spočítej průměr i rozptyl.</p>`, w: R`Odpoj všechno ostatní, co bere proud z VIN, jinak změříš i desku.` },
    { t: "IQ a IDDQ", h: ["I", "DUT"], x: R`<p>Zdravý CMOS v klidu skoro nic nebere, IDDQ proto hledá vadu. Reference a zesilovač regulátoru proud potřebují, vadu prozradí až odchylka od očekávané hodnoty.</p>` }
  ],
  res: R`EN HIGH, IOUT = 0, měří se proud do IN` }
];
})();
