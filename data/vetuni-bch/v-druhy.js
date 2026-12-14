/* III. část – veterinární biochemie: druhové zvláštnosti, ryby, maso, mléko, med (otázky 120–132).
   Opravy proti skriptům: 123 – chrupavčité ryby si močovinu ponechávají; 130 – vaznost vody PSE nízká, DFD vysoká; 132 – limit vody v medu podle směrnice EU 20 %. */
(function () {
const R = String.raw;

BQ(3, {
  n: 120, kind: "Druhy", t: "Biochemické zvláštnosti metabolismu koní",
  task: "Biochemické zvláštnosti metabolismu koní (specifika metabolismu, metabolické poruchy koní s jejich biochemickými vztahy).",
  idea: R`Kůň je <b>nepřežvýkavý býložravec</b> se zadní fermentací (slepé střevo a tračník → TMK), malým žaludkem, bez žlučníku, nezvrací. Jednoduché cukry a škrob tráví v tenkém střevě, vlákninu v tlustém. Poruchy: <b>laminitida</b>, <b>EMS</b> (inzulinová dysregulace), <b>PSSM</b>, <b>PPID</b> (Cushing), rabdomyolýza, hyperlipémie poníků, atypická myopatie.`,
  learn: [
    ["Specifika metabolismu", R`<ul><li>Trávení <b>nejdřív enzymatické</b> (tenké střevo: cukry, škrob, bílkoviny, tuk), <b>pak mikrobiální</b> (slepé střevo a tračník: celulóza → <b>TMK</b> – až 70 % energie). Bílkovinu mikrobů tlustého střeva skoro nevyužije → <b>lysin</b> je 1. limitující AK.</li>
<li><b>Bez žlučníku</b> – žluč teče stále; kůň snese tuk v krmivu (až ~10 %).</li>
<li>Malý žaludek, žaludek nezvrací; sliny jen při žvýkání.</li>
<li>Sacharidy: <b>hydrolyzovatelné</b> (cukry, škrob → glukóza v tenkém střevě, ↑ glykémie a inzulin), <b>rychle fermentovatelné</b> (škrob, který unikl, fruktany jarní trávy → laktát, propionát → acidóza tračníku), <b>pomalu fermentovatelné</b> (celulóza → acetát, butyrát – bezpečné).</li>
<li>Vysoká aerobní kapacita svalu, velké zásoby glykogenu; slezina jako rezervoár erytrocytů (↑ Ht při námaze).</li>
<li>Fyziologicky vyšší <b>bilirubin</b> při hladovění; AST, SDH, GGT, CK jako markery.</li></ul>`],
    ["Metabolické poruchy", R`<table><tr><th>Porucha</th><th>Biochemie</th></tr>
<tr><td><b>laminitida</b></td><td>přetížení škrobem/fruktany → laktát, ↓ pH tračníku, úhyn bakterií → <b>endotoxiny</b>, aminy → poškození lamel kopyta; nebo <b>hyperinzulinémie</b> (EMS, PPID); endokrinní laminitida</td></tr>
<tr><td><b>EMS</b> (equinní metabolický syndrom)</td><td>obezita (regionální – hřeben krku), <b>inzulinová dysregulace</b> (hyperinzulinémie při normoglykémii), ↑ TAG, leptin → laminitida; plemena „easy keepers“ (poníci, araby)</td></tr>
<tr><td><b>PSSM</b> (myopatie z ukládání polysacharidů)</td><td>mutace <b>glykogensyntázy (GYS1)</b> – zvýšená aktivita → hromadění glykogenu a abnormálního polysacharidu ve svalu; quarter horse, appaloosa, chladnokrevníci; tying-up, ↑ CK, AST; dieta s málo škrobu, víc tuku</td></tr>
<tr><td><b>PPID</b> (Cushing koní)</td><td>adenom <b>pars intermedia</b> hypofýzy (ztráta dopaminergní inhibice) → ↑ POMC, <b>ACTH</b>, α-MSH → hirsutismus (dlouhá kudrnatá srst), atrofie svalů, PU/PD, inzulinová dysregulace, laminitida; dg. ACTH v plazmě</td></tr>
<tr><td><b>rabdomyolýza</b> („pondělní nemoc“, tying-up)</td><td>námaha po klidu na plné dávce → laktát, poškození svalu → <b>myoglobinurie</b>, ↑ CK, AST</td></tr>
<tr><td><b>hyperlipémie</b> poníků, oslů, miniaturních koní</td><td>NEB (hladovění, březost, nemoc) + inzulinová rezistence → masivní lipolýza → ↑ TAG (sérum mléčné), steatóza jater</td></tr>
<tr><td><b>atypická myopatie</b></td><td>javor klen (semena) – <b>hypoglycin A</b> → MCPA-CoA inhibuje acyl-CoA-dehydrogenázy (β-oxidace) → poškození posturálních a dýchacích svalů, ↑ CK, acylkarnitiny</td></tr></table>`]
  ],
  quiz: [
    ["Kde kůň fermentuje vlákninu?", ["ve slepém střevě a tračníku", "v žaludku", "v tenkém střevě", "v bachoru"], "Zadní fermentace."],
    ["Co je příčinou PSSM?", ["mutace glykogensyntázy (GYS1)", "deficit selenu", "nádor hypofýzy", "nadbytek fruktanů"], "Hromadění glykogenu."],
    ["PPID u koní je onemocnění:", ["pars intermedia hypofýzy s ↑ ACTH", "nadledvin", "pankreatu", "štítné žlázy"], "Hirsutismus."],
    ["Hlavní biochemický rys EMS:", ["inzulinová dysregulace (hyperinzulinémie)", "hypoglykémie", "deficit inzulinu", "hypokalcémie"], "→ laminitida."],
    ["Atypickou myopatii koní způsobuje:", ["hypoglycin A ze semen javoru klenu", "selen", "fruktany", "kapradí"], "Blok β-oxidace."]
  ],
  exam: R`<ol><li><b>Specifika:</b> nepřežvýkavý býložravec, zadní fermentace (TMK), bez žlučníku, nezvrací, lysin limitující; sacharidy hydrolyzovatelné / rychle / pomalu fermentovatelné.</li>
<li><b>Laminitida:</b> škrob/fruktany → laktát, endotoxiny; hyperinzulinémie.</li>
<li><b>EMS:</b> obezita, inzulinová dysregulace, TAG, leptin.</li>
<li><b>PSSM:</b> GYS1, glykogen ve svalu, CK.</li>
<li><b>PPID:</b> pars intermedia, ACTH, hirsutismus, inzulinová dysregulace.</li>
<li><b>Další:</b> rabdomyolýza (myoglobinurie), hyperlipémie poníků, atypická myopatie (hypoglycin A).</li></ol>`,
  cards: [
    ["Metabolické poruchy koní", R`Laminitida, EMS, PSSM (GYS1), PPID (ACTH), rabdomyolýza, hyperlipémie poníků, atypická myopatie (javor).`, 1],
    ["Tři typy sacharidů u koně", R`Hydrolyzovatelné (tenké střevo, glukóza), rychle fermentovatelné (laktát → laminitida), pomalu fermentovatelné (acetát – bezpečné).`, 0]
  ]
});

BQ(3, {
  n: 121, kind: "Druhy", t: "Biochemické zvláštnosti metabolismu králíků",
  task: "Biochemické zvláštnosti metabolismu králíků. Charakteristika trávení králíků. Energetický a dusíkový metabolismus králíků, metabolismus vápníku.",
  idea: R`Králík je <b>nepřežvýkavý býložravec</b> s velkým <b>slepým střevem</b>: tračník třídí vlákninu – velké částice odejdou jako tvrdé bobky, malé a mikrobi jdou do slepého střeva. Měkké <b>cékotrofy</b> (mikrobiální bílkovina, vitamíny B, K) králík sní. Energie z <b>TMK</b> (hlavně acetát a butyrát). Zvláštní je <b>vápník</b>: vstřebává ho bez regulace a přebytek vylučuje <b>močí</b>.`,
  learn: [
    ["Trávení a cékotrofie", R`<ul><li><b>Žaludek</b> malý, stále plný, pH ~1–2 (u kojených mláďat vyšší, „milk oil“ – antimikrobiální MK); nezvrací.</li>
<li><b>Tenké střevo</b>: enzymatické trávení (amyláza, proteázy, lipáza).</li>
<li><b>Slepé střevo</b> (~40 % objemu GIT, pH ~5,5–6,8): fermentace vlákniny → <b>TMK</b> (acetát ~60–80 %, <b>butyrát</b> víc než propionát), mikrobiální bílkovina, vitamíny B a K.</li>
<li><b>Tračník</b> (fusus coli) <b>separuje</b>: velké nestravitelné částice → <b>tvrdé bobky</b> (ve dne); malé částice a tekutina zpět do slepého střeva.</li>
<li><b>Cékotrofie:</b> v noci/ráno vylučuje <b>cékotrofy</b> (měkké, v hlenovém obalu) a přímo z řitě je sní → ~30 % bílkovin (mikrobiální), vitamíny B, K, TMK.</li>
<li>Průchod ~72 h (ale rychlá eliminace velkých částic). Potřebuje <b>hodně vlákniny</b> (motilita); málo vlákniny + hodně škrobu → <b>dysbióza, enterotoxémie</b> (Clostridium spiroforme), střevní stáza.</li></ul>`],
    ["Energie, dusík, vápník", R`<ul><li><b>Energie:</b> glukóza ze střeva + TMK ze slepého střeva (~30–40 % energie); játra glukoneogeneze; tuk ukládá.</li>
<li><b>Dusík:</b> bílkoviny krmiva + <b>mikrobiální bílkovina z cékotrofů</b> (recyklace N, močovina se vrací do slepého střeva); limitující AK <b>lysin, methionin</b>.</li>
<li><b>Vápník – unikátní:</b>
<ul><li>vstřebávání ze střeva <b>pasivní, téměř neregulované</b> (nezávislé na vitamínu D) → sérový Ca kolísá podle krmiva a je <b>vyšší než u jiných savců</b> (~3–4 mmol/l)</li>
<li>přebytek se vylučuje <b>ledvinami</b> (frakční exkrece Ca ~45 % oproti &lt; 2 % u jiných savců) → <b>hustá, krémová, zakalená moč</b> (uhličitan vápenatý)</li>
<li>při nadbytku Ca (vojtěška, granule) → <b>urolitiáza, „kalový“ měchýř</b> (sludge), kalcifikace</li></ul></li>
<li>Zuby rostou celý život – potřebují Ca, P a abrazi (seno).</li></ul>`]
  ],
  quiz: [
    ["Co jsou cékotrofy?", ["měkké bobky ze slepého střeva, které králík sní", "tvrdé bobky", "zbytky žaludku", "kameny v měchýři"], "Mikrobiální bílkovina, vitamíny."],
    ["Jak králík vstřebává vápník?", ["téměř bez regulace, nezávisle na vitamínu D", "jen přes kalcitriol", "vůbec ne", "jen v tlustém střevě"], "Přebytek do moči."],
    ["Proč má králík zakalenou krémovou moč?", ["vylučuje přebytek Ca jako uhličitan", "kvůli bílkovinám", "kvůli infekci", "kvůli bilirubinu"], "Fyziologické."],
    ["Které TMK převládají ve slepém střevě králíka?", ["acetát, pak butyrát (víc než propionát)", "propionát", "laktát", "jen butyrát"], "Na rozdíl od přežvýkavců."],
    ["Proč králík potřebuje hodně vlákniny?", ["pro motilitu a zdravou fermentaci", "kvůli vápníku", "kvůli vitamínu D", "kvůli zubům jen"], "Jinak dysbióza, stáza."]
  ],
  exam: R`<ol><li><b>Trávení:</b> malý žaludek (nezvrací), tenké střevo enzymaticky, velké slepé střevo – fermentace → TMK (acetát, butyrát), mikrobiální bílkovina, vit. B, K; tračník separuje částice.</li>
<li><b>Cékotrofie:</b> měkké bobky v noci → požírá → bílkovina, vitamíny.</li>
<li><b>Energie:</b> glukóza + TMK. <b>Dusík:</b> cékotrofy, recyklace; Lys, Met limitující.</li>
<li><b>Vápník:</b> pasivní neregulované vstřebávání, vysoký sérový Ca, vylučování močí (krémová moč), urolitiáza při nadbytku.</li>
<li><b>Poruchy:</b> málo vlákniny → dysbióza, enterotoxémie, stáza.</li></ol>`,
  cards: [
    ["Cékotrofie", R`Tračník třídí částice; měkké cékotrofy (mikrobiální bílkovina, vit. B, K) králík v noci sní.`, 0],
    ["Vápník u králíka", R`Vstřebává bez regulace (nezávisle na vit. D), vysoký sérový Ca, přebytek do moči → krémová moč, kameny.`, 1]
  ]
});

BQ(3, {
  n: 122, kind: "Druhy", t: "Biochemické zvláštnosti metabolismu prasat",
  task: "Biochemické zvláštnosti metabolismu prasat (specifika metabolismu, metabolické poruchy u prasat s jejich biochemickými vztahy).",
  idea: R`Prase je <b>monogastrický všežravec</b> (slinná amyláza, krátká fermentace v tlustém střevě) s rychlým růstem a ukládáním tuku. Typické poruchy: <b>morušové srdce</b> a hepatosis dietetica (deficit <b>vitamínu E a Se</b>), <b>toxicita železa</b> u selat s deficitem E, <b>anémie selat</b>, <b>hypoglykémie selat</b>, stresový syndrom (<b>PSS, maligní hypertermie</b>) a <b>mykotoxikózy</b> (zearalenon).`,
  learn: [
    ["Specifika", R`<ul><li><b>Trávení:</b> sliny s <b>α-amylázou</b> (škrob od úst), žaludek pH 1–2 (pepsin, u selat chymozin), tenké střevo intenzivní trávení, tlusté střevo fermentace (TMK ~10–20 % energie).</li>
<li><b>Lipidy:</b> tuk prasete odráží MK krmiva (monogastr – žádná biohydrogenace) → hodně nenasycených MK v krmivu = měkký tuk; lipogeneze hlavně v <b>tukové tkáni</b> z glukózy.</li>
<li><b>Bílkoviny:</b> rychlý růst, limitující <b>lysin</b> (pak Met, Thr, Trp).</li>
<li><b>Termoregulace:</b> nemají funkční potní žlázy ani hnědý tuk (selata bez UCP1) → citlivá na horko i chlad.</li>
<li><b>Selata:</b> málo zásob glykogenu a tuku, neumí dobře glukoneogenezi první dny; málo Fe (mléko chudé, rychlý růst).</li>
<li>Slabá <b>sulfatace</b> xenobiotik.</li></ul>`],
    ["Metabolické poruchy", R`<table><tr><th>Porucha</th><th>Biochemie</th></tr>
<tr><td><b>nemoc morušového srdce</b> (mulberry heart), hepatosis dietetica, NSD</td><td>deficit <b>vitamínu E a Se</b> (krmivo s PUFA, plesnivé obilí) → lipoperoxidace membrán → krvácení do myokardu, náhlý úhyn rychle rostoucích prasat</td></tr>
<tr><td><b>toxicita železa</b> u selat</td><td>injekce Fe dextranu při deficitu <b>vitamínu E</b> → volné Fe, Fentonova reakce → nekróza svalu v místě vpichu, kolaps; Fe podpoří i růst E. coli</td></tr>
<tr><td><b>anémie selat</b></td><td>deficit Fe (mléko chudé, rychlý růst, bez kontaktu s půdou) → mikrocytární hypochromní anémie; prevence Fe i.m. do 3. dne</td></tr>
<tr><td><b>hypoglykémie selat</b></td><td>první dny – málo glykogenu, nezralá glukoneogeneze; nedostatek mléka (MMA prasnice), chlad → hypoglykémie, křeče, úhyn</td></tr>
<tr><td><b>stresový syndrom prasat (PSS), maligní hypertermie</b></td><td>mutace <b>ryanodinového receptoru RYR1</b> (halotanový gen) → nekontrolovaný únik Ca²⁺ ze SR → kontrakce, glykolýza, laktát, teplo → hypertermie, acidóza, úhyn; maso <b>PSE</b> (otázka 130)</td></tr>
<tr><td><b>mykotoxikózy</b></td><td><b>zearalenon</b> (Fusarium, kukuřice) – estrogenní účinek (vulvovaginitida, poruchy cyklu); <b>T-2 toxin, DON</b> – inhibice proteosyntézy, odmítání krmiva, zvracení; aflatoxiny – játra; ochratoxin – ledviny</td></tr>
<tr><td>parakeratóza</td><td>deficit Zn (fytáty, nadbytek Ca)</td></tr></table>`]
  ],
  quiz: [
    ["Nemoc morušového srdce je způsobena deficitem:", ["vitamínu E a selenu", "železa", "zinku", "vitamínu B1"], "Lipoperoxidace."],
    ["Proč může injekce železa u selat zabít?", ["při deficitu vitamínu E volné Fe spustí oxidační poškození", "Fe je vždy toxické", "selata nemají transferin", "kvůli alergii"], "Fentonova reakce."],
    ["Maligní hypertermie prasat je mutace:", ["ryanodinového receptoru RYR1", "glykogensyntázy", "UCP1", "Na⁺/K⁺-ATPázy"], "Halotanový gen."],
    ["Zearalenon působí jako:", ["estrogen", "inhibitor proteosyntézy", "hepatotoxin", "nefrotoxin"], "Fusarium."],
    ["Proč jsou selata náchylná k hypoglykémii?", ["mají málo glykogenu a nezralou glukoneogenezi", "mají nadbytek inzulinu", "nemají GLUT1", "neumí trávit laktózu"], "První dny."]
  ],
  exam: R`<ol><li><b>Specifika:</b> monogastr, všežravec, slinná amyláza, krátká fermentace; tuk odráží MK krmiva; lysin limitující; bez potních žláz a hnědého tuku; selata – málo Fe, glykogenu.</li>
<li><b>Vit. E/Se:</b> morušové srdce, hepatosis dietetica, NSD.</li>
<li><b>Fe:</b> anémie selat; toxicita Fe při deficitu vit. E.</li>
<li><b>Hypoglykémie selat.</b></li>
<li><b>PSS/MH:</b> RYR1, Ca²⁺, laktát, hypertermie, PSE maso.</li>
<li><b>Mykotoxiny:</b> zearalenon (estrogen), T-2, DON, aflatoxiny, ochratoxin; parakeratóza (Zn).</li></ol>`,
  cards: [
    ["Poruchy prasat – přehled", R`Morušové srdce (E, Se), toxicita Fe, anémie a hypoglykémie selat, PSS (RYR1), zearalenon, parakeratóza (Zn).`, 1],
    ["Stresový syndrom prasat", R`Mutace RYR1 → únik Ca²⁺ ze SR → kontrakce, laktát, teplo → hypertermie, PSE maso.`, 1]
  ]
});

BQ(3, {
  n: 123, kind: "Ryby", t: "Metabolismus amoniaku u ryb, autointoxikace",
  task: "Metabolismus amoniaku u ryb. Transport a detoxikace amoniaku u ryb. Důvody a mechanismus autointoxikace ryb amoniakem.",
  idea: R`Ryby jsou <b>amonotelní</b>: konečný produkt dusíku je <b>NH₃</b>, který vylučují hlavně <b>žábrami</b> do vody (difuzí NH₃, výměnou NH₄⁺/Na⁺, Rh proteiny). V krvi ho přenášejí jako <b>glutamin</b>. Když je ve vodě vysoké pH, hodně NH₃ nebo málo O₂, ryba ho nedostane ven → <b>autointoxikace</b>. <b>Chrupavčité ryby</b> (žraloci) si naopak močovinu nechávají jako osmolyt.`,
  learn: [
    ["Vznik, transport, vylučování", R`<ul><li><b>Vznik:</b> ryby jedí hodně bílkovin a používají AK jako palivo → transaminace a <b>deaminace</b> (GDH) hlavně v játrech → NH₃.</li>
<li><b>Transport:</b> NH₃ + 2-oxoglutarát → glutamát → + NH₃ → <b>glutamin</b> (glutaminsyntetáza) → krví k žábrám → glutamináza → NH₃ ven; 2-oxoglutarát se vrací do jater.</li>
<li><b>Vylučování (~80–90 % žábrami):</b> pasivní difuze NH₃ (gradient udržuje okyselení vrstvy vody u žaber – CO₂ → H⁺ → NH₄⁺, „amonná past“), <b>Rh glykoproteiny</b> (kanály pro NH₃), výměna NH₄⁺ za Na⁺; zbytek ledvinami (NH₄⁺, močovina).</li>
<li>Sladkovodní ryby ~90 % N jako amoniak, ~10 % močovina; mořské kostnaté ~70/30.</li>
<li><b>Chrupavčité ryby</b> (žraloci, rejnoci) tvoří <b>močovinu</b> (ornitinový cyklus) a <b>ponechávají si ji v těle</b> spolu s TMAO jako osmolyt (izoosmotické s mořem); TMAO chrání bílkoviny před denaturací močovinou. (Ve skriptech je to obráceně – opraveno.)</li></ul>`],
    ["Autointoxikace amoniakem", R`<p><b>Toxický je volný NH₃</b> (neionizovaný, prochází membránami), ne NH₄⁺. Jeho podíl roste s <b>pH a teplotou</b> vody.</p>
<p><b>Důvody autointoxikace:</b></p>
<ul><li><b>vysoké pH vody</b> (&gt; ~8,5–9; fotosyntéza řas v létě, vápnění) → NH₃ nemůže ven (gradient se obrátí), ryba ho naopak přijímá</li>
<li><b>vysoká koncentrace NH₃/NH₄⁺ ve vodě</b> (přerybnění, krmení, rozklad, hnojení, transport v uzavřených nádobách)</li>
<li><b>málo O₂</b>, vysoká teplota, poškozené žábry (parazité, bakteriální nemoci žaber)</li>
<li>po krmení (proteiny) a při stresu</li></ul>
${KR.chain([["↑ pH nebo ↑ NH₃ ve vodě", "NH₃ z krve nemůže ven"], ["↑ NH₃ v krvi a tkáních", "", 3], ["mozek: NH₃ + 2-OG → Glu → Gln", "↓ 2-oxoglutarát → ↓ ATP; glutamin → edém"], ["poškození žaber (hyperplazie), ↓ přenos O₂, acidóza tkání", "křeče, ztráta rovnováhy, úhyn", 3]], "Mechanismus autointoxikace")}
<p><b>Projevy:</b> neklid, výskoky, křeče, ztráta rovnováhy, poškozené žábry, úhyn. <b>Prevence:</b> kontrola pH a NH₃, okysličení, méně krmiva, výměna vody.</p>`]
  ],
  quiz: [
    ["Kostnaté ryby vylučují dusík hlavně jako:", ["amoniak žábrami", "močovinu ledvinami", "kyselinu močovou", "alantoin"], "Amonotelní."],
    ["Jak se amoniak přenáší krví ryby k žábrám?", ["jako glutamin", "jako močovina", "volně jako NH₃", "na albuminu"], "Glutaminsyntetáza."],
    ["Co nejvíc zvyšuje toxicitu amoniaku ve vodě?", ["vysoké pH a teplota", "nízké pH", "nízká teplota", "vysoký O₂"], "Víc neionizovaného NH₃."],
    ["Co dělají s močovinou chrupavčité ryby?", ["ponechávají si ji v těle jako osmolyt", "vylučují ji žábrami", "netvoří ji", "mění ji na kyselinu močovou"], "Spolu s TMAO."],
    ["Proč NH₃ škodí mozku ryby?", ["spotřebuje 2-oxoglutarát a glutamin způsobí edém", "blokuje komplex IV", "váže hemoglobin", "zvyšuje glykémii"], "Jako u savců."]
  ],
  exam: R`<ol><li><b>Vznik:</b> deaminace AK (játra), ryby – hodně bílkovin jako palivo.</li>
<li><b>Transport:</b> glutamin (glutaminsyntetáza) → žábry (glutamináza).</li>
<li><b>Vylučování:</b> žábry – difuze NH₃, Rh proteiny, výměna NH₄⁺/Na⁺; ledviny. Chrupavčité ryby – močovina ponechána (+ TMAO).</li>
<li><b>Autointoxikace:</b> vysoké pH a teplota, vysoký NH₃ ve vodě, málo O₂, poškozené žábry → NH₃ v těle ↑ → mozek (2-OG, glutamin, edém), žábry → křeče, úhyn.</li></ol>`,
  cards: [
    ["Amoniak u ryb", R`Amonotelní; transport jako glutamin; vylučování žábrami (Rh proteiny, NH₄⁺/Na⁺).`, 0],
    ["Autointoxikace ryb amoniakem", R`Vysoké pH (fotosyntéza), vysoký NH₃ ve vodě, málo O₂ → NH₃ nemůže ven → křeče, úhyn.`, 1]
  ]
});

BQ(3, {
  n: 124, kind: "Ryby", t: "Metabolismus bílkovin, sacharidů a lipidů u ryb, protimrazové látky",
  task: "Metabolismus bílkovin, sacharidů a lipidů u ryb (trávicí enzymy, glykémie, glykogen, (hepato)pankreas, lipidy a mastné kyseliny u ryb). Biologické protimrazové látky u ryb.",
  idea: R`Ryby jsou <b>poikilotermní</b> (metabolismus řídí teplota vody), jako palivo upřednostňují <b>bílkoviny a tuky</b>, cukry zpracovávají špatně (dlouhá hyperglykémie). Kaprovité nemají žaludek a mají <b>hepatopankreas</b>. Tuky ryb jsou bohaté na <b>ω-3 PUFA</b> (EPA, DHA). Polární ryby mají <b>protimrazové glykoproteiny</b>.`,
  learn: [
    ["Trávení a bílkoviny", R`<ul><li>V ústech enzymy nejsou; <b>dravé</b> ryby mají žaludek (pepsin, HCl – víc než savci), <b>kaprovité</b> (kapr) <b>žaludek nemají</b> – trávení v neutrálním prostředí, proteázy pankreatu a střeva; část enzymů dodá přirozená potrava (zooplankton).</li>
<li><b>Pankreas</b> je často roztroušený v játrech = <b>hepatopankreas</b> (kapr) nebo kolem pylorických přívěsků; enzymy trypsin, chymotrypsin, elastáza, kolagenáza, lipáza, amyláza (býložraví víc).</li>
<li><b>Bílkoviny:</b> vysoká potřeba (30–55 % krmiva), hlavní zdroj energie spolu s tukem; plazmatické bílkoviny ~20–40 g/l; konečný produkt NH₃ (otázka 123).</li>
<li>Intenzita metabolismu roste s <b>teplotou vody</b> (Q₁₀ ~2–3), řídí ji i tyroxin, fotoperioda.</li></ul>`],
    ["Sacharidy a lipidy", R`<div class="cards"><div class="card"><h4>Sacharidy</h4><ul><li>Ryby jsou „intolerantní ke glukóze“: po krmení dlouhá <b>hyperglykémie</b> (málo glukokinázy, slabá odpověď na inzulin); dravé ryby nejhůř, býložravé (kapr, tilápie) lépe.</li>
<li>Glykémie ~2–10 mmol/l, při stresu (kortizol, katecholaminy) prudce ↑ – <b>ukazatel stresu</b>.</li>
<li><b>Glykogen</b> v játrech a svalu; bílý sval pro únik (anaerobně → laktát, pomalé splácení), červený sval aerobní.</li>
<li>Glukoneogeneze z AK je výrazná.</li></ul></div>
<div class="card"><h4>Lipidy</h4><ul><li>Hlavní zásobní a energetický zdroj; ukládání v játrech (treska), svalu (losos, sleď), podkoží, kolem orgánů.</li>
<li>Bohaté na <b>ω-3 PUFA</b> – <b>EPA (20:5) a DHA (22:6)</b> (z fytoplanktonu potravním řetězcem); mořské ryby víc ω-3, sladkovodní víc ω-6.</li>
<li>Vysoké PUFA udrží membrány tekuté v chladné vodě (homeoviskózní adaptace); citlivé na oxidaci (žluknutí, potřeba vitamínu E).</li>
<li>Vosky (estery) u hlubinných ryb.</li></ul></div></div>
<h3>Biologické protimrazové látky</h3>
<ul><li><b>AFGP</b> (antifreeze glykoproteiny – opakování Ala-Ala-Thr s disacharidem; antarktické ryby, treska) a <b>AFP</b> (protimrazové proteiny I–IV; platýsi, ryby arktických moří).</li>
<li>Vážou se na povrch drobných krystalků ledu a <b>brání jejich růstu</b> → snižují bod mrazu tělních tekutin (termální hystereze) bez změny bodu tání.</li>
<li>Další mechanismy: <b>glycerol</b>, <b>TMAO</b>, močovina, glukóza (koljuška) jako osmolyty.</li></ul>`]
  ],
  quiz: [
    ["Které ryby nemají žaludek?", ["kaprovité", "pstruh", "štika", "tuňák"], "Trávení v neutrálním prostředí."],
    ["Co je hepatopankreas?", ["pankreatická tkáň roztroušená v játrech", "zvláštní žaludek", "orgán produkce žluči jen", "endokrinní žláza"], "Kapr."],
    ["Proč mají ryby po krmení dlouhou hyperglykémii?", ["málo glukokinázy a slabá odpověď na inzulin", "nadbytek glukagonu", "nemají glykogen", "glukóza se nevstřebává"], "Intolerance glukózy."],
    ["Typické MK rybího tuku:", ["EPA a DHA (ω-3)", "máselná", "stearová", "trans-MK"], "Z fytoplanktonu."],
    ["Jak fungují protimrazové glykoproteiny?", ["vážou se na krystalky ledu a brání jejich růstu", "zvyšují bod tání", "rozpouštějí led", "zvyšují teplotu těla"], "Termální hystereze."]
  ],
  exam: R`<ol><li><b>Obecně:</b> poikilotermní, metabolismus podle teploty vody; palivo bílkoviny a tuky.</li>
<li><b>Trávení:</b> žaludek u dravých (pepsin, HCl), kaprovité bez žaludku; hepatopankreas; trypsin, chymotrypsin, lipáza, amyláza.</li>
<li><b>Bílkoviny:</b> vysoká potřeba, energie, NH₃.</li>
<li><b>Sacharidy:</b> intolerance glukózy, glykémie jako marker stresu, glykogen, glukoneogeneze.</li>
<li><b>Lipidy:</b> zásoba (játra, sval), ω-3 PUFA (EPA, DHA), tekutost membrán.</li>
<li><b>Protimrazové látky:</b> AFGP, AFP (vazba na krystaly ledu), glycerol, TMAO.</li></ol>`,
  cards: [
    ["Ryby a sacharidy", R`Intolerance glukózy (málo glukokinázy, slabý inzulin); glykémie stoupá při stresu.`, 1],
    ["Protimrazové látky ryb", R`AFGP a AFP – vážou se na krystaly ledu a brání růstu; glycerol, TMAO.`, 1]
  ]
});

BQ(3, {
  n: 125, kind: "Ryby", t: "Biochemické markery zátěže vodního prostředí, endokrinní disruptory",
  task: "Biochemické markery (ukazatele) zátěže vodního prostředí u ryb. Endokrinní disruptory.",
  idea: R`Biomarkery jsou látky v těle ryby, jejichž změna <b>včas prozradí kontaminaci vody</b>: <b>vitellogenin</b> u samců (estrogeny), inhibice <b>acetylcholinesterázy</b> (organofosfáty, karbamáty), <b>ALA a ALAD</b> (olovo), <b>metalothioneiny</b> (kovy), <b>cytochrom P450 1A / EROD</b> (PAH, PCB, dioxiny), antioxidační enzymy a MDA (oxidační stres). <b>Endokrinní disruptory</b> napodobují nebo ruší hormony.`,
  learn: [
    ["Biomarkery", R`<table><tr><th>Biomarker</th><th>Co ukazuje</th><th>Princip</th></tr>
<tr><td><b>vitellogenin</b> (VTG)</td><td>xenoestrogeny</td><td>prekurzor žloutkových bílkovin tvořený v játrech samic po estradiolu; u <b>samců a juvenilních</b> se objeví jen po expozici estrogenům</td></tr>
<tr><td><b>acetylcholinesteráza</b> ↓</td><td>organofosfáty, karbamáty</td><td>inhibice AChE v mozku a svalu → hromadění ACh</td></tr>
<tr><td><b>ALA ↑, ALAD ↓</b></td><td>olovo</td><td>Pb blokuje ALA-dehydratázu → ALA v krvi a moči</td></tr>
<tr><td><b>metalothioneiny</b> ↑</td><td>Cd, Cu, Zn, Hg</td><td>bílkoviny bohaté na cystein, vážou kovy, indukce v játrech a žábrách</td></tr>
<tr><td><b>CYP1A, EROD</b> ↑</td><td>PAH, PCB, dioxiny</td><td>indukce cytochromu P450 přes Ah receptor (fáze I)</td></tr>
<tr><td>GST, UDP-GT</td><td>organické polutanty</td><td>fáze II biotransformace</td></tr>
<tr><td>SOD, kataláza, GPx, glutathion, <b>MDA</b></td><td>oxidační stres (kovy, pesticidy)</td><td>antioxidační obrana a lipoperoxidace</td></tr>
<tr><td>glykémie, kortizol, laktát</td><td>stres (nespecifické)</td><td></td></tr>
<tr><td>methemoglobin</td><td>dusitany</td><td>oxidace Hb (hnědá krev)</td></tr></table>`],
    ["Endokrinní disruptory", R`<ul><li><b>Definice:</b> exogenní látky, které <b>narušují hormonální systém</b> – napodobují hormony (agonisté), blokují receptory (antagonisté), mění syntézu, transport nebo odbourání hormonů.</li>
<li><b>Příklady:</b> syntetické estrogeny (<b>ethinylestradiol</b> z antikoncepce – přes čistírny), přirozené estrogeny (estradiol, estron z odpadů a statkových hnojiv), <b>bisfenol A</b>, alkylfenoly (nonylfenol z detergentů), ftaláty, <b>PCB</b>, DDT, dioxiny, organocíničité látky (<b>TBT</b> – imposex u plžů), atrazin, fytoestrogeny, některé léky.</li>
<li><b>Účinky:</b> <b>feminizace samců</b> (vitellogenin, intersex – oocyty ve varlatech), snížená plodnost, poruchy štítné žlázy, změny chování; až vymření populace. Nejvíc postiženy ryby s krátkým životním cyklem a ryby pod výpustmi čistíren.</li>
<li><b>Biomarker</b>: hlavně <b>vitellogenin</b> u samců; histologie gonád.</li></ul>`]
  ],
  quiz: [
    ["Vitellogenin u samců ryb ukazuje na:", ["expozici xenoestrogenům", "otravu olovem", "organofosfáty", "nedostatek O₂"], "Estrogen-indukovaný."],
    ["Inhibice acetylcholinesterázy ukazuje na:", ["organofosfáty a karbamáty", "kadmium", "PCB", "dusitany"], "Pesticidy."],
    ["Biomarker expozice olovu:", ["↑ ALA, ↓ ALA-dehydratázy", "↑ vitellogenin", "↑ EROD", "↓ AChE"], "Syntéza hemu."],
    ["Co indukují PAH a dioxiny?", ["CYP1A (EROD)", "metalothioneiny", "vitellogenin", "AChE"], "Ah receptor."],
    ["Ethinylestradiol ve vodě způsobí:", ["feminizaci samců ryb", "methemoglobinémii", "inhibici AChE", "nic"], "Endokrinní disruptor."]
  ],
  exam: R`<ol><li><b>Biomarker:</b> časná změna v organismu po expozici polutantům.</li>
<li><b>Příklady:</b> vitellogenin (xenoestrogeny), AChE ↓ (organofosfáty, karbamáty), ALA/ALAD (Pb), metalothioneiny (Cd, Cu, Hg), CYP1A/EROD (PAH, PCB, dioxiny), GST, antioxidační enzymy a MDA (oxidační stres), glykémie, kortizol (stres), MetHb (dusitany).</li>
<li><b>Endokrinní disruptory:</b> definice, příklady (ethinylestradiol, BPA, nonylfenol, ftaláty, PCB, DDT, TBT), účinky (feminizace, intersex, plodnost), vitellogenin jako marker.</li></ol>`,
  cards: [
    ["Biomarkery ryb", R`Vitellogenin (estrogeny), AChE (organofosfáty), ALA/ALAD (Pb), metalothioneiny (kovy), EROD (PAH, PCB).`, 0],
    ["Endokrinní disruptory", R`Ethinylestradiol, bisfenol A, nonylfenol, ftaláty, PCB, TBT → feminizace, intersex, ↓ plodnosti.`, 1]
  ]
});

BQ(3, {
  n: 126, kind: "Druhy", t: "Biochemické zvláštnosti ptáků (dna, diabetes, Ca/P)",
  task: "Biochemické zvláštnosti metabolismu ptáků. Vybraná metabolická onemocnění u ptáků (dna, diabetes mellitus, poruchy kalciofosfátového metabolismu).",
  idea: R`Ptáci jsou <b>urikotelní</b> (dusík jako <b>kyselina močová</b>), mají <b>vyšší glykémii a teplotu</b>, metabolismus řídí víc <b>glukagon</b> než inzulin, mají renální portální systém a jaderné erytrocyty. Snáška klade obrovské nároky na <b>vápník</b> (dřeňová kost). Typické nemoci: <b>dna</b>, poruchy Ca/P (metabolické onemocnění kostí, hypokalcémie žakovců), hypervitaminóza D, diabetes (vzácný).`,
  learn: [
    ["Zvláštnosti metabolismu", R`<ul><li><b>Dusík:</b> kyselina močová (játra; xantinoxidáza) – málo rozpustná, šetří vodu (vejce!), vylučuje se tubulární sekrecí (nezávisle na hydrataci) → v krvi se měří <b>kyselina močová</b>, ne močovina a kreatinin.</li>
<li><b>Sacharidy:</b> glykémie 11–25 mmol/l, <b>glukagon dominuje</b> (granivorní), málo citliví na inzulin; GLUT4 chybí nebo málo; glukoneogeneze aktivní.</li>
<li><b>Lipidy:</b> lipogeneze hlavně v <b>játrech</b> (ne v tuku); ve snášce játra tvoří <b>vitellogenin</b> a VLDL pro žloutek (estrogeny) → fyziologická hyperlipidémie samic.</li>
<li>Teplota 40–42 °C, vysoký bazální metabolismus; erytrocyty s jádrem; plíce se vzdušnými vaky (jednosměrný tok).</li>
<li><b>Vápník:</b> <b>dřeňová (medulární) kost</b> se před snáškou plní Ca (estrogeny) → zásoba pro skořápku (CaCO₃, ~2 g Ca na vejce); kalcitonin, PTH, kalcitriol; ↑ celkový Ca ve snášce (vázaný na vitellogenin).</li>
<li>Renální portální systém, žluč s biliverdinem.</li></ul>`],
    ["Onemocnění", R`<div class="cards"><div class="card"><h4>Dna</h4><p>Hyperurikémie (poškození ledvin – nefrotoxiny, deficit vitamínu A, nadbytek bílkovin a Ca, dehydratace, aminoglykosidy) → krystaly <b>urátu sodného</b>:</p>
<ul><li><b>kloubní</b> – tofy na kloubech nohou, kulhání (papoušci)</li>
<li><b>viscerální</b> – bílé povlaky na seróze perikardu, jater, ledvin; náhlý úhyn (drůbež), dg. až pitvou</li></ul>
<p>Terapie: tekutiny, alopurinol (opatrně), méně bílkovin.</p></div>
<div class="card"><h4>Kalcio-fosfátový metabolismus</h4><ul>
<li><b>Metabolické onemocnění kostí</b> (nutriční sekundární hyperparatyreóza): semena (slunečnice – málo Ca, hodně P a tuku), málo UV-B a vitamínu D₃ → měkké kosti, zlomeniny, deformity, poruchy snášky.</li>
<li><b>Hypokalcemický syndrom žakovců</b> (papoušek šedý) – křeče, pády.</li>
<li><b>Zadržení vejce, tenké skořápky</b> u nosnic a ptáků v chovu.</li>
<li><b>Hypervitaminóza D₃</b> – ara, kakadu, žako, tukani, holubi citliví → kalcifikace ledvin a cév.</li>
<li>Rachitida kuřat, osteoporóza nosnic (klecová únava).</li></ul></div>
<div class="card"><h4>Diabetes mellitus</h4><p>Vzácný; perzistentní hyperglykémie (&gt; ~45 mmol/l) a glukosurie; spíš <b>nadbytek glukagonu</b> (granivorní) než deficit inzulinu; častější u tukanů (ovoce), korel, andulek (nádory, pankreatitida). Polyurie, polydipsie.</p></div></div>`]
  ],
  quiz: [
    ["Konečný produkt dusíku u ptáků:", ["kyselina močová", "močovina", "amoniak", "alantoin"], "Urikotelní."],
    ["Který hormon dominuje v regulaci glykémie granivorních ptáků?", ["glukagon", "inzulin", "kortizol", "adrenalin"], "Málo citliví na inzulin."],
    ["Co je dřeňová kost?", ["zásoba Ca pro skořápku vajec", "kostní dřeň", "zóna růstu", "kost s tukem"], "Estrogeny."],
    ["Viscerální dna se projeví:", ["urátovými povlaky na serózách, často náhlým úhynem", "kulháním", "průjmem", "ztrátou peří"], "Dg. pitvou."],
    ["Kteří ptáci jsou citliví na hypervitaminózu D₃?", ["ara, kakadu, žako, tukani", "kur domácí", "kachny", "pštrosi"], "Kalcifikace."]
  ],
  exam: R`<ol><li><b>Zvláštnosti:</b> urikotelní (kyselina močová, tubulární sekrece), vysoká glykémie a teplota, glukagon dominuje, lipogeneze v játrech, vitellogenin, jaderné erytrocyty, dřeňová kost, renální portální systém.</li>
<li><b>Dna:</b> hyperurikémie (ledviny, dehydratace, bílkoviny) → urát sodný – kloubní, viscerální.</li>
<li><b>Ca/P:</b> metabolické onemocnění kostí (semena, UV-B, vit. D), hypokalcémie žakovců, zadržení vejce, hypervitaminóza D₃.</li>
<li><b>Diabetes:</b> vzácný, hyperglukagonémie, tukani, korely.</li></ol>`,
  cards: [
    ["Ptáci – dusík", R`Kyselina močová (tubulární sekrece); měří se urát, ne urea a kreatinin. Dna kloubní a viscerální.`, 0],
    ["Ptáci – vápník", R`Dřeňová kost (estrogeny) pro skořápku; MBD na semenech; hypokalcémie žakovců; hypervitaminóza D₃.`, 1]
  ]
});

BQ(3, {
  n: 127, kind: "Druhy", t: "Biochemické zvláštnosti plazů (Ca/P, dna)",
  task: "Biochemické zvláštnosti metabolismu plazů. Faktory ovlivňující metabolismus plazů. Vybraná metabolická onemocnění u plazů (poruchy vápníku a fosforu, dna).",
  idea: R`Plazi jsou <b>ektotermní</b>: rychlost metabolismu závisí na <b>teplotě prostředí</b> (preferované optimum, POTZ), mají nízký bazální metabolismus, tolerují hypoxii a jsou převážně <b>urikotelní</b>. Většina nemocí v chovu je z chovatelských chyb: <b>metabolické onemocnění kostí</b> (málo Ca, UV-B, vit. D₃), <b>dna</b>, hypovitaminóza A, jaterní lipidóza.`,
  learn: [
    ["Metabolismus a co ho ovlivňuje", R`<ul><li><b>Teplota:</b> ektotermní; každý druh má <b>preferované optimální teplotní pásmo</b> (např. 25–35 °C); při nižší teplotě klesá trávení, imunita, účinnost léků → anorexie, infekce.</li>
<li><b>UV-B světlo:</b> nutné pro syntézu <b>vitamínu D₃</b> v kůži (hlavně býložravci a denní ještěři).</li>
<li><b>Voda:</b> šetření – suchozemští plazi vylučují <b>kyselinu močovou</b> (urikotelní), vodní želvy i močovinu a amoniak.</li>
<li><b>Kyslík:</b> nízká spotřeba, snášejí <b>hypoxii</b> (anaerobní glykolýza, vysoká pufrační kapacita – želvy uloží laktát do krunýře) – potápění, hibernace.</li>
<li><b>Krev:</b> jaderné erytrocyty; hodnotí se celková bílkovina, glukóza, <b>kyselina močová</b>, AST, CK, Ca, P (močovina a kreatinin ne).</li>
<li><b>Reprodukce:</b> vitellogeneze → velký vzestup Ca, bílkovin a lipidů u samic.</li>
<li>Další: sezóna, hibernace (brumace), výživa (býložraví, hmyzožraví, masožraví), stres.</li></ul>`],
    ["Onemocnění", R`<div class="cards"><div class="card"><h4>Metabolické onemocnění kostí (MBD)</h4><p>= <b>nutriční sekundární hyperparatyreóza</b>: krmivo s málo Ca a nadbytkem P (hmyz, salát, maso bez kostí), málo <b>UV-B</b> a vitamínu D₃ → hypokalcémie → <b>PTH</b> → resorpce kostí → <b>měkké, deformované kosti</b> (gumová čelist leguánů), zlomeniny, měkký krunýř želv, tremor, křeče, zadržení vajec. Prevence: Ca : P ≥ 1,5–2 : 1, UV-B lampa, dusting hmyzu Ca.</p>
<p>Opak: <b>hypervitaminóza D</b> a nadbytek Ca → kalcifikace.</p></div>
<div class="card"><h4>Dna</h4><p>Hyperurikémie při <b>dehydrataci</b>, poškození ledvin, nadbytku bílkovin u býložravců (želvy krmené granulemi pro psy), nefrotoxické léky → krystaly urátů v kloubech (<b>kloubní dna</b>) a orgánech (<b>viscerální</b>; ledviny, perikard). Terapie: hydratace, alopurinol.</p></div>
<div class="card"><h4>Další</h4><ul><li><b>hypovitaminóza A</b> (vodní želvy) – otoky víček, skvamózní metaplazie epitelu</li>
<li><b>jaterní lipidóza</b> (želvy, leguáni) – obezita, anorexie, vitellogeneze</li>
<li>hypoglykémie, deficit B1 (krokodýli a hadi krmení rybami s thiaminázou)</li></ul></div></div>`]
  ],
  quiz: [
    ["Co nejvíc ovlivňuje metabolismus plazů?", ["teplota prostředí", "inzulin", "délka srsti", "kyslík vždy"], "Ektotermie."],
    ["Proč plazi potřebují UV-B?", ["pro syntézu vitamínu D₃ v kůži", "pro trávení", "pro tvorbu glukózy", "pro melanin"], "Jinak MBD."],
    ["MBD plazů je v podstatě:", ["nutriční sekundární hyperparatyreóza", "primární hyperparatyreóza", "hypervitaminóza D", "dna"], "Málo Ca, UV, D₃."],
    ["Které látky se u suchozemských plazů hodnotí jako ukazatel ledvin?", ["kyselina močová", "kreatinin", "močovina", "SDMA"], "Urikotelní."],
    ["Častá příčina dny u želv:", ["dehydratace a nadbytek bílkovin", "nedostatek tuku", "nedostatek UV", "nadbytek vitamínu C"], "Urikotelní."]
  ],
  exam: R`<ol><li><b>Zvláštnosti:</b> ektotermie, POTZ, nízký metabolismus, tolerance hypoxie, urikotelie, jaderné ery, vitellogeneze; parametry (urát, ne urea/kreatinin).</li>
<li><b>Faktory:</b> teplota, UV-B (vit. D₃), voda, výživa, sezóna/hibernace, reprodukce, stres.</li>
<li><b>MBD:</b> málo Ca, nadbytek P, málo UV-B/D₃ → hypokalcémie → PTH → resorpce kosti; prevence.</li>
<li><b>Dna:</b> dehydratace, ledviny, bílkoviny → uráty v kloubech/orgánech.</li>
<li>Hypovitaminóza A, jaterní lipidóza.</li></ol>`,
  cards: [
    ["MBD plazů", R`Málo Ca, nadbytek P, málo UV-B a vit. D₃ → PTH → měkké kosti (gumová čelist), měkký krunýř.`, 1],
    ["Faktory metabolismu plazů", R`Teplota (POTZ), UV-B, voda, výživa, sezóna, reprodukce.`, 0]
  ]
});

BQ(3, {
  n: 128, kind: "Druhy", t: "Biochemické zvláštnosti metabolismu psů",
  task: "Biochemické zvláštnosti metabolismu psů (specifika metabolismu, charakteristika trávení, metabolické poruchy psů s jejich biochemickými vztahy).",
  idea: R`Pes je <b>fakultativní masožravec</b> blízko všežravcům: umí glukózu z cukrů i z AK, štěpí β-karoten na vitamín A, tvoří taurin, arginin, niacin. Neumí vitamín D v kůži a neacetyluje. Typické poruchy: <b>diabetes</b> (inzulin-dependentní), <b>Cushing</b>, <b>hypotyreóza</b>, Addison, pankreatitida, poruchy jater (PSS, Cu u některých plemen), urátové kameny dalmatinů.`,
  learn: [
    ["Specifika a trávení", R`<ul><li>Sliny téměř <b>bez amylázy</b>, pH ~8; umí zvracet; krátký trávicí trakt.</li>
<li>Škrob tráví v tenkém střevě (pankreatická amyláza; psi mají více kopií genu <b>AMY2B</b> než vlk – adaptace na škrob).</li>
<li>Laktáza klesá po odstavu.</li>
<li>Glukokináza v játrech je → zvládne cukry lépe než kočka.</li>
<li><b>Vitamín A</b> z β-karotenu ano; <b>vitamín D</b> v kůži prakticky ne (krmivo).</li>
<li>Syntéza taurinu dostatečná (kromě některých plemen a diet – dilatační kardiomyopatie u retrieverů na „grain-free“).</li>
<li><b>HDL-zvíře</b> (málo CETP) → ateroskleróza vzácná.</li>
<li>Xenobiotika: <b>neacetyluje</b>; MDR1 mutace (kolie); pomalé odbourání theobrominu (čokoláda), xylitol → hypoglykémie (uvolní inzulin).</li>
<li>Dalmatin: porucha transportu urátu → <b>urátové kameny</b>; bedlington teriér: hromadění Cu v játrech.</li></ul>`],
    ["Metabolické poruchy", R`<table><tr><th>Porucha</th><th>Biochemie</th></tr>
<tr><td><b>diabetes mellitus</b></td><td>hlavně <b>inzulin-dependentní</b> (imunitní destrukce β-buněk, pankreatitida); sekundárně Cushing, diestrus (progesteron → GH), léky → hyperglykémie, glukosurie, PU/PD, polyfagie, hubnutí, katarakta; <b>ketoacidóza</b>; monitoring <b>fruktosamin</b></td></tr>
<tr><td><b>hyperadrenokorticismus (Cushing)</b></td><td>většinou hypofyzární (ACTH) → kortizol: PU/PD, polyfagie, břicho, alopecie, ↑ <b>ALP</b> (steroidní izoenzym), ↑ cholesterol, hyperglykémie, stresový leukogram, izostenurie</td></tr>
<tr><td><b>hypotyreóza</b></td><td>autoimunitní (lymfocytární tyreoiditida) → ↓ T4, ↑ TSH: ↓ metabolismus, obezita, letargie, alopecie, <b>hypercholesterolémie</b> (↓ LDL receptorů), anémie, bradykardie</td></tr>
<tr><td><b>hypoadrenokorticismus (Addison)</b></td><td>↓ aldosteron a kortizol: <b>hyponatrémie, hyperkalémie</b>, azotémie, hypoglykémie</td></tr>
<tr><td>pankreatitida, EPI</td><td>↑ cPLI; EPI – ↓ TLI, maldigesce, ↓ B12</td></tr>
<tr><td>játra</td><td>PSS (↑ NH₃, žlučové kyseliny, urátové krystaly), Cu-hepatopatie</td></tr></table>`]
  ],
  quiz: [
    ["Pes je:", ["fakultativní masožravec", "obligátní masožravec", "býložravec", "přežvýkavec"], "Blízko všežravcům."],
    ["Co pes na rozdíl od kočky umí?", ["štěpit β-karoten na vitamín A", "syntetizovat vitamín D v kůži", "nic", "konjugovat jen s taurinem"], "Má 15,15-dioxygenázu."],
    ["Typický laboratorní nález u Cushingu psa:", ["↑ ALP, ↑ cholesterol", "↓ ALP", "hyperkalémie", "↓ glukóza"], "Steroidní izoenzym."],
    ["Hypotyreóza psa způsobí:", ["hypercholesterolémii", "hypocholesterolémii", "hyperglykémii", "hyperkalémii"], "Méně LDL receptorů."],
    ["Diabetes psů je nejčastěji:", ["inzulin-dependentní (destrukce β-buněk)", "inzulinová rezistence z obezity", "přechodný stresový", "z nadbytku glukagonu"], "Nutný inzulin."]
  ],
  exam: R`<ol><li><b>Specifika:</b> fakultativní masožravec; sliny bez amylázy, AMY2B; glukokináza; vitamín A z β-karotenu; vit. D z krmiva; taurin; HDL-zvíře; neacetyluje, MDR1; theobromin, xylitol; dalmatin (urát), bedlington (Cu).</li>
<li><b>Diabetes:</b> inzulin-dependentní; hyperglykémie, glukosurie, PU/PD, ketoacidóza; fruktosamin.</li>
<li><b>Cushing:</b> ACTH/kortizol, ↑ ALP, cholesterol.</li>
<li><b>Hypotyreóza:</b> ↓ T4, ↑ TSH, hypercholesterolémie.</li>
<li><b>Addison:</b> ↓ Na, ↑ K. Pankreatitida, EPI, PSS.</li></ol>`,
  cards: [
    ["Endokrinopatie psa", R`Diabetes (inzulin-dependentní), Cushing (↑ ALP, cholesterol), hypotyreóza (↑ cholesterol), Addison (↓ Na, ↑ K).`, 1],
    ["Pes vs. kočka – vitamíny", R`Pes: β-karoten → vit. A, niacin z Trp. Oba: vit. D z krmiva.`, 0]
  ]
});

BQ(3, {
  n: 129, kind: "Druhy", t: "Biochemické zvláštnosti metabolismu koček",
  task: "Biochemické zvláštnosti metabolismu koček (specifika metabolismu, charakteristika trávení, metabolické poruchy koček s jejich biochemickými vztahy).",
  idea: R`Kočka je <b>obligátní masožravec</b>: trvale jede <b>glukoneogeneze z aminokyselin</b> (enzymy katabolismu AK neumí ztlumit → vysoká potřeba bílkovin), málo glukokinázy a amylázy. Potřebuje v krmivu <b>taurin, arginin, vitamín A (hotový), niacin, arachidonovou kyselinu, vitamín D</b>. Slabá glukuronidace. Typické: <b>diabetes 2. typu</b>, <b>hypertyreóza</b>, <b>jaterní lipidóza</b>, CKD.`,
  learn: [
    ["Specifika metabolismu", R`<ul><li><b>Bílkoviny:</b> vysoká potřeba; enzymy deaminace a močovinového cyklu stále aktivní → <b>glukoneogeneze z AK</b> i po jídle.</li>
<li><b>Arginin</b> – esenciální (málo ornitinu ze střeva) → jedno jídlo bez argininu = <b>hyperamonémie</b> během hodin.</li>
<li><b>Taurin</b> – málo ho syntetizuje (nízká cysteinsulfinátdekarboxyláza), a ztrácí ho konjugací žlučových kyselin (jen taurin) → deficit: <b>dilatační kardiomyopatie</b>, <b>degenerace sítnice</b>, poruchy reprodukce.</li>
<li><b>Sacharidy:</b> sliny bez amylázy, nízká aktivita disacharidáz a pankreatické amylázy, <b>málo jaterní glukokinázy</b> → po jídle bohatém na cukry delší hyperglykémie; stresová hyperglykémie a glukosurie.</li>
<li><b>Vitamíny:</b> <b>vitamín A</b> jen hotový (neštěpí β-karoten), <b>niacin</b> (z Trp ho rozloží pikolinátkarboxyláza), vitamín D z krmiva, vyšší potřeba B1, B6.</li>
<li><b>Lipidy:</b> slabá Δ6-desaturáza → <b>arachidonová kyselina</b> esenciální.</li>
<li><b>Xenobiotika:</b> slabá <b>glukuronidace</b> (paracetamol, aspirin, fenoly, benzoany), Hb s 8 –SH → Heinzova tělíska.</li>
<li>Koncentrovaná moč (vysoká hustota), sklon k urolitiáze (struvit, oxalát).</li></ul>`],
    ["Metabolické poruchy", R`<table><tr><th>Porucha</th><th>Biochemie</th></tr>
<tr><td><b>diabetes mellitus</b></td><td>převážně „typ 2“: <b>inzulinová rezistence</b> (obezita, kocouři, kortikoidy) + <b>amyloid (amylin)</b> v ostrůvcích + glukotoxicita → hyperglykémie, glukosurie, PU/PD, plantigrádní postoj (neuropatie); často <b>remise</b> po léčbě a nízkosacharidové dietě; fruktosamin</td></tr>
<tr><td><b>hypertyreóza</b></td><td>adenomatózní hyperplazie štítné žlázy (starší kočky) → ↑ T4: hypermetabolismus, hubnutí při polyfagii, PU/PD, tachykardie, ↑ ALT, ALP; ↑ glukoneogeneze, lipolýza, proteokatabolismus, 2,3-BPG</td></tr>
<tr><td><b>jaterní lipidóza</b></td><td>obézní kočka přestane žrát → masivní lipolýza → MK do jater; málo bílkovin (apo-proteiny, VLDL) a karnitinu → TAG v hepatocytech → ikterus, ↑ ALP (GGT jen málo), selhání jater; léčba krmení sondou</td></tr>
<tr><td>CKD</td><td>starší kočky; ↑ kreatinin, SDMA, fosfor, hypokalémie</td></tr>
<tr><td>deficit taurinu</td><td>DCM, degenerace sítnice</td></tr>
<tr><td>otravy</td><td>paracetamol (methemoglobinémie, Heinz), lilie (ledviny), permetrin</td></tr></table>`]
  ],
  quiz: [
    ["Proč kočka nevydrží jídlo bez argininu?", ["zastaví se močovinový cyklus → hyperamonémie", "nemá taurin", "nemá glukokinázu", "nemá niacin"], "Arginin esenciální."],
    ["Deficit taurinu u koček způsobí:", ["dilatační kardiomyopatii a degeneraci sítnice", "rachitidu", "hypertyreózu", "diabetes"], "Konjugace žlučových kyselin jen s taurinem."],
    ["Diabetes koček je hlavně:", ["inzulinová rezistence + amyloid (typ 2)", "autoimunitní destrukce β-buněk", "nadbytek glukagonu", "deficit GLUT2"], "Často remise."],
    ["Které vitamíny potřebuje kočka hotové?", ["vitamín A (retinol) a niacin", "vitamín C", "vitamín K", "biotin"], "Neštěpí β-karoten, niacin z Trp neudělá."],
    ["Jaterní lipidóza vzniká u:", ["obézní kočky, která přestane žrát", "hubené kočky na tučné stravě", "kočky s hypertyreózou vždy", "koťat"], "Masivní lipolýza."]
  ],
  exam: R`<ol><li><b>Specifika:</b> obligátní masožravec; trvalá glukoneogeneze z AK, vysoká potřeba bílkovin; esenciální arginin, taurin, vitamín A (hotový), niacin, arachidonová kys., vit. D; málo glukokinázy, amylázy; slabá glukuronidace.</li>
<li><b>Diabetes:</b> inzulinová rezistence, amyloid, glukotoxicita; remise; fruktosamin.</li>
<li><b>Hypertyreóza:</b> ↑ T4, hypermetabolismus, hubnutí, ↑ ALT.</li>
<li><b>Jaterní lipidóza:</b> anorexie obézní kočky, lipolýza, málo VLDL/karnitinu, ikterus, ↑ ALP.</li>
<li><b>Další:</b> deficit taurinu (DCM), CKD, paracetamol.</li></ol>`,
  cards: [
    ["Co kočka potřebuje v krmivu navíc", R`Taurin, arginin, vitamín A (retinol), niacin, kyselina arachidonová, vitamín D; hodně bílkovin.`, 0],
    ["Choroby koček", R`Diabetes 2. typu (remise), hypertyreóza (↑ T4), jaterní lipidóza, CKD, deficit taurinu (DCM).`, 1]
  ]
});

BQ(3, {
  n: 130, kind: "Potraviny", t: "Biochemické parametry masa, vady masa, rigor mortis",
  task: "Biochemické parametry masa a jejich změny (složení masa, bílkoviny masa, vady masa). Rigor mortis.",
  idea: R`Po porážce sval dál pracuje bez kyslíku: <b>glykogen → laktát</b>, pH klesá z ~7 na ~5,5, ATP dojde → aktin a myosin se trvale spojí = <b>rigor mortis</b>; pak <b>zrání</b> (kalpainy, katepsiny) maso zkřehčí. Když pH klesne <b>moc rychle</b> → <b>PSE</b> (bledé, měkké, vodnaté – nízká vaznost), když <b>málo</b> (vyčerpaný glykogen) → <b>DFD</b> (tmavé, tuhé, suché – vysoká vaznost).`,
  learn: [
    ["Složení a bílkoviny masa", R`<ul><li><b>Složení:</b> voda ~70–75 %, <b>bílkoviny</b> ~18–22 %, tuk 1–10 % (i víc), minerály ~1 %, glykogen ~1 % (před porážkou), vitamíny B (B12), Fe (hemové), Zn.</li>
<li><b>Bílkoviny:</b>
<ul><li><b>myofibrilární</b> (~50–55 %, rozpustné v solných roztocích): <b>myosin, aktin</b>, tropomyosin, troponin, titin – vaznost vody, gelace, texture</li>
<li><b>sarkoplazmatické</b> (~30 %, rozpustné ve vodě): <b>myoglobin</b> (barva), enzymy glykolýzy</li>
<li><b>stromatické</b> (pojivové, ~10–15 %): <b>kolagen</b>, elastin – tuhost (starší zvířata víc příčných vazeb)</li></ul></li>
<li><b>Barva</b> podle myoglobinu: <b>deoxymyoglobin</b> (purpurový, Fe²⁺) ⇄ <b>oxymyoglobin</b> (jasně červený, na vzduchu) → <b>metmyoglobin</b> (hnědý, Fe³⁺ – stáří); nitrosomyoglobin (dusitany – růžové uzeniny).</li></ul>`],
    ["Postmortální změny a rigor mortis", R`${KR.chain([["smrt: zástava oběhu, bez O₂", "anaerobní glykolýza"], ["glykogen → LAKTÁT", "pH 7,0 → 5,4–5,8 (za 6–24 h)", 0], ["ATP se vyčerpá (kreatinfosfát dřív)", "Ca²⁺ uniká, myosin zůstane vázaný na aktin"], ["RIGOR MORTIS (aktomyosin)", "skot 12–24 h, prase 6–12 h, drůbež 1–2 h", 3], ["ZRÁNÍ: kalpainy (Ca²⁺), katepsiny", "proteolýza Z-linií, titinu → křehkost, chuť (IMP, AK)", 1]], "Od svalu k masu")}
<p>Pro rigor je potřeba vyčerpání ATP – <b>bez ATP se myosin od aktinu neodtrhne</b> (otázka 94). Chlad zrání zpomaluje; <b>chladové zkrácení</b> (cold shortening) při zchlazení před rigorem → tuhé maso.</p>`],
    ["Vady masa", R`<table><tr><th>Vada</th><th>Příčina</th><th>pH</th><th>Vlastnosti</th></tr>
<tr><td><b>PSE</b> (pale, soft, exudative)</td><td>akutní stres před porážkou, <b>RYR1 mutace</b> (PSS) u prasat, i drůbež → rychlá glykolýza, pH klesá rychle, když je tělo ještě teplé → denaturace bílkovin</td><td>&lt; 5,8 už do 45 min</td><td><b>bledé, měkké, vodnaté</b>; <b>nízká vaznost vody</b> (odkap, ztráty při vaření)</td></tr>
<tr><td><b>DFD</b> (dark, firm, dry)</td><td><b>chronický stres</b> (dlouhý transport, hlad, míchání skupin) → vyčerpaný glykogen před porážkou → málo laktátu</td><td>&gt; 6,2 (konečné)</td><td><b>tmavé, tuhé, suché</b>; <b>vysoká vaznost vody</b>; kratší trvanlivost (mikrobi při vyšším pH); hlavně skot (dark cutting), prase</td></tr></table>
<p>(Ve skriptech je vaznost u PSE a DFD popsaná obráceně – správně PSE nízká, DFD vysoká.)</p>
<p>Další vady: kažení (hniloba – biogenní aminy, NH₃, H₂S; ↑ pH), žluknutí tuku (lipoperoxidace, MDA), zelenání (sulfmyoglobin), kančí pach (androstenon, skatol).</p>`]
  ],
  quiz: [
    ["Co způsobí rigor mortis?", ["vyčerpání ATP – myosin zůstane navázaný na aktin", "nadbytek ATP", "denaturace kolagenu", "rozklad myosinu"], "Aktomyosin."],
    ["Jakou vaznost vody má PSE maso?", ["nízkou", "vysokou", "normální", "nulovou"], "Vodnaté, odkap."],
    ["DFD maso vzniká při:", ["chronickém stresu s vyčerpáním glykogenu před porážkou", "akutním stresu těsně před porážkou", "mutaci RYR1", "chladovém zkrácení"], "Málo laktátu, vysoké pH."],
    ["Barvu masa určuje hlavně:", ["myoglobin", "hemoglobin", "kolagen", "karoteny"], "Oxy-, deoxy-, metmyoglobin."],
    ["Které enzymy jsou zodpovědné za zrání masa?", ["kalpainy a katepsiny", "lipázy", "amylázy", "kreatinkináza"], "Proteolýza."]
  ],
  exam: R`<ol><li><b>Složení:</b> voda, bílkoviny (myofibrilární – myosin, aktin; sarkoplazmatické – myoglobin, enzymy; stromatické – kolagen), tuk, glykogen, minerály, vitamíny.</li>
<li><b>Barva:</b> deoxy-, oxy-, metmyoglobin.</li>
<li><b>Postmortálně:</b> anaerobní glykolýza, laktát, pH 7 → 5,5; vyčerpání ATP → rigor mortis (aktomyosin); zrání (kalpainy, katepsiny).</li>
<li><b>PSE:</b> akutní stres, RYR1, rychlý pokles pH → bledé, měkké, vodnaté, nízká vaznost.</li>
<li><b>DFD:</b> chronický stres, málo glykogenu, pH > 6,2 → tmavé, tuhé, suché, vysoká vaznost.</li>
<li>Další vady: hniloba, žluknutí, kančí pach.</li></ol>`,
  cards: [
    ["PSE × DFD", R`PSE: akutní stres, rychlý pokles pH, bledé, vodnaté, <b>nízká</b> vaznost. DFD: chronický stres, vysoké pH, tmavé, suché, <b>vysoká</b> vaznost.`, 2],
    ["Rigor mortis", R`Glykogen → laktát, ATP dojde → myosin se neodtrhne od aktinu → ztuhnutí; pak zrání (kalpainy).`, 1]
  ]
});

BQ(3, {
  n: 131, kind: "Potraviny", t: "Mléko a mlezivo – biochemické ukazatele",
  task: "Mléko a mlezivo – biochemické ukazatele a jejich význam (složení mléka, rozdíly ve složení mléka a mleziva, kasein).",
  idea: R`Kravské mléko: ~87 % voda, ~4,8 % <b>laktóza</b>, ~3,5–4 % <b>tuk</b>, ~3,3 % <b>bílkoviny</b> (80 % kasein), minerály (Ca, P), vitamíny. <b>Mlezivo</b> (kolostrum) je „první očkování a startovní balíček“: hodně <b>imunoglobulinů</b> (IgG), bílkovin, tuku, vitamínů A, D, E a minerálů, méně laktózy. Mění se na mléko během ~3–5 dnů.`,
  learn: [
    ["Složení mléka a ukazatele", R`<table><tr><th>Složka</th><th>Kráva</th><th>Význam / ukazatel</th></tr>
<tr><td>voda</td><td>~87 %</td><td>bod mrazu (−0,52 °C) – průkaz přidání vody</td></tr>
<tr><td><b>laktóza</b></td><td>4,6–4,9 %</td><td>nejstálejší; ↓ při mastitidě (otázka 117)</td></tr>
<tr><td><b>tuk</b></td><td>3,5–4,5 %</td><td>nejproměnlivější; kvalita krmiva (vláknina), poměr tuk : bílkovina (ketóza, acidóza) (otázka 119)</td></tr>
<tr><td><b>bílkoviny</b></td><td>3,2–3,5 %</td><td>80 % kasein, 20 % syrovátka; energie a N výživy (otázka 118)</td></tr>
<tr><td><b>močovina</b></td><td>15–30 mg/dl</td><td>bilance N a energie</td></tr>
<tr><td>minerály</td><td>~0,7 %</td><td>Ca ~1,2 g/l, P, K, Na, Cl; Na⁺, Cl⁻ a <b>vodivost</b> ↑ při mastitidě</td></tr>
<tr><td><b>somatické buňky (SCC)</b></td><td>&lt; 100–200 tis./ml</td><td>mastitida (leukocyty); limit 400 tis./ml</td></tr>
<tr><td>enzymy</td><td>ALP, laktoperoxidáza, lipáza, plazmin</td><td><b>ALP</b> – kontrola pasterizace (inaktivuje se)</td></tr>
<tr><td>pH, kyselost</td><td>pH 6,6–6,8</td><td>čerstvost; pokles = kysnutí (laktát)</td></tr></table>
<p>Druhové rozdíly: kozí a ovčí víc tuku a bílkovin (ovce ~7 % tuku), kobylí a lidské víc laktózy a málo tuku a kaseinu, psí a kočičí bohaté na bílkoviny a tuk.</p>`],
    ["Kasein a mlezivo", R`<p><b>Kasein</b> – fosfoproteiny (αs1, αs2, β, κ) v <b>micelách</b> (~100–300 nm) držených <b>fosforečnanem vápenatým</b> a hydrofobními interakcemi; <b>κ-kasein</b> na povrchu stabilizuje (glykosylovaný, „vlasy“). Význam: zdroj AK, <b>Ca a P</b> pro kosti mláděte; ve slezu ho <b>chymozin</b> štěpí (κ-kasein) a kyselina sráží → sýřenina se tráví pomalu. Sráží se při pH 4,6 (izoelektrický bod – kysané výrobky, tvaroh) a syřidlem (sýry). Kaseinové peptidy (kaseinomakropeptid, kazomorfiny). Alergen.</p>
<table><tr><th></th><th>Mlezivo (1. nadojení)</th><th>Mléko</th></tr>
<tr><td>sušina</td><td>~24 %</td><td>~12–13 %</td></tr>
<tr><td>bílkoviny</td><td><b>~14 %</b> (z toho <b>IgG 6–10 %</b>)</td><td>~3,3 %</td></tr>
<tr><td>tuk</td><td>~6–7 %</td><td>~4 %</td></tr>
<tr><td>laktóza</td><td><b>~2,7 %</b></td><td>~4,8 %</td></tr>
<tr><td>vitamíny A, D, E, karoteny</td><td>mnohokrát víc</td><td>méně</td></tr>
<tr><td>minerály (Ca, Mg, Fe, Zn)</td><td>víc</td><td>méně</td></tr>
<tr><td>další</td><td>leukocyty, růstové faktory (IGF-1), inzulin, laktoferin, <b>GGT</b>, inhibitor trypsinu, laxativní účinek (smolka)</td><td></td></tr></table>
<p>Kvalita mleziva: <b>IgG &gt; 50 g/l</b> (kolostrometr, refraktometr Brix &gt; 22 %). Význam: pasivní imunita (epitheliochoriální placenta), energie a termoregulace novorozence, vývoj střeva.</p>`]
  ],
  quiz: [
    ["Která složka mléka je nejstálejší?", ["laktóza", "tuk", "bílkovina", "somatické buňky"], "Určuje objem."],
    ["Čím se mlezivo liší od mléka?", ["víc Ig, bílkovin, tuku a vitamínů, méně laktózy", "víc laktózy", "méně bílkovin", "nemá kasein"], "IgG 6–10 %."],
    ["Co drží kaseinovou micelu pohromadě?", ["fosforečnan vápenatý a hydrofobní interakce", "disulfidy s albuminem", "laktóza", "tuk"], "κ-kasein na povrchu."],
    ["K čemu slouží test na ALP v mléce?", ["kontrola pasterizace", "mastitida", "ketóza", "obsah tuku"], "ALP se teplem inaktivuje."],
    ["Mastitida se v mléce projeví:", ["↑ SCC, Na⁺, Cl⁻, vodivosti; ↓ laktózy", "↑ laktózy", "↓ SCC", "↑ kaseinu"], "Poškozený epitel."]
  ],
  exam: R`<ol><li><b>Složení mléka:</b> voda ~87 %, laktóza 4,8 %, tuk 3,5–4,5 %, bílkoviny 3,3 % (kasein 80 %), minerály (Ca, P), vitamíny, enzymy.</li>
<li><b>Ukazatele:</b> tuk, bílkovina, tuk : bílkovina, laktóza, močovina, SCC, vodivost, Na/Cl, ALP (pasterizace), bod mrazu, pH.</li>
<li><b>Kasein:</b> αs1, αs2, β, κ; micely s Ca-fosfátem; κ-kasein stabilizuje; chymozin, pH 4,6; Ca a P pro mládě.</li>
<li><b>Mlezivo vs. mléko:</b> víc sušiny, bílkovin (IgG), tuku, vitamínů A, D, E, minerálů, GGT, růstových faktorů; méně laktózy; IgG > 50 g/l; pasivní imunita.</li></ol>`,
  cards: [
    ["Mlezivo vs. mléko", R`Mlezivo: ~14 % bílkovin (IgG 6–10 %), víc tuku, vitamínů A, D, E, minerálů; méně laktózy (~2,7 %).`, 1],
    ["Ukazatele mléka", R`Tuk, bílkovina, laktóza, močovina, SCC, vodivost, ALP (pasterizace), bod mrazu.`, 0]
  ]
});

BQ(3, {
  n: 132, kind: "Potraviny", t: "Biochemické ukazatele medu",
  task: "Biochemické ukazatele medu (sacharidy, organické kyseliny, enzymy, vitaminy a proteiny medu).",
  idea: R`Med je přesycený roztok cukrů (~80 %; hlavně <b>fruktóza a glukóza</b> z invertované sacharózy) s ~17–18 % vody, organickými kyselinami (<b>glukonová</b>), enzymy (<b>invertáza, diastáza, glukózaoxidáza</b>), trochou bílkovin, AK, minerálů a vitamínů. Kvalitu a čerstvost ukazuje <b>voda, HMF, diastáza</b>, poměr cukrů a vodivost.`,
  learn: [
    ["Vznik a sacharidy", R`<p>Včely sbírají <b>nektar</b> (květový med) nebo <b>medovici</b> (sladké výměšky mšic – medovicový, „lesní“ med). V medném váčku a v úlu přidávají enzymy hltanových žláz a odpařují vodu (z ~40–80 % na &lt; 20 %).</p>
${KR.chain([["sacharóza (nektar)", "INVERTÁZA (α-glukosidáza) včel", 0], ["glukóza + fruktóza", "glukózaoxidáza: glukóza + O₂"], ["glukonolakton → kyselina glukonová + H₂O₂", "antibakteriální, kyselé pH", 1]], "Biochemie zrání medu")}
<ul><li><b>Monosacharidy</b> ~70 %: <b>fruktóza</b> (~38 %) &gt; <b>glukóza</b> (~31 %); fruktóza + glukóza ≥ 60 g/100 g (květový), ≥ 45 g/100 g (medovicový).</li>
<li><b>Sacharóza</b> obvykle &lt; 5 % (víc = předčasně vytočený nebo krmený med).</li>
<li>Oligosacharidy (maltóza, melecitóza, erlóza) – víc v medovicovém medu.</li>
<li>Poměr glukóza : voda určuje <b>krystalizaci</b> (řepka rychle, akát pomalu – víc fruktózy).</li></ul>`],
    ["Ostatní složky a ukazatele kvality", R`<table><tr><th>Složka</th><th>Množství, význam</th></tr>
<tr><td><b>voda</b></td><td>~15–20 %; limit <b>směrnice EU ≤ 20 %</b> (vřesový 23 %; skripta uvádějí 21 %, česká norma pro jakostní med 18 %); víc vody → kvašení (kvasinky)</td></tr>
<tr><td><b>organické kyseliny</b> (~0,5 %)</td><td>hlavně <b>glukonová</b>, dále mravenčí, citronová, jablečná; pH 3,5–4,5 (medovicový vyšší) → antibakteriální</td></tr>
<tr><td><b>enzymy</b></td><td><b>invertáza</b> (sacharáza), <b>diastáza</b> (α- a β-amyláza; <b>diastázové číslo ≥ 8</b> – ukazatel čerstvosti a nepřehřátí), <b>glukózaoxidáza</b> (H₂O₂ – antibakteriální „inhibin“), kataláza, kyselá fosfatáza</td></tr>
<tr><td><b>bílkoviny a AK</b> (~0,2–0,5 %)</td><td>enzymy, <b>prolin</b> (hlavní AK, ukazatel zralosti), royalaktin; alergeny</td></tr>
<tr><td><b>minerály</b> (0,1–1 %)</td><td>K (nejvíc), Na, Ca, Mg, P, Fe, Cu, Zn, Mn; víc v medovicovém → <b>elektrická vodivost</b> &gt; 0,8 mS/cm = medovicový</td></tr>
<tr><td><b>vitamíny</b></td><td>málo: B (B2, B3, B5, B6), C</td></tr>
<tr><td>další</td><td>fenolové látky a flavonoidy (antioxidanty, barva), aromatické látky, pyl (botanický původ – pylová analýza)</td></tr></table>
<p><b>HMF (hydroxymethylfurfural)</b> – vzniká dehydratací fruktózy v kyselém prostředí při <b>zahřívání a dlouhém skladování</b>; limit ≤ 40 mg/kg → ukazatel přehřátí a stáří (spolu s diastázou). Med nesmí obsahovat cizí látky; mladým dětem (&lt; 1 rok) a zvířecím mláďatům pozor na spory <b>Clostridium botulinum</b>.</p>`]
  ],
  quiz: [
    ["Který enzym štěpí sacharózu nektaru na glukózu a fruktózu?", ["invertáza", "diastáza", "glukózaoxidáza", "kataláza"], "α-glukosidáza včel."],
    ["Hlavní organická kyselina medu je:", ["glukonová", "mléčná", "octová", "citronová"], "Z glukózaoxidázy."],
    ["Co ukazuje vysoký HMF?", ["přehřátí nebo dlouhé skladování", "vysokou kvalitu", "medovicový původ", "vysoký obsah vody"], "Limit 40 mg/kg."],
    ["Diastázové číslo slouží jako ukazatel:", ["čerstvosti a nepřehřátí", "obsahu vody", "botanického původu", "obsahu fruktózy"], "≥ 8."],
    ["Maximální obsah vody v medu podle směrnice EU:", ["20 % (vřesový 23 %)", "10 %", "30 %", "18 % pro všechny"], "Skripta uvádějí 21 %."]
  ],
  exam: R`<ol><li><b>Vznik:</b> nektar/medovice + enzymy hltanových žláz, odpaření vody; květový × medovicový.</li>
<li><b>Sacharidy:</b> ~80 %; fruktóza > glukóza (≥ 60 g/100 g, medovicový ≥ 45), sacharóza < 5 %, oligosacharidy; krystalizace.</li>
<li><b>Voda:</b> ~17 %, EU ≤ 20 % (vřes 23 %).</li>
<li><b>Kyseliny:</b> glukonová (glukózaoxidáza), pH 3,5–4,5.</li>
<li><b>Enzymy:</b> invertáza, diastáza (diastázové číslo), glukózaoxidáza (H₂O₂), kataláza.</li>
<li><b>Bílkoviny, AK</b> (prolin), <b>minerály</b> (K; vodivost – medovicový), <b>vitamíny</b> B, C; polyfenoly.</li>
<li><b>Kvalita:</b> HMF ≤ 40 mg/kg, diastáza, voda, vodivost, pyl.</li></ol>`,
  cards: [
    ["Enzymy medu", R`Invertáza (sacharóza → glukóza + fruktóza), diastáza (čerstvost), glukózaoxidáza (kys. glukonová + H₂O₂).`, 1],
    ["Ukazatele kvality medu", R`Voda (EU ≤ 20 %), HMF (≤ 40 mg/kg – přehřátí), diastázové číslo (≥ 8), vodivost, poměr cukrů.`, 1]
  ]
});

})();
