/* III. část – veterinární biochemie: sliny, přežvýkavci, mléčná žláza (otázky 110–119).
   110 ve skriptech chyběla, 111 měla rozbitý nadpis, 112 byla označená jako 125, 118 bez čísla – vše podle seznamu 2026/27. */
(function () {
const R = String.raw;
const BACHOR = R`<p>Bachor je obří <b>fermentační kád</b> (u krávy ~100–150 l) s anaerobními mikroby (bakterie, nálevníci, houby). Za stálé teploty ~39 °C a pH ~6–7 (pufrováno slinami) mikrobi rozkládají krmivo a „platí nájem“ <b>těkavými mastnými kyselinami</b> a vlastní bílkovinou.</p>`;

BQ(3, {
  n: 110, kind: "Trávení", t: "Složení a funkce slin (přežvýkavci, koně, prasata, psi, kočky)",
  task: "Složení a funkce slin (specifika přežvýkavců, koní, prasat, psů, koček).",
  src: "učebnice (ve skriptech otázka chyběla)",
  idea: R`Sliny jsou voda (~99 %) s <b>mucinem</b> (klouzání), <b>ionty a HCO₃⁻</b> (pufr), u některých druhů <b>α-amylázou</b>, lipázou, lysozymem a IgA. U <b>přežvýkavců</b> jich je obrovské množství (100–200 l/den u krávy), jsou zásadité a <b>pufrují bachor</b> a vracejí do něj <b>močovinu</b>. Masožravci mají amylázy málo nebo vůbec.`,
  learn: [
    ["Složení a funkce", R`<ul><li><b>Žlázy:</b> příušní (serózní – voda, enzymy), podčelistní a podjazykové (smíšené, mucin), drobné žlázy.</li>
<li><b>Složení:</b> voda ~99 %; <b>mucin</b> (glykoproteiny – klouzání, ochrana sliznice); ionty Na⁺, K⁺, Cl⁻, <b>HCO₃⁻ a fosfáty</b> (pufr); enzymy <b>α-amyláza</b> (ptyalin), jazyková/pregastrická lipáza; <b>lysozym</b>, laktoferin, <b>IgA</b>, peroxidáza (antibakteriální); růstové faktory (EGF); močovina.</li>
<li><b>Funkce:</b> zvlhčení a <b>klouzání</b> sousta, rozpuštění chuťových látek, <b>začátek trávení</b> (škrob, tuk), ochrana a čištění dutiny ústní, <b>pufr</b>, <b>termoregulace</b> (psi při zrychleném dýchání, kočky olizováním), hojení ran, vylučování některých látek.</li>
<li><b>Řízení:</b> parasympatikus (vodnaté, hodně), sympatikus (málo, hustší); podmíněné reflexy (Pavlov).</li></ul>`],
    ["Druhové zvláštnosti", R`<table><tr><th>Druh</th><th>Množství</th><th>Zvláštnosti</th></tr>
<tr><td><b>skot</b> (přežvýkavci)</td><td><b>100–200 l/den</b> (ovce 6–16 l)</td><td>sekrece <b>nepřetržitě</b> (i při přežvykování); <b>zásadité pH ~8,2</b>, hodně <b>HCO₃⁻ a fosfátů</b> → <b>pufrují bachor</b> proti TMK; <b>bez amylázy</b>; obsahují <b>močovinu</b> (recyklace N pro mikroby) a mucin brání pěnění (tympanie); pregastrická esteráza u telat; aldosteron mění poměr Na/K (při deficitu Na)</td></tr>
<tr><td><b>kůň</b></td><td>~35–40 l/den</td><td>sekrece <b>jen při žvýkání</b> (seno → víc slin); málo amylázy; hodně Cl⁻ a HCO₃⁻; žvýkání pomalé a důkladné</td></tr>
<tr><td><b>prase</b></td><td>~15 l/den</td><td><b>α-amyláza</b> (ptyalin) – trávení škrobu začíná v ústech; všežravec</td></tr>
<tr><td><b>pes</b></td><td>menší</td><td><b>téměř bez amylázy</b>; pH ~7,5–8; lysozym; <b>termoregulace</b> odpařováním při zrychleném dýchání</td></tr>
<tr><td><b>kočka</b></td><td>malé</td><td><b>bez α-amylázy</b> (obligátní masožravec); olizování – čištění a ochlazování</td></tr></table>
<p><b>Praxe:</b> ztráta slin u skotu (ezofageální obstrukce, slintání u slintavky) → ztráta HCO₃⁻ → metabolická acidóza a bachorová acidóza; nedostatek vlákniny → méně přežvykování → méně slin → <b>acidóza bachoru</b>.</p>`]
  ],
  quiz: [
    ["Kolik slin denně vytvoří dojnice?", ["100–200 l", "1–2 l", "10 l", "500 l"], "Nepřetržitá sekrece."],
    ["Proč jsou sliny přežvýkavců zásadité?", ["obsahují hodně HCO₃⁻ a fosfátů – pufrují bachor", "obsahují amylázu", "obsahují amoniak", "kvůli lysozymu"], "Neutralizují TMK."],
    ["Které zvíře má ve slinách významnou α-amylázu?", ["prase", "kočka", "skot", "kůň"], "Ptyalin."],
    ["Proč sliny skotu obsahují močovinu?", ["recyklace dusíku pro bachorové mikroby", "vylučování odpadu", "pufr", "ochrana proti pěnění"], "Ureáza mikrobů → NH₃."],
    ["Kdy vylučuje kůň sliny?", ["jen při žvýkání", "nepřetržitě", "jen v noci", "jen při stresu"], "Seno zvyšuje sekreci."]
  ],
  exam: R`<ol><li><b>Složení:</b> voda, mucin, ionty, HCO₃⁻, fosfáty, α-amyláza, lipáza, lysozym, laktoferin, IgA, močovina.</li>
<li><b>Funkce:</b> klouzání, chuť, trávení škrobu/tuku, ochrana, pufr, termoregulace; řízení autonomním NS.</li>
<li><b>Přežvýkavci:</b> 100–200 l/den, nepřetržitě, pH 8,2, HCO₃⁻ + fosfáty pufrují bachor, bez amylázy, močovina (recyklace N), mucin proti pěnění.</li>
<li><b>Kůň:</b> jen při žvýkání, ~40 l. <b>Prase:</b> amyláza. <b>Pes, kočka:</b> téměř/bez amylázy; termoregulace.</li>
<li><b>Praxe:</b> málo slin → bachorová acidóza.</li></ol>`,
  cards: [
    ["Sliny přežvýkavců", R`100–200 l/den, nepřetržitě, pH ~8,2, HCO₃⁻ a fosfáty pufrují bachor, močovina pro mikroby, bez amylázy.`, 1],
    ["Amyláza ve slinách podle druhu", R`Prase ano (ptyalin); kůň málo; pes téměř ne; kočka a přežvýkavci ne.`, 1]
  ]
});

BQ(3, {
  n: 111, kind: "Přežvýkavci", t: "Specifika trávení mláďat přežvýkavců",
  task: "Specifika trávení mláďat přežvýkavců (kolostrální, mléčná, rostlinná výživa).",
  idea: R`Tele se rodí jako „monogastr“: předžaludky nefungují a mléko teče <b>jícnovým žlabem</b> rovnou do slezu, kde ho sráží <b>chymozin</b>. Fáze: <b>kolostrální</b> (0–24 h, imunoglobuliny pinocytózou), <b>mléčná</b> (laktáza, lipáza), <b>přechodná</b> (startér, roste bachor) a <b>rostlinná</b> (dospělá fermentace).`,
  learn: [
    ["Fáze vývoje trávení", R`<table><tr><th>Fáze</th><th>Věk (tele)</th><th>Co se děje</th></tr>
<tr><td><b>novorozenecká / kolostrální</b></td><td>0–24 h</td><td><b>kolostrum</b>: Ig (IgG₁) se vstřebávají <b>pinocytózou</b> nestrávené (nízká proteolýza, inhibitor trypsinu v kolostru); „uzávěr střeva“ po ~24 h; energie z tuku a laktózy, vitamíny A, D, E</td></tr>
<tr><td><b>preruminantní (mléčná)</b></td><td>1 den – 3 týdny</td><td>sací reflex uzavře <b>jícnový žlab</b> → mléko do <b>slezu</b>; <b>chymozin</b> (rennin) sráží kasein (sýřenina zůstane ve slezu, syrovátka odteče); <b>laktáza</b> vysoká, <b>pregastrická esteráza</b> (sliny) a lipáza; málo amylázy, maltázy, sacharázy → <b>neumí trávit škrob a sacharózu</b></td></tr>
<tr><td><b>přechodná</b></td><td>3–8 týdnů</td><td>příjem startéru a sena → osídlení bachoru mikroby, vývoj bachorových papil (stimuluje je <b>butyrát a propionát</b>); od 3–4 týdnů amyláza a maltáza, od 5–6 týdnů sacharáza; chymozin klesá, roste pepsin a HCl</td></tr>
<tr><td><b>ruminantní (rostlinná)</b></td><td>od odstavu (~8 týdnů)</td><td>funkční bachor, TMK hlavní energie, glukoneogeneze z propionátu, recyklace močoviny; laktáza klesá</td></tr></table>`],
    ["Biochemická specifika a praxe", R`<ul><li><b>Metabolismus telete</b> je zpočátku „monogastrický“: glukóza ze střeva (laktóza), vyšší glykémie a citlivost na inzulin; s rozvojem bachoru přechod na TMK a glukoneogenezi.</li>
<li><b>Jícnový žlab</b> se uzavře reflexně (sání, Na⁺, vazopresin) – při pití z kbelíku hůř → mléko do bachoru → kvašení, <b>bachorová acidóza telat</b> (ruminal drinkers).</li>
<li><b>Kolostrum</b>: IgG (60–100 g/l), tuk, bílkoviny, vitamín A, D, E, Fe, růstové faktory, <b>GGT</b>. Pravidlo: 10–12 % hmotnosti v prvních 12 h (první dávka do 2 h).</li>
<li><b>Selhání pasivního přenosu</b> – průjmy, pneumonie; měření IgG, celkové bílkoviny, GGT v séru telete.</li>
<li>Telata mají málo Fe a Mg v mléce → <b>anémie</b> (telata „bílé maso“) a <b>tetanie telat</b> při dlouhé mléčné výživě.</li>
<li>Náhražky mléka nemají obsahovat škrob a sacharózu (průjem).</li></ul>`]
  ],
  quiz: [
    ["Kam teče mléko u sajícího telete?", ["jícnovým žlabem do slezu", "do bachoru", "do čepce", "do knihy"], "Reflexní uzávěr."],
    ["Který enzym sráží kasein v slezu telete?", ["chymozin", "pepsin", "trypsin", "laktáza"], "Rennin."],
    ["Jak se vstřebávají imunoglobuliny z kolostra?", ["pinocytózou do ~24 h", "po rozštěpení na AK", "přes placentu", "aktivním transportem celý život"], "Uzávěr střeva."],
    ["Co stimuluje vývoj bachorových papil?", ["butyrát a propionát", "laktóza", "kasein", "chymozin"], "Startér, koncentrát."],
    ["Proč novorozené tele nesnáší škrob?", ["má málo amylázy a maltázy", "nemá laktázu", "nemá pankreas", "chybí mu žluč"], "Amyláza až od 3–4 týdnů."]
  ],
  exam: R`<ol><li><b>Kolostrální fáze:</b> Ig pinocytózou (do 24 h), inhibitor trypsinu, energie, vitamíny; GGT, IgG – pasivní přenos.</li>
<li><b>Mléčná fáze:</b> jícnový žlab → slez; chymozin, laktáza, pregastrická esteráza; málo amylázy, sacharázy.</li>
<li><b>Přechodná:</b> startér, mikrobiální osídlení, papily (butyrát), amyláza, sacharáza, pepsin ↑, chymozin ↓.</li>
<li><b>Rostlinná:</b> funkční bachor, TMK, glukoneogeneze, recyklace N.</li>
<li><b>Praxe:</b> bachorová acidóza telat, anémie, tetanie telat, selhání pasivního přenosu.</li></ol>`,
  cards: [
    ["Jícnový žlab", R`Reflexně se uzavře při sání → mléko obejde bachor do slezu. Pití z kbelíku → riziko kvašení v bachoru.`, 1],
    ["Enzymy telete", R`Narození: chymozin, laktáza, pregastrická esteráza. Od 3–4 týdnů amyláza, maltáza; 5–6 týdnů sacharáza.`, 0]
  ]
});

BQ(3, {
  n: 112, kind: "Přežvýkavci", t: "Metabolismus sacharidů v bachoru",
  task: "Metabolismus sacharidů v bachoru (sacharidy krmné dávky, mikrobiální rozklad a produkce TMK).",
  idea: R`Bachoroví mikrobi rozloží <b>celulózu, hemicelulózu, škrob a cukry</b> přes glukózu a <b>pyruvát</b> na <b>těkavé mastné kyseliny</b> – <b>acetát</b> (z vlákniny), <b>propionát</b> (ze škrobu) a <b>butyrát</b> – plus CO₂ a <b>metan</b>. TMK kryjí ~70 % energie krávy. Moc škrobu → laktát → <b>bachorová acidóza</b>.`,
  learn: [
    ["Sacharidy krmné dávky a jejich rozklad", R`${BACHOR}
<ul><li><b>Strukturní</b> (vláknina): <b>celulóza</b> (β-1,4), <b>hemicelulóza</b>, pektiny; lignin se nerozkládá. Pomalá fermentace (celulolytické bakterie: Ruminococcus, Fibrobacter).</li>
<li><b>Nestrukturní:</b> <b>škrob</b> (obiloviny, kukuřice), cukry (melasa, řepa) – rychlá fermentace (amylolytické bakterie, Streptococcus bovis).</li></ul>
${KR.chain([["celulóza, hemicelulóza, škrob", "mikrobiální celulázy, amylázy"], ["glukóza, pentózy", "glykolýza (mikrobi)"], ["PYRUVÁT", "", 0], ["ACETÁT (+CO₂, H₂) · PROPIONÁT (spotřebuje H₂) · BUTYRÁT", "metanogeny: CO₂ + 4 H₂ → CH₄", 1]], "Fermentace v bachoru")}
<p>Mikrobi tím získávají ATP pro sebe; pro krávu zbudou TMK. <b>Metan</b> = ztráta ~6–8 % energie (a skleníkový plyn).</p>`],
    ["Poměr TMK a acidóza", R`<table><tr><th>TMK</th><th>Podíl</th><th>Hlavní zdroj</th><th>Využití (otázka 113)</th></tr>
<tr><td><b>acetát</b> (C2)</td><td>~60–70 %</td><td>vláknina (seno, siláž)</td><td>energie, <b>mléčný tuk</b></td></tr>
<tr><td><b>propionát</b> (C3)</td><td>~15–25 %</td><td>škrob, koncentráty</td><td><b>glukoneogeneze</b> (laktóza)</td></tr>
<tr><td><b>butyrát</b> (C4)</td><td>~10–15 %</td><td>cukry, škrob</td><td>bachorový epitel → β-hydroxybutyrát</td></tr></table>
<p>Hodně vlákniny → víc acetátu (↑ tuk v mléce); hodně koncentrátu → víc propionátu (↓ tuk v mléce, ↑ hmotnost).</p>
<h3>Akutní bachorová acidóza (laktátová)</h3>
<ol><li>náhlý přísun škrobu/cukrů → přemnožení <b>Streptococcus bovis</b> → kyselina mléčná</li>
<li>pH ↓ na 6–5,5 → <b>Lactobacillus</b> → ještě víc laktátu (D- a L-), pH &lt; 5</li>
<li>hynou celulolytické bakterie a <b>nálevníci</b>, ↓ TMK, ↓ motilita</li>
<li>osmotický přesun vody do bachoru → <b>dehydratace</b>; vstřebání laktátu (D-laktát se pomalu metabolizuje) → <b>metabolická acidóza</b></li>
<li>poškození epitelu → rumenitida, endotoxiny, histamin → <b>laminitida</b>, jaterní abscesy</li></ol>
<p><b>Subakutní (SARA):</b> pH 5,5–5,8 opakovaně; ↓ tuku v mléce, laminitida. Prevence: dost strukturní vlákniny (přežvykování → sliny), postupná změna krmiva.</p>`]
  ],
  quiz: [
    ["Která TMK převládá v bachoru při krmení senem?", ["acetát", "propionát", "butyrát", "laktát"], "~60–70 %."],
    ["Propionát vzniká hlavně z:", ["škrobu (koncentráty)", "celulózy", "bílkovin", "tuků"], "Glukogenní TMK."],
    ["Který mikroorganismus spouští laktátovou acidózu bachoru?", ["Streptococcus bovis", "Ruminococcus", "metanogeny", "nálevníci"], "Pak laktobacily."],
    ["Proč při bachorové acidóze vzniká dehydratace?", ["osmoticky se voda přesune do bachoru", "kráva méně pije", "zvrací", "ledviny vylučují vodu"], "Laktát a glukóza zvýší osmolalitu."],
    ["Metan v bachoru vzniká z:", ["CO₂ a H₂", "acetátu přímo", "propionátu", "laktátu"], "Metanogenní archea."]
  ],
  exam: R`<ol><li><b>Sacharidy krmiva:</b> strukturní (celulóza, hemicelulóza, pektiny) × nestrukturní (škrob, cukry).</li>
<li><b>Rozklad:</b> mikrobiální enzymy → glukóza → pyruvát → TMK + CO₂ + H₂ → CH₄ (metanogeny).</li>
<li><b>TMK:</b> acetát 60–70 % (vláknina), propionát 15–25 % (škrob), butyrát 10–15 %; ~70 % energie.</li>
<li><b>Vliv krmiva</b> na poměr TMK a mléčný tuk.</li>
<li><b>Bachorová acidóza:</b> škrob → S. bovis → laktát → pH ↓ → laktobacily, úhyn nálevníků, dehydratace, metabolická acidóza, laminitida; SARA.</li></ol>`,
  cards: [
    ["TMK v bachoru", R`Acetát 60–70 % (vláknina, mléčný tuk), propionát 15–25 % (škrob, glukóza), butyrát 10–15 % (epitel, BHB).`, 1],
    ["Akutní bachorová acidóza", R`Škrob → S. bovis → laktát → pH ↓ → laktobacily, úhyn nálevníků, dehydratace, acidóza, laminitida.`, 1]
  ]
});

BQ(3, {
  n: 113, kind: "Přežvýkavci", t: "Metabolismus TMK (acetát, propionát, butyrát), laktát",
  task: "Metabolismus TMK (acetát, propionát, butyrát) v organismu přežvýkavců, specifika metabolismu laktátu.",
  idea: R`TMK se vstřebají bachorovou stěnou. <b>Butyrát</b> se změní už v epitelu na <b>β-hydroxybutyrát</b>, <b>propionát</b> játra skoro celý vychytají na <b>glukoneogenezi</b> (hlavní zdroj glukózy!), <b>acetát</b> projde játry a slouží periferii jako palivo a materiál pro <b>tuk a mléčný tuk</b>. Laktát jde do jater na glukózu.`,
  learn: [
    ["Tři TMK, tři osudy", R`<div class="cards">
<div class="card"><h4>Acetát</h4><p>Játry projde (játra ho skoro nevyužijí) → periferie: sval, srdce, <b>tuková tkáň a mléčná žláza</b>. Aktivace: acetát + CoA + ATP → acetyl-CoA (<b>acetyl-CoA-syntetáza</b>, ATP → AMP = 2 ATP) → Krebsův cyklus (12 ATP, čistě ~10) nebo <b>syntéza MK</b> (mléčný tuk, depotní tuk). Přežvýkavci mají málo ATP-citrátlyázy → staví tuk z acetátu, ne z glukózy.</p></div>
<div class="card"><h4>Propionát</h4><p>Vychytají ho <b>játra</b> (~90 %): propionyl-CoA → methylmalonyl-CoA (biotin) → <b>sukcinyl-CoA</b> (B12, Co) → oxalacetát → PEP → <b>glukóza</b>. Kryje 50–75 % glukózy dojnice (laktóza!). Stimuluje sekreci inzulinu. Energeticky ~17–18 ATP/mol.</p></div>
<div class="card"><h4>Butyrát</h4><p>Už v <b>epitelu bachoru</b> se z většiny přemění na <b>β-hydroxybutyrát</b> (ketolátka) – palivo pro epitel; v krvi BHB pro sval, srdce, mléčnou žlázu (syntéza MK – startér C4). Stimuluje růst bachorových papil. ~27 ATP/mol.</p></div></div>
${KR.chain([["propionát", "+CoA, ATP"], ["propionyl-CoA", "karboxyláza, biotin"], ["methylmalonyl-CoA", "mutáza, B12 (Co)", 0], ["sukcinyl-CoA → oxalacetát", "PEP-karboxykináza"], ["GLUKÓZA", "", 1]], "Propionát → glukóza v játrech")}`],
    ["Laktát u přežvýkavců", R`<ul><li><b>Zdroje:</b> bachorová fermentace (hlavně při přebytku škrobu – D- i L-laktát), anaerobní glykolýza ve svalu a erytrocytech, přeměna propionátu v epitelu (malé množství).</li>
<li><b>Osud:</b> L-laktát → játra → pyruvát → <b>glukoneogeneze</b> (Coriho cyklus); D-laktát (bakteriální) se metabolizuje pomalu → hromadí se → <b>D-laktátová acidóza</b> (neurologické příznaky; i u telat s průjmem).</li>
<li>V bachoru ho za normálních podmínek spotřebují mikrobi (Megasphaera, Selenomonas → propionát).</li>
<li><b>Bachorová acidóza</b> – otázka 112.</li></ul>
<p><b>Shrnutí:</b> acetát = <b>lipogenní</b>, propionát = <b>glukogenní</b>, butyrát = <b>ketogenní</b>.</p>`]
  ],
  quiz: [
    ["Která TMK je glukogenní?", ["propionát", "acetát", "butyrát", "žádná"], "Přes sukcinyl-CoA."],
    ["Kde se butyrát mění na β-hydroxybutyrát?", ["v epitelu bachoru", "v mléčné žláze", "ve svalu", "v ledvinách"], "Ketogenní TMK."],
    ["Acetát se využívá hlavně:", ["v periferii jako palivo a na syntézu tuku (mléčný tuk)", "v játrech na glukózu", "v bachoru na metan", "na syntézu bílkovin"], "Lipogenní."],
    ["Jaký prvek je nutný pro přeměnu propionátu na glukózu?", ["kobalt (B12)", "selen", "měď", "zinek"], "Methylmalonyl-CoA-mutáza."],
    ["Proč je D-laktát nebezpečný?", ["metabolizuje se pomalu a hromadí se", "nelze ho vstřebat", "je glukogenní", "neokyseluje"], "D-laktátová acidóza."]
  ],
  exam: R`<ol><li><b>Vstřebání:</b> bachorová stěna; TMK ~70 % energie.</li>
<li><b>Acetát:</b> projde játry; acetyl-CoA-syntetáza; energie (sval, srdce), syntéza MK (tuk, mléčný tuk) – lipogenní.</li>
<li><b>Propionát:</b> játra; propionyl-CoA → methylmalonyl-CoA (biotin) → sukcinyl-CoA (B12/Co) → OAA → glukóza – glukogenní; inzulin.</li>
<li><b>Butyrát:</b> epitel bachoru → BHB – ketogenní; palivo, papily.</li>
<li><b>Laktát:</b> fermentace, glykolýza; L → játra (glukoneogeneze); D – pomalý, acidóza.</li></ol>`,
  cards: [
    ["Osud TMK", R`Acetát → periferie, tuk a mléčný tuk. Propionát → játra, glukóza. Butyrát → epitel, β-hydroxybutyrát.`, 0],
    ["Laktát u přežvýkavců", R`L-laktát → játra, glukoneogeneze; D-laktát (bakteriální) pomalu → D-laktátová acidóza.`, 1]
  ]
});

BQ(3, {
  n: 114, kind: "Přežvýkavci", t: "Metabolismus dusíkatých látek u přežvýkavců",
  task: "Metabolismus dusíkatých látek u přežvýkavců (dieta, bachorové trávení, absorpce, metabolismus močoviny).",
  idea: R`Bachoroví mikrobi rozloží bílkoviny krmiva i <b>nebílkovinný dusík (NPN, močovina)</b> na <b>amoniak</b> a z něj (s energií z cukrů) postaví <b>mikrobiální bílkovinu</b> – tu pak kráva stráví ve slezu a střevě. Přebytek NH₃ jde do jater na <b>močovinu</b>, která se částečně <b>vrací slinami a stěnou do bachoru</b> (recyklace N).`,
  learn: [
    ["Dusík v bachoru", R`${BACHOR}
${KR.chain([["bílkoviny krmiva (degradovatelné) + NPN (močovina)", "mikrobiální proteázy, ureáza"], ["peptidy, AK", "deaminace"], ["AMONIAK (NH₃)", "+ 2-oxokyseliny, energie (ATP z cukrů)", 0], ["MIKROBIÁLNÍ BÍLKOVINA", "→ slez, tenké střevo → AK", 1]], "Dusík v bachoru")}
<ul><li><b>Dieta:</b> bílkoviny <b>degradovatelné v bachoru</b> (RDP) × <b>nedegradovatelné (bypass, RUP)</b> – projdou do slezu a střeva; <b>NPN</b> (močovina, amonné soli) mikrobi umí využít.</li>
<li>Mikrobiální bílkovina má dobrou biologickou hodnotu, pokryje velkou část potřeby AK.</li>
<li><b>Synchronizace</b> N a energie: bez dost fermentovatelných cukrů mikrobi NH₃ nezabudují → NH₃ se vstřebá.</li>
<li>Optimální NH₃ v bachoru ~5–25 mg/dl.</li></ul>`],
    ["Vstřebání, močovina, recyklace", R`<ul><li><b>NH₃</b> se vstřebává bachorovou stěnou (víc při vyšším pH – neionizovaný) → portální krev → <b>játra</b> → <b>močovinový cyklus</b> → močovina.</li>
<li><b>Recyklace močoviny</b>: močovina z krve → <b>slinami</b> a přímo <b>stěnou bachoru</b> (bakterie s ureázou na epitelu) zpět do bachoru → NH₃ pro mikroby. Při nízkobílkovinné dietě se recykluje až ~70 % → šetření N (adaptace na chudé pastviny); ledviny ji víc resorbují.</li>
<li><b>Mikrobiální bílkovina a bypass</b> se tráví ve <b>slezu</b> (pepsin, HCl) a <b>tenkém střevě</b> (pankreatické proteázy) → AK se vstřebají jako u monogastrů. Nukleové kyseliny mikrobů → puriny → alantoin v moči (marker syntézy mikrobiální bílkoviny).</li>
<li><b>Močovina v mléce</b> (MUN) – ukazatel zásobení N a energie u dojnic.</li></ul>
<p><b>Otrava močovinou / amoniakem:</b> příliš NPN najednou (nebo bez adaptace) → NH₃ ↑, pH bachoru ↑ → rychlé vstřebání → játra nestíhají → <b>hyperamonémie</b>: křeče, tympanie, úhyn během hodin. Léčba: ocet (okyselení bachoru), studená voda.</p>`]
  ],
  quiz: [
    ["Z čeho mikrobi bachoru stavějí bílkovinu?", ["z amoniaku, 2-oxokyselin a energie z cukrů", "jen z bílkovin krmiva beze změny", "z močoviny přímo bez rozkladu", "z tuků"], "NPN se dá využít."],
    ["Jak se močovina vrací do bachoru?", ["slinami a přes stěnu bachoru", "žlučí", "mlékem", "nevrací se"], "Recyklace N."],
    ["Co je bypass protein?", ["bílkovina, kterou mikrobi v bachoru nerozloží", "mikrobiální bílkovina", "močovina", "bílkovina slin"], "Tráví se ve slezu a střevě."],
    ["Otrava močovinou se projeví:", ["hyperamonémií", "hypoglykémií", "ketózou", "hypokalcémií"], "NH₃ ↑."],
    ["Co ukazuje močovina v mléce?", ["zásobení dusíkem a energií", "zánět mléčné žlázy", "obsah tuku", "deficit Ca"], "MUN."]
  ],
  exam: R`<ol><li><b>Dieta:</b> RDP, RUP (bypass), NPN.</li>
<li><b>Bachor:</b> proteázy, deaminace → NH₃; NH₃ + 2-oxokyseliny + energie → mikrobiální bílkovina; synchronizace N a energie.</li>
<li><b>Absorpce:</b> NH₃ stěnou bachoru → játra → močovina; mikrobiální a bypass bílkovina → slez (pepsin) → střevo → AK.</li>
<li><b>Recyklace močoviny:</b> sliny, stěna bachoru (ureáza); šetření N.</li>
<li><b>Praxe:</b> MUN, alantoin, otrava močovinou (hyperamonémie, alkalický bachor).</li></ol>`,
  cards: [
    ["Recyklace močoviny u přežvýkavců", R`Močovina z jater → sliny a stěna bachoru → ureáza → NH₃ → mikrobiální bílkovina.`, 1],
    ["Otrava močovinou", R`Moc NPN → NH₃ ↑, pH bachoru ↑ → rychlé vstřebání → hyperamonémie, křeče, úhyn.`, 1]
  ]
});

BQ(3, {
  n: 115, kind: "Přežvýkavci", t: "Metabolismus lipidů u přežvýkavců, specifika lipogeneze",
  task: "Metabolismus lipidů u přežvýkavců (dieta, bachorové trávení, absorpce) a specifika lipogenese.",
  idea: R`Krmivo přežvýkavců má málo tuku (hlavně galaktolipidy a nenasycené MK). Mikrobi tuky <b>hydrolyzují</b> a nenasycené MK <b>biohydrogenují</b> (vznikají trans-MK a CLA, nakonec stearová) → proto je tuk přežvýkavců tvrdý a nasycený. <b>Lipogeneze</b> běží hlavně v tukové tkáni z <b>acetátu</b> (ne z glukózy), NADPH dodá isocitrátdehydrogenáza.`,
  learn: [
    ["Bachor: hydrolýza a biohydrogenace", R`<ul><li><b>Dieta:</b> píce – <b>galaktolipidy</b>, fosfolipidy; semena – triacylglyceroly; převaha <b>linolové a α-linolenové</b> kyseliny. Tuk v sušině jen ~2–5 % (nad ~6–7 % tlumí fermentaci vlákniny).</li>
<li><b>Lipolýza</b> mikrobiálními lipázami → volné MK + glycerol a galaktóza (ty zfermentují na TMK).</li>
<li><b>Biohydrogenace</b> nenasycených MK (mikrobi se tak zbavují H₂ a chrání se před toxickými PUFA): linolová (C18:2 cis-9,12) → izomerace na <b>konjugovanou linolovou (CLA, cis-9, trans-11)</b> → <b>vakcenová (trans-11 C18:1)</b> → <b>stearová (C18:0)</b>.</li>
<li>Mikrobi sami syntetizují MK s <b>lichým a rozvětveným řetězcem</b> (z propionátu, valinu…).</li>
<li>Chráněné tuky (Ca-mýdla) projdou bachorem nezměněné.</li></ul>
${KR.chain([["linolová C18:2 (cis-9, cis-12)", "izomeráza"], ["CLA (cis-9, trans-11)", "redukce"], ["vakcenová trans-11 C18:1", "redukce (pomalejší)"], ["STEAROVÁ C18:0", "", 1]], "Biohydrogenace v bachoru")}`],
    ["Absorpce a lipogeneze", R`<ul><li><b>Absorpce:</b> do duodena přichází hlavně <b>volné nasycené MK</b> navázané na částice krmiva (málo TAG, málo 2-MAG). Micely tvoří žlučové soli a <b>lysolecitin</b> (z pankreatické šťávy a žluči); vstřebávání hlavně v jejunu; v enterocytu resyntéza TAG (přes glycerol-3-P, protože chybí 2-MAG) → <b>chylomikrony a VLDL</b> → lymfa.</li>
<li>Vysoká účinnost vstřebání nasycených MK díky lysolecitinu.</li></ul>
<p><b>Specifika lipogeneze:</b></p>
<ul><li>Hlavní místo je <b>tuková tkáň</b> (a laktující mléčná žláza), <b>ne játra</b>.</li>
<li>Substrát <b>acetát</b> (a β-hydroxybutyrát), ne glukóza – přežvýkavci mají málo <b>ATP-citrátlyázy</b> a jablečného enzymu → glukózu šetří pro laktózu a mozek.</li>
<li><b>NADPH</b> hlavně z cytosolové <b>isocitrátdehydrogenázy</b> (a pentózového cyklu).</li>
<li>Glukóza slouží hlavně na <b>glycerol-3-P</b>.</li>
<li>Játra mají malou kapacitu tvořit <b>VLDL</b> → při mobilizaci tuku snadno <b>steatóza</b> (otázka 116).</li>
<li>Maso a mléko obsahují CLA a trans-MK (vakcenová).</li></ul>`]
  ],
  quiz: [
    ["Co je biohydrogenace?", ["mikrobiální nasycení dvojných vazeb nenasycených MK", "syntéza MK z acetátu", "hydrolýza TAG", "oxidace MK v játrech"], "Konečně stearová."],
    ["Konečný produkt biohydrogenace linolové kyseliny je:", ["stearová", "olejová", "palmitová", "arachidonová"], "Přes CLA a vakcenovou."],
    ["Hlavní substrát lipogeneze u přežvýkavců:", ["acetát", "glukóza", "propionát", "laktát"], "Málo ATP-citrátlyázy."],
    ["Hlavní místo lipogeneze u přežvýkavců:", ["tuková tkáň", "játra", "sval", "bachor"], "A mléčná žláza."],
    ["Odkud mají přežvýkavci NADPH pro syntézu MK?", ["z cytosolové isocitrátdehydrogenázy (a pentózového cyklu)", "z jablečného enzymu hlavně", "z β-oxidace", "z glykolýzy"], "Specifikum."]
  ],
  exam: R`<ol><li><b>Dieta:</b> málo tuku; galaktolipidy, PUFA (linolová, linolenová).</li>
<li><b>Bachor:</b> lipolýza → MK + glycerol/galaktóza (→ TMK); biohydrogenace: linolová → CLA → vakcenová → stearová; mikrobiální liché/rozvětvené MK.</li>
<li><b>Absorpce:</b> volné nasycené MK, micely s lysolecitinem, jejunum; resyntéza TAG přes glycerol-3-P → chylomikrony, VLDL.</li>
<li><b>Lipogeneze:</b> tuková tkáň a mléčná žláza; z acetátu (BHB); málo ATP-citrátlyázy; NADPH z isocitrát-DH; glukóza → glycerol-3-P; játra málo VLDL.</li></ol>`,
  cards: [
    ["Biohydrogenace", R`Linolová → CLA (cis-9, trans-11) → vakcenová (trans-11) → stearová. Proto tvrdý, nasycený tuk.`, 0],
    ["Lipogeneze přežvýkavců", R`Tuková tkáň a mléčná žláza; z acetátu a BHB; NADPH z isocitrát-DH; glukóza jen na glycerol-3-P.`, 1]
  ]
});

BQ(3, {
  n: 116, kind: "Přežvýkavci", t: "Ketolátky u přežvýkavců, lipomobilizační syndrom, ketóza",
  task: "Metabolismus ketolátek u přežvýkavců (zdroje, vznik, lipomobilizační syndrom, ketóza).",
  idea: R`Přežvýkavci mají ketolátky i normálně (<b>butyrát → β-hydroxybutyrát</b> v bachorové stěně). Problém nastane na začátku laktace: <b>negativní energetická bilance</b> → masivní lipolýza → játra jsou zahlcená MK, chybí oxalacetát (glukóza jde do mléka) → <b>ketóza</b>; když játra nestíhají poslat tuk ven ve VLDL → <b>lipomobilizační syndrom</b> (ztučnělá játra).`,
  learn: [
    ["Zdroje a vznik", R`<ul><li><b>Zdroje:</b> <b>butyrát</b> (epitel bachoru → BHB), <b>NEMK z lipolýzy</b> (játra → β-oxidace → acetyl-CoA → ketolátky), ketogenní AK (Leu, Lys, Phe, Tyr, Trp), acetát (málo).</li>
<li><b>Vznik v játrech:</b> 2 acetyl-CoA → acetoacetyl-CoA → HMG-CoA (HMG-CoA-syntáza) → <b>acetacetát</b> ⇄ <b>β-hydroxybutyrát</b>; acetacetát → <b>aceton</b> (→ isopropanol).</li>
<li><b>Využití:</b> sval, srdce, ledviny, <b>mléčná žláza</b> (BHB = startér syntézy mléčného tuku).</li></ul>
${KR.chain([["začátek laktace: potřeba energie ↑, příjem krmiva ↓", "negativní energetická bilance (NEB)"], ["↓ inzulin, ↑ glukagon, GH, adrenalin", "LIPOLÝZA → NEMK", 0], ["játra: β-oxidace → acetyl-CoA", "oxalacetát spotřebován glukoneogenezí (laktóza)"], ["KETOGENEZE → BHB, acetacetát, aceton", "→ KETÓZA", 3], ["MK → TAG, málo VLDL", "→ STEATÓZA (lipomobilizační syndrom)", 3]], "Proč dojnice dostane ketózu a ztučnělá játra")}`],
    ["Ketóza a lipomobilizační syndrom", R`<div class="cards"><div class="card"><h4>Ketóza</h4><ul>
<li>Nejčastěji <b>2.–6. týden po porodu</b>, vysokoprodukční dojnice (často v dobré kondici).</li>
<li><b>Primární</b> (NEB) × <b>sekundární</b> (snížený příjem krmiva kvůli jiné nemoci – metritida, dislokace slezu).</li>
<li><b>Subklinická:</b> BHB v krvi ≥ 1,2 mmol/l; <b>klinická</b> ≥ ~3 mmol/l.</li>
<li><b>Příznaky:</b> ↓ žravost (odmítá jadrné krmivo), ↓ mléka, hubnutí, acetonový zápach dechu a mléka, nervová forma (olizování, slepota, agrese).</li>
<li><b>Laboratoř:</b> ↑ BHB, ↑ NEMK (&gt; 0,7 mmol/l), <b>hypoglykémie</b>, ketolátky v moči a mléce (proužky), ↑ AST.</li>
<li><b>Terapie:</b> glukóza i.v., <b>propylenglykol</b> per os (glukogenní), glukokortikoidy, úprava dávky; prevence – kondice při zaprahnutí (BCS 3–3,5), přechodné krmení.</li></ul></div>
<div class="card"><h4>Lipomobilizační syndrom („syndrom tlustých krav“)</h4><ul>
<li>Překrmené krávy v zaprahnutí → po porodu obří lipolýza (úbytek hmotnosti &gt; 10 %).</li>
<li>Játra MK oxidují, dělají ketolátky, ale hlavně <b>reesterifikují na TAG</b>; přežvýkavci mají <b>malou kapacitu VLDL</b> → tuk zůstane → <b>steatóza</b> → selhání jater (1.–2. týden po porodu), kóma, úhyn.</li>
<li><b>Laboratoř:</b> ↑ NEMK, ↑ BHB, ↑ AST, GLDH, bilirubin, ↓ cholesterol, albumin, glukóza.</li>
<li>Podobně <b>březostní toxémie</b> ovcí a koz (dvojčata, konec březosti).</li></ul></div></div>`]
  ],
  quiz: [
    ["Kdy nejčastěji vzniká ketóza dojnic?", ["2.–6. týden po porodu", "v zaprahnutí", "na konci laktace", "před porodem 2 měsíce"], "Negativní energetická bilance."],
    ["Hranice subklinické ketózy (BHB v krvi):", ["≥ 1,2 mmol/l", "≥ 0,1 mmol/l", "≥ 10 mmol/l", "≥ 5 g/l"], "Klinická ~3 mmol/l."],
    ["Proč přežvýkavci snadno dostanou ztučnělá játra?", ["mají malou kapacitu tvořit a exportovat VLDL", "nemají β-oxidaci", "nemají lipázy", "netvoří ketolátky"], "TAG zůstává v hepatocytech."],
    ["Odkud pochází β-hydroxybutyrát i u zdravých přežvýkavců?", ["z butyrátu v epitelu bachoru", "z laktózy", "z propionátu", "z acetátu v játrech"], "Fyziologicky."],
    ["Proč se při ketóze podává propylenglykol?", ["je glukogenní (zdroj glukózy)", "je ketogenní", "snižuje lipolýzu přímo", "zvyšuje VLDL"], "Doplní oxalacetát/glukózu."]
  ],
  exam: R`<ol><li><b>Zdroje:</b> butyrát (epitel → BHB), NEMK z lipolýzy (játra), ketogenní AK.</li>
<li><b>Vznik:</b> játra – β-oxidace → acetyl-CoA → HMG-CoA → acetacetát, BHB, aceton; OAA spotřebován glukoneogenezí.</li>
<li><b>Ketóza:</b> NEB po porodu (2.–6. týden); primární/sekundární; subklinická BHB ≥ 1,2; hypoglykémie, ↓ mléka, aceton; terapie glukóza, propylenglykol.</li>
<li><b>Lipomobilizační syndrom:</b> tlusté krávy, lipolýza → reesterifikace, malá kapacita VLDL → steatóza → selhání jater; NEMK, BHB, AST ↑.</li>
<li>Březostní toxémie ovcí.</li></ol>`,
  cards: [
    ["Ketóza dojnic – laboratoř", R`↑ BHB (≥ 1,2 subklinicky), ↑ NEMK, hypoglykémie, ketolátky v moči a mléce.`, 1],
    ["Lipomobilizační syndrom", R`Překrmená kráva → lipolýza → TAG v játrech (málo VLDL) → steatóza → selhání jater po porodu.`, 1]
  ]
});

BQ(3, {
  n: 117, kind: "Mléčná žláza", t: "Syntéza laktózy v mléčné žláze",
  task: "Syntéza laktózy v mléčné žláze (metabolická dráha, prekursory, faktory ovlivňující koncentraci).",
  idea: R`Laktóza (glukóza + galaktóza) vzniká v <b>Golgiho aparátu</b> epitelu mléčné žlázy: část glukózy z krve se přes UDP-glukózu převlékne na <b>UDP-galaktózu</b> a <b>laktózasyntáza</b> (galaktosyltransferáza + <b>α-laktalbumin</b>) ji spojí s glukózou. Laktóza <b>osmoticky táhne vodu</b>, takže určuje <b>objem mléka</b>.`,
  learn: [
    ["Dráha a prekurzory", R`${KR.chain([["glukóza z krve (GLUT1)", "hexokináza"], ["glukóza-6-P → glukóza-1-P", "+ UTP"], ["UDP-glukóza", "UDP-galaktóza-4-epimeráza"], ["UDP-galaktóza (do Golgi)", "+ glukóza: LAKTÓZASYNTÁZA", 0], ["LAKTÓZA + UDP", "sekreční vezikuly → alveol", 1]], "Syntéza laktózy")}
<ul><li><b>Laktózasyntáza</b> = <b>galaktosyltransferáza</b> (normálně připojuje galaktózu na bílkoviny) + <b>α-laktalbumin</b> (mění její specifitu na volnou glukózu; sám je bílkovina mléka).</li>
<li><b>Prekurzor = glukóza</b> z krve (mléčná žláza ji neumí vyrobit, nemá glukóza-6-fosfatázu). Na 1 l mléka ~70 g glukózy.</li>
<li>U <b>přežvýkavců</b> pochází glukóza z <b>jaterní glukoneogeneze</b> (hlavně z <b>propionátu</b>, dále AK, laktát, glycerol) – mléčná žláza spotřebuje 60–85 % glukózy dojnice.</li>
<li>Laktóza nemůže zpět přes membránu → v Golgi osmoticky přitáhne vodu.</li></ul>`],
    ["Faktory ovlivňující koncentraci", R`<ul><li><b>Koncentrace laktózy je nejstálejší složka</b> mléka (~4,6–4,9 % u krávy) – protože s laktózou jde voda, množství laktózy určuje <b>objem</b> mléka, ne koncentraci.</li>
<li><b>Hormony:</b> <b>prolaktin</b> (↑ α-laktalbumin, start laktace), inzulin, glukokortikoidy, GH (přes IGF-1); <b>progesteron</b> v březosti α-laktalbumin tlumí (pokles progesteronu před porodem spouští laktaci).</li>
<li><b>Dostupnost glukózy</b> – energie a propionát v krmivu (koncentráty ↑); NEB → méně mléka.</li>
<li><b>Enzymy:</b> množství α-laktalbuminu a galaktosyltransferázy; genetika, plemeno, druh (lidské a kobylí mléko ~6–7 %, ploutvonožci téměř 0).</li>
<li><b>Mastitida</b> → ↓ laktózy (poškozený epitel, laktóza uniká do krve, Na⁺ a Cl⁻ do mléka – ↑ vodivost); konec laktace ↓.</li></ul>
<p><b>Praxe:</b> laktózová intolerance dospělých koček a psů (málo laktázy).</p>`]
  ],
  quiz: [
    ["Kde se syntetizuje laktóza?", ["v Golgiho aparátu epitelu mléčné žlázy", "v játrech", "v cytosolu", "v alveolu mimo buňku"], "Sekreční vezikuly."],
    ["Co mění specifitu galaktosyltransferázy na glukózu?", ["α-laktalbumin", "β-laktoglobulin", "kasein", "prolaktin přímo"], "Laktózasyntáza."],
    ["Hlavní prekurzor glukózy pro laktózu u dojnice:", ["propionát (glukoneogeneze)", "acetát", "butyrát", "glukóza ze střeva"], "Játra."],
    ["Proč je koncentrace laktózy v mléce stálá?", ["laktóza osmoticky táhne vodu – určuje objem", "je pufrovaná", "tvoří micely", "je vázaná na kasein"], "Množství laktózy = objem."],
    ["Mastitida způsobí:", ["↓ laktózy a ↑ Na⁺, Cl⁻ v mléce", "↑ laktózy", "↑ kaseinu", "beze změn"], "Poškozený epitel."]
  ],
  exam: R`<ol><li><b>Dráha:</b> glukóza (GLUT1) → G6P → G1P → UDP-glukóza → (epimeráza) UDP-galaktóza → Golgi: + glukóza → laktóza (laktózasyntáza = galaktosyltransferáza + α-laktalbumin).</li>
<li><b>Prekurzor:</b> glukóza z krve; přežvýkavci – glukoneogeneze z propionátu (AK, laktát, glycerol).</li>
<li><b>Význam:</b> osmotický regulátor objemu mléka; energie mláďat.</li>
<li><b>Faktory:</b> prolaktin, inzulin, kortikoidy, progesteron (−); dostupnost glukózy/propionátu; α-laktalbumin; druh, plemeno, fáze laktace; mastitida ↓.</li></ol>`,
  cards: [
    ["Laktózasyntáza", R`Galaktosyltransferáza + α-laktalbumin (prolaktin); UDP-galaktóza + glukóza → laktóza; Golgi.`, 0],
    ["Laktóza a objem mléka", R`Laktóza osmoticky táhne vodu → určuje objem; koncentrace je nejstálejší složka mléka.`, 1]
  ]
});

BQ(3, {
  n: 118, kind: "Mléčná žláza", t: "Dusíkaté látky v mléce a syntéza mléčných proteinů",
  task: "Dusíkaté látky obsažené v mléce a syntéza mléčných proteinů (prekursory, faktory ovlivňující koncentraci).",
  idea: R`Bílkoviny mléka (~3,2–3,5 % u krávy) jsou z ~80 % <b>kaseiny</b> (micely s Ca a fosfátem) a ~20 % <b>syrovátkové bílkoviny</b> (β-laktoglobulin, α-laktalbumin, imunoglobuliny, sérový albumin, laktoferin). Kaseiny a laktoglobuliny vyrábí mléčná žláza <b>z aminokyselin krve</b>, Ig a albumin přecházejí z krve. Plus <b>NPN</b> (močovina, …).`,
  learn: [
    ["Dusíkaté látky mléka", R`<table><tr><th>Skupina</th><th>Zástupci</th><th>Původ, význam</th></tr>
<tr><td><b>kaseiny</b> (~80 %)</td><td>αs1, αs2, β, κ-kasein</td><td>syntéza v mléčné žláze; fosfoproteiny; <b>micely</b> s Ca²⁺ a fosfátem (zdroj Ca a P pro mládě); κ-kasein na povrchu stabilizuje micelu; chymozin štěpí κ-kasein → srážení (sýr, slez telete)</td></tr>
<tr><td><b>syrovátkové</b> (~20 %)</td><td><b>β-laktoglobulin</b> (u přežvýkavců hlavní; v lidském mléce chybí – alergen), <b>α-laktalbumin</b> (laktózasyntáza), sérový albumin, <b>imunoglobuliny</b>, laktoferin, lysozym, enzymy (laktoperoxidáza, ALP, lipáza)</td><td>β-LG, α-LA syntéza v žláze; Ig a albumin přecházejí z krve (Ig receptorem FcRn – hodně v kolostru)</td></tr>
<tr><td><b>NPN</b> (~5 % N)</td><td><b>močovina</b>, kreatin, kreatinin, AK, peptidy, kyselina orotová, amoniak</td><td>z krve; <b>MUN</b> = ukazatel výživy (N a energie)</td></tr></table>
<p>Kasein je alergen a v mléce koček a psů ho je víc; lidské mléko má víc syrovátkových bílkovin.</p>`],
    ["Syntéza a faktory", R`${KR.chain([["aminokyseliny z krve (esenciální přímo, neesenciální i syntézou)", "transportéry bazolaterální membrány"], ["ribozomy hrubého ER", "translace, signální peptid"], ["Golgi: fosforylace kaseinu (kinázy), glykosylace κ-kaseinu", "+ Ca²⁺, fosfát → micely", 0], ["sekreční vezikuly → exocytóza do alveolu", "", 1]], "Syntéza mléčných bílkovin")}
<ul><li><b>Prekurzory:</b> AK z krve (limitující u dojnic <b>lysin a methionin</b>); neesenciální AK žláza dotvoří z glukózy, acetátu; energie ATP.</li>
<li>Řízení: <b>prolaktin</b> (exprese kaseinů – JAK/STAT5), inzulin, glukokortikoidy, GH/IGF-1; <b>mTOR</b> (AK, inzulin).</li></ul>
<p><b>Faktory ovlivňující koncentraci:</b> druh a plemeno (jersey víc), genetika (varianty κ-kaseinu, β-kasein A1/A2), <b>fáze laktace</b> (kolostrum velmi mnoho – Ig; po vrcholu laktace ↑), <b>výživa</b> (energie – propionát, metabolizovatelná bílkovina, Lys a Met; NEB ↓), sezóna a teplota, zdraví (<b>mastitida</b>: ↓ kaseinu, ↑ sérových bílkovin a proteolýza – plazmin).</p>`]
  ],
  quiz: [
    ["Hlavní bílkovina kravského mléka je:", ["kasein", "β-laktoglobulin", "albumin", "IgG"], "~80 % bílkovin."],
    ["Která syrovátková bílkovina v lidském mléce chybí a je alergenem?", ["β-laktoglobulin", "α-laktalbumin", "laktoferin", "lysozym"], "Hlavní syrovátková u přežvýkavců."],
    ["Které bílkoviny mléka přecházejí z krve?", ["imunoglobuliny a sérový albumin", "kaseiny", "β-laktoglobulin", "α-laktalbumin"], "Ostatní syntéza v žláze."],
    ["Co stabilizuje kaseinovou micelu?", ["κ-kasein na povrchu", "laktóza", "β-laktoglobulin", "lipáza"], "Chymozin ho štěpí → srážení."],
    ["Limitující AK pro syntézu mléčných bílkovin u dojnic:", ["lysin a methionin", "glycin a alanin", "glutamát a aspartát", "serin a threonin"], "Chráněné AK v krmivu."]
  ],
  exam: R`<ol><li><b>Dusíkaté látky:</b> kaseiny (αs1, αs2, β, κ; micely s Ca a P), syrovátkové (β-LG, α-LA, albumin, Ig, laktoferin, enzymy), NPN (močovina, kreatin…).</li>
<li><b>Syntéza:</b> AK z krve → RER → Golgi (fosforylace kaseinu, glykosylace κ, micely) → exocytóza; Ig přes FcRn z krve.</li>
<li><b>Prekurzory:</b> AK (Lys, Met limitující), energie; řízení prolaktin, inzulin, kortikoidy, mTOR.</li>
<li><b>Faktory:</b> druh, plemeno, genetika, fáze laktace (kolostrum), výživa (energie, bílkovina, NEB), zdraví (mastitida), MUN.</li></ol>`,
  cards: [
    ["Bílkoviny mléka", R`Kaseiny ~80 % (micely s Ca, P); syrovátkové ~20 %: β-laktoglobulin, α-laktalbumin, albumin, Ig, laktoferin.`, 0],
    ["Původ mléčných bílkovin", R`Kaseiny, β-LG, α-LA – syntéza v žláze z AK krve. Ig a albumin – přestup z krve.`, 1]
  ]
});

BQ(3, {
  n: 119, kind: "Mléčná žláza", t: "Syntéza mléčného tuku",
  task: "Syntéza mléčného tuku (hlavní prekursory a jejich zdroje, faktory ovlivňující koncentraci).",
  idea: R`Mléčný tuk (TAG) má dva zdroje: <b>MK z krve</b> (z krmiva přes chylomikrony a VLDL – LPL, a z tukové tkáně – NEMK; dlouhé C16–C18) a <b>syntézu de novo</b> v mléčné žláze z <b>acetátu a β-hydroxybutyrátu</b> (krátké a střední C4–C14, část C16). Hodně vlákniny = víc acetátu = víc tuku v mléce.`,
  learn: [
    ["Prekurzory a jejich zdroje", R`<table><tr><th>Prekurzor</th><th>Zdroj</th><th>Co z něj vznikne</th></tr>
<tr><td><b>acetát</b></td><td>bachorová fermentace vlákniny</td><td>syntéza de novo MK C4–C14 (a část C16)</td></tr>
<tr><td><b>β-hydroxybutyrát</b></td><td>butyrát (epitel bachoru), ketogeneze</td><td>„startér“ – první 4 C (máselná kyselina je typická pro mléčný tuk přežvýkavců)</td></tr>
<tr><td><b>MK z TAG v chylomikronech a VLDL</b></td><td>krmivo, játra</td><td>C16, C18 (přes LPL v kapilárách žlázy)</td></tr>
<tr><td><b>NEMK</b></td><td>lipolýza tukové tkáně (NEB)</td><td>C16, C18:0, C18:1</td></tr>
<tr><td><b>glukóza</b></td><td>glukoneogeneze</td><td><b>glycerol-3-P</b> a NADPH (pentózový cyklus), ne acetyl-CoA</td></tr></table>`],
    ["Syntéza a faktory", R`${KR.chain([["acetát + BHB", "acetyl-CoA-syntetáza; ACC (biotin) → malonyl-CoA", 0], ["syntáza MK + thioesteráza II", "krátké a střední MK (C4–C14)"], ["+ MK z krve (LPL) · Δ9-desaturáza: stearová → olejová", "", 0], ["glycerol-3-P + 3 acyl-CoA → TAG (ER)", "lipidové kapénky"], ["sekrece obalená membránou → TUKOVÉ KULIČKY", "", 1]], "Syntéza mléčného tuku")}
<ul><li><b>NADPH</b> z pentózového cyklu a isocitrátdehydrogenázy.</li>
<li><b>Δ9-desaturáza</b> v žláze: stearová → olejová, vakcenová → CLA (cis-9, trans-11) – mléko je zdroj CLA.</li></ul>
<p><b>Faktory ovlivňující koncentraci tuku</b> (nejproměnlivější složka mléka, ~3,5–5 %):</p>
<ul><li><b>krmivo:</b> poměr objem/jadrná krmiva – dost <b>strukturní vlákniny</b> → acetát ↑ → tuk ↑; hodně koncentrátu → propionát ↑, inzulin ↑ a trans-10, cis-12 CLA z bachoru → <b>syndrom nízkého tuku v mléce</b> (milk fat depression), SARA</li>
<li><b>energetická bilance:</b> NEB na začátku laktace → NEMK → tuk ↑ (poměr tuk : bílkovina &gt; 1,5 = riziko ketózy)</li>
<li>hormony (GH ↑, inzulin ↓ pro žlázu – posílá MK do tuku; hormony štítné žlázy)</li>
<li>druh, plemeno (jersey), genetika, fáze laktace, dojení (konec dojení – víc tuku), sezóna, zdraví (mastitida)</li></ul>`]
  ],
  quiz: [
    ["Hlavní prekurzory syntézy de novo mléčného tuku:", ["acetát a β-hydroxybutyrát", "glukóza a laktát", "propionát", "aminokyseliny"], "Z bachoru."],
    ["Které MK vznikají v mléčné žláze de novo?", ["krátké a střední (C4–C14)", "jen C18", "jen nenasycené", "jen liché"], "Dlouhé přicházejí z krve."],
    ["K čemu slouží glukóza při syntéze mléčného tuku?", ["glycerol-3-P a NADPH", "acetyl-CoA pro MK", "je hlavní zdroj uhlíku MK", "nevyužívá se"], "Přežvýkavci glukózu šetří."],
    ["Co způsobí pokles tuku v mléce?", ["málo vlákniny a hodně koncentrátu", "hodně sena", "NEB", "přídavek tuku"], "Propionát, trans-10 CLA."],
    ["Poměr tuk : bílkovina > 1,5 na začátku laktace signalizuje:", ["riziko ketózy (NEB)", "acidózu bachoru", "mastitidu", "nadbytek bílkovin"], "Mobilizace tuku."]
  ],
  exam: R`<ol><li><b>Prekurzory:</b> acetát (vláknina, bachor), BHB (butyrát), MK z chylomikronů/VLDL (LPL), NEMK (lipolýza), glukóza (glycerol-3-P, NADPH).</li>
<li><b>Syntéza de novo:</b> acetyl-CoA → ACC → syntáza MK → C4–C14; BHB jako startér; NADPH; Δ9-desaturáza (olejová, CLA).</li>
<li><b>Esterifikace:</b> glycerol-3-P + acyl-CoA → TAG → kapénky → tukové kuličky s membránou.</li>
<li><b>Faktory:</b> strukturní vláknina (acetát) vs. koncentráty (propionát, MFD), energetická bilance (NEB ↑ tuk), hormony, plemeno, fáze laktace, dojení, mastitida; tuk : bílkovina.</li></ol>`,
  cards: [
    ["Původ MK v mléčném tuku", R`De novo z acetátu a BHB: C4–C14. Z krve (LPL, NEMK): C16–C18.`, 0],
    ["Pokles tuku v mléce", R`Málo strukturní vlákniny, hodně koncentrátu → propionát, inzulin, trans-10, cis-12 CLA.`, 1]
  ]
});

})();
