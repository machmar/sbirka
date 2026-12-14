/* II. část – orgánová biochemie: hormony, aminocukry, glykoproteiny, hyaluronan a kolagen (otázky 100–109). */
(function () {
const R = String.raw;

BQ(2, {
  n: 100, kind: "Hormony", t: "Hormony lipofilní × hydrofilní",
  task: "Hormony (lipofilní x hydrofilní, uveďte rozdíly, příklady, význam).",
  idea: R`<b>Hydrofilní</b> hormony (peptidy, katecholaminy) neprojdou membránou – zazvoní na <b>receptor na povrchu</b> a signál předá druhý posel (cAMP, IP₃, Ca²⁺, kinázy); působí rychle a krátce. <b>Lipofilní</b> (steroidy, kalcitriol, T3/T4) projdou dovnitř, sednou na <b>nitrobuněčný receptor</b> a mění přepis genů; pomalu a dlouho, v krvi na přenašečích.`,
  learn: [
    ["Rozdíly", R`<table><tr><th></th><th>Hydrofilní</th><th>Lipofilní</th></tr>
<tr><td>chemicky</td><td>peptidy, proteiny, glykoproteiny, katecholaminy, (serotonin, melatonin*)</td><td>steroidy, kalcitriol, hormony štítné žlázy, retinoidy</td></tr>
<tr><td>skladování</td><td>ve vezikulách, uvolnění exocytózou</td><td>nesklad uje se (kromě T4 v tyreoglobulinu) – syntéza = sekrece</td></tr>
<tr><td>transport v krvi</td><td>volně</td><td>na přenašečích (albumin, transkortin/CBG, SHBG, TBG)</td></tr>
<tr><td>poločas</td><td>minuty</td><td>hodiny až dny</td></tr>
<tr><td>receptor</td><td><b>membránový</b> (GPCR, tyrozinkinázový)</td><td><b>intracelulární</b> (cytosol / jádro)</td></tr>
<tr><td>mechanismus</td><td>druzí poslové, fosforylace enzymů</td><td>komplex hormon-receptor na DNA (HRE) → transkripce</td></tr>
<tr><td>nástup účinku</td><td>sekundy–minuty</td><td>hodiny</td></tr>
<tr><td>podání</td><td>peptidy ne per os (natráví se)</td><td>i per os</td></tr></table>
<p>* melatonin je amfipatický, prochází membránami.</p>`],
    ["Příklady a druzí poslové", R`<div class="cards"><div class="card"><h4>Hydrofilní</h4><ul>
<li><b>peptidové:</b> inzulin, glukagon, PTH, kalcitonin, ADH, oxytocin, ACTH, GH, prolaktin</li>
<li><b>glykoproteinové:</b> FSH, LH, TSH, hCG, eCG (PMSG), EPO</li>
<li><b>katecholaminy:</b> adrenalin, noradrenalin, dopamin</li></ul>
<p><b>Dráhy:</b> Gs → adenylátcykláza → <b>cAMP</b> → PKA (glukagon, adrenalin β, ACTH, TSH); Gq → fosfolipáza C → <b>IP₃ + DAG</b> (adrenalin α₁, ADH V₁, oxytocin); <b>tyrozinkináza</b> (inzulin, IGF-1); cGMP (ANP, NO).</p></div>
<div class="card"><h4>Lipofilní</h4><ul>
<li><b>glukokortikoidy</b> (kortizol), <b>mineralokortikoidy</b> (aldosteron)</li>
<li><b>pohlavní</b> (testosteron, estradiol, progesteron)</li>
<li><b>kalcitriol</b> (vitamín D)</li><li><b>T3, T4</b> (štítná žláza; vstupují přenašeči, receptor v jádře)</li></ul>
<p><b>Mechanismus:</b> hormon → receptor (cytosol – steroidy; jádro – T3, kalcitriol) → dimer → HRE na DNA → ↑/↓ transkripce → nové enzymy.</p></div></div>
<p><b>Praxe:</b> Cushingův syndrom (nadbytek kortizolu: polyurie, polydipsie, polyfagie, ztráta srsti, ↑ ALP u psa), Addisonova choroba, hypotyreóza psů, hypertyreóza koček.</p>`]
  ],
  quiz: [
    ["Kde je receptor pro kortizol?", ["v cytosolu (intracelulárně)", "na povrchu buňky", "v mitochondrii", "v lysozomu"], "Komplex pak jde do jádra."],
    ["Druhý posel glukagonu je:", ["cAMP", "IP₃", "cGMP", "žádný"], "Gs → adenylátcykláza."],
    ["Jak se v krvi přenáší kortizol?", ["na transkortinu (CBG) a albuminu", "volně rozpuštěný", "v chylomikronech", "na transferinu"], "Lipofilní."],
    ["Který hormon je lipofilní?", ["tyroxin", "inzulin", "glukagon", "adrenalin"], "Receptor v jádře."],
    ["Proč nelze inzulin podat per os?", ["je to peptid, natráví se", "je lipofilní", "nevstřebá se kvůli velikosti tuku", "rozloží ho žluč"], "Proteázy."]
  ],
  exam: R`<ol><li><b>Hydrofilní:</b> peptidy, glykoproteiny, katecholaminy; vezikuly; volně v krvi; krátký poločas; membránové receptory; druzí poslové (cAMP, IP₃/DAG, Ca²⁺, tyrozinkináza); rychlý účinek. Příklady: inzulin, glukagon, ADH, FSH, adrenalin.</li>
<li><b>Lipofilní:</b> steroidy, T3/T4, kalcitriol; neskladují se; přenašeče (CBG, SHBG, TBG, albumin); dlouhý poločas; intracelulární receptory → HRE → transkripce; pomalý účinek. Příklady: kortizol, aldosteron, testosteron, estradiol, T4.</li>
<li><b>Význam:</b> regulace metabolismu, růstu, reprodukce, homeostázy; endokrinopatie.</li></ol>`,
  cards: [
    ["Hydrofilní × lipofilní hormony", R`Hydrofilní: membránový receptor, druhý posel, rychle. Lipofilní: přenašeč v krvi, nitrobuněčný receptor, transkripce, pomalu.`, 0],
    ["Druzí poslové", R`cAMP (Gs), IP₃ + DAG (Gq), Ca²⁺, cGMP (ANP, NO), tyrozinkináza (inzulin).`, 1]
  ]
});

BQ(2, {
  n: 101, kind: "Hormony", t: "Inzulin",
  task: "Insulin (charakteristika hormonu, insulinový receptor, transdukce signálu do somatických buněk, cílové orgány pro insulin). Vliv na metabolismus sacharidů, lipidů a proteinů.",
  idea: R`<b>Inzulin</b> je hormon nasycení z <b>β-buněk</b>: „je hostina, ukládej“. Váže se na <b>tyrozinkinázový receptor</b>, přes IRS → PI3-kinázu → <b>Akt</b> vysune <b>GLUT4</b> do membrány svalu a tuku. Snižuje glykémii a zapíná syntézy (glykogen, tuk, bílkoviny), brzdí rozklady.`,
  learn: [
    ["Charakteristika a sekrece", R`<ul><li><b>Peptid</b> (51 AK): řetězec A (21) a B (30) spojené <b>2 disulfidy</b>. Vzniká jako preproinzulin → <b>proinzulin</b> → odštěpí se <b>C-peptid</b> → inzulin (ukládá se s Zn²⁺ v granulech).</li>
<li><b>Sekrece:</b> glukóza vstoupí do β-buňky přes <b>GLUT2</b> → glukokináza → metabolismus → <b>↑ ATP</b> → zavře K⁺<sub>ATP</sub> kanál → depolarizace → <b>Ca²⁺</b> dovnitř → exocytóza.</li>
<li>Zvyšují ji i AK, <b>inkretiny</b> (GLP-1, GIP ze střeva), vagus; u přežvýkavců <b>propionát a butyrát</b>. Snižují adrenalin (α₂), somatostatin.</li>
<li>Poločas ~5 min; odbourání játra, ledviny.</li></ul>`],
    ["Receptor a signál", R`${KR.chain([["inzulin → α-podjednotky receptoru", "receptor = α₂β₂, tyrozinkináza", 0], ["autofosforylace β-podjednotek (Tyr)", "fosforylace IRS-1, IRS-2"], ["PI3-kináza → PIP₃ → Akt (PKB)", "", 0], ["GLUT4 do membrány · glykogensyntáza (GSK3 vypnuta) · ↓ cAMP (fosfodiesteráza)", "", 1], ["Ras–MAP-kináza → růst, proteosyntéza (mTOR)", ""]], "Signál inzulinu")}
<p><b>Cílové orgány:</b> <b>játra</b> (GLUT2 – glukokináza, glykogen, lipogeneze), <b>kosterní sval</b> a <b>tuková tkáň</b> (GLUT4). Mozek a erytrocyty na inzulinu nezávisí.</p>`],
    ["Účinky na metabolismus", R`<table><tr><th>Živina</th><th>Zapíná ↑</th><th>Vypíná ↓</th></tr>
<tr><td>sacharidy</td><td>příjem glukózy (GLUT4), glykolýza, glykogeneze, glukokináza</td><td>glykogenolýza, glukoneogeneze</td></tr>
<tr><td>lipidy</td><td>lipogeneze (ACC), LPL, esterifikace, syntéza cholesterolu</td><td>lipolýza (HSL), ketogeneze, β-oxidace</td></tr>
<tr><td>bílkoviny</td><td>příjem AK, proteosyntéza</td><td>proteolýza</td></tr>
<tr><td>ionty</td><td>K⁺ do buněk (Na⁺/K⁺-ATPáza)</td><td></td></tr></table>
<p><b>Praxe:</b> <b>diabetes mellitus</b> – pes (destrukce β-buněk, nutný inzulin), kočka (inzulinová rezistence + amyloid, často remise); ketoacidóza; inzulinom (hypoglykémie); koně s EMS (hyperinzulinémie → laminitida).</p>`]
  ],
  quiz: [
    ["Jaký je inzulinový receptor?", ["tyrozinkináza (α₂β₂)", "receptor spřažený s Gs", "jaderný receptor", "iontový kanál"], "Autofosforylace."],
    ["Co vysune GLUT4 do membrány?", ["Akt (PKB) přes PI3-kinázu", "cAMP", "PKA", "IP₃"], "Sval a tuk."],
    ["C-peptid vzniká při:", ["přeměně proinzulinu na inzulin", "rozkladu inzulinu", "syntéze glukagonu", "vazbě na receptor"], "Marker vlastní sekrece."],
    ["Co v β-buňce spustí sekreci inzulinu?", ["↑ ATP zavře K⁺-ATP kanál → depolarizace → Ca²⁺", "↓ ATP", "cAMP z glukagonu", "otevření K⁺ kanálu"], "Glukóza přes GLUT2."],
    ["Který účinek inzulin NEmá?", ["aktivace hormonsenzitivní lipázy", "aktivace glykogensyntázy", "příjem K⁺ do buněk", "aktivace ACC"], "HSL naopak brzdí."]
  ],
  exam: R`<ol><li><b>Charakteristika:</b> peptid 51 AK (A + B, 2 S–S), β-buňky; proinzulin → inzulin + C-peptid; sekrece glukóza (GLUT2 → ATP → K-ATP → Ca²⁺), AK, inkretiny, propionát u přežvýkavců.</li>
<li><b>Receptor:</b> tyrozinkináza α₂β₂ → autofosforylace → IRS → PI3K → PIP₃ → Akt; Ras-MAPK.</li>
<li><b>Cílové orgány:</b> játra, sval, tuk.</li>
<li><b>Účinky:</b> cukry (GLUT4, glykogen, glykolýza; − glukoneogeneze), lipidy (lipogeneze, LPL; − lipolýza, ketogeneze), bílkoviny (+ syntéza, − proteolýza), K⁺.</li>
<li><b>Praxe:</b> diabetes psa, kočky, EMS koní, inzulinom.</li></ol>`,
  cards: [
    ["Signální dráha inzulinu", R`Receptor (tyrozinkináza) → IRS → PI3-kináza → PIP₃ → Akt → GLUT4, glykogensyntéza.`, 1],
    ["Účinky inzulinu", R`↑ GLUT4, glykogen, lipogeneze, proteosyntéza, K⁺ do buněk · ↓ glukoneogeneze, lipolýza, ketogeneze.`, 2]
  ]
});

BQ(2, {
  n: 102, kind: "Hormony", t: "Glukagon",
  task: "Glukagon (charakteristika hormonu, receptor pro glukagon, transdukce signálu do somatických buněk, cílové orgány pro glukagon).",
  idea: R`<b>Glukagon</b> je hormon hladu z <b>α-buněk</b>: „vydávej zásoby“. Peptid (29 AK), receptor spřažený s <b>Gs</b> → <b>cAMP → PKA</b> → fosforylace enzymů. Hlavní cíl jsou <b>játra</b>: glykogenolýza, glukoneogeneze, ketogeneze; v tukové tkáni lipolýza. Na sval nepůsobí.`,
  learn: [
    ["Charakteristika a signál", R`<ul><li><b>Peptid 29 AK</b> z proglukagonu (v α-buňkách → glukagon; ve střevě → GLP-1, GLP-2).</li>
<li><b>Sekreci zvyšuje:</b> hypoglykémie, aminokyseliny (po bílkovinném jídle – brání hypoglykémii), adrenalin, stres. <b>Snižuje:</b> glukóza, inzulin, somatostatin.</li></ul>
${KR.chain([["glukagon → receptor (7 TM, GPCR)", "Gs: GDP → GTP"], ["adenylátcykláza", "ATP → cAMP", 0], ["cAMP → proteinkináza A", "fosforylace", 0], ["fosforyláza-kináza ↑, glykogensyntáza ↓, PFK-2 ↓ (↓ F-2,6-BP), pyruvátkináza ↓", "", 1], ["CREB → transkripce PEPCK, G6-fosfatázy", ""]], "Signál glukagonu")}
<p>Signál ukončí fosfodiesteráza (cAMP → AMP; inzulin ji aktivuje).</p>`],
    ["Cílové orgány a účinky", R`<table><tr><th>Orgán</th><th>Účinek</th></tr>
<tr><td><b>játra</b> (hlavní)</td><td>↑ glykogenolýza, ↑ glukoneogeneze (PEPCK, F-1,6-bisfosfatáza), ↓ glykolýza a glykogeneze, ↑ β-oxidace a <b>ketogeneze</b>, ↓ lipogeneze (ACC vypnuta), ↑ příjem AK a ureageneze</td></tr>
<tr><td><b>tuková tkáň</b></td><td>↑ lipolýza (HSL) – u některých druhů slabě</td></tr>
<tr><td>sval</td><td><b>nepůsobí</b> (nemá receptor)</td></tr>
<tr><td>ledviny, srdce</td><td>glukoneogeneze, inotropie (slabě)</td></tr></table>
<p><b>Inzulin/glukagon poměr</b> rozhoduje: nízký → katabolismus (hladovění, diabetes, začátek laktace dojnic).</p>`]
  ],
  quiz: [
    ["Druhý posel glukagonu je:", ["cAMP", "IP₃", "tyrozinkináza", "cGMP"], "Gs → adenylátcykláza."],
    ["Hlavní cílový orgán glukagonu:", ["játra", "kosterní sval", "mozek", "erytrocyty"], "Sval nemá receptor."],
    ["Glukagon v játrech:", ["aktivuje glykogenolýzu a glukoneogenezi", "aktivuje glykogenezi", "aktivuje lipogenezi", "snižuje ketogenezi"], "Hormon hladu."],
    ["Které buňky tvoří glukagon?", ["α-buňky pankreatu", "β-buňky", "δ-buňky", "L-buňky střeva"], "L-buňky tvoří GLP-1."],
    ["Jak glukagon snižuje glykolýzu v játrech?", ["snížením fruktóza-2,6-bisfosfátu a fosforylací pyruvátkinázy", "aktivací PFK-1", "inhibicí hexokinázy", "aktivací glukokinázy"], "PKA."]
  ],
  exam: R`<ol><li><b>Charakteristika:</b> peptid 29 AK, α-buňky, z proglukagonu; sekrece ↑ hypoglykémie, AK, adrenalin; ↓ glukóza, inzulin, somatostatin.</li>
<li><b>Receptor:</b> GPCR (7 TM) → Gs → adenylátcykláza → cAMP → PKA → fosforylace enzymů; CREB; fosfodiesteráza ukončí.</li>
<li><b>Cílové orgány:</b> játra (glykogenolýza, glukoneogeneze, ketogeneze, − lipogeneze, − glykolýza), tuk (lipolýza); ne sval.</li>
<li>Poměr inzulin/glukagon.</li></ol>`,
  cards: [
    ["Signál glukagonu", R`GPCR → Gs → adenylátcykláza → cAMP → PKA → fosforylace (fosforyláza ↑, glykogensyntáza ↓).`, 0],
    ["Glukagon – účinky v játrech", R`↑ glykogenolýza, glukoneogeneze, ketogeneze; ↓ glykolýza, glykogeneze, lipogeneze.`, 1]
  ]
});

BQ(2, {
  n: 103, kind: "Hormony", t: "Noradrenalin a adrenalin",
  task: "Noradrenalin a adrenalin (katecholaminy) – biosyntéza, účinky, vazba na receptor, degradace.",
  idea: R`Katecholaminy jsou hormony poplachu „bojuj, nebo uteč“. Vznikají z <b>tyrosinu</b> (Tyr → DOPA → dopamin → noradrenalin → adrenalin) v dřeni nadledvin a sympatických zakončeních. Působí přes <b>α a β receptory</b> (cAMP, IP₃). Žijí jen desítky sekund – rozloží je <b>MAO a COMT</b> na kyselinu vanilmandlovou.`,
  learn: [
    ["Biosyntéza", R`${KR.chain([["tyrosin", "tyrosinhydroxyláza + BH4 (regulační)", 0], ["DOPA", "DOPA-dekarboxyláza (PLP)"], ["dopamin", "dopamin-β-hydroxyláza (vitamín C, Cu) – ve vezikulách"], ["NORADRENALIN", "PNMT + SAM (jen dřeň; indukuje kortizol)", 0], ["ADRENALIN", "", 1]], "Syntéza katecholaminů")}
<p><b>Dřeň nadledvin</b> tvoří hlavně adrenalin (~80 %), sympatická zakončení noradrenalin. Uvolnění: acetylcholin z pregangliových vláken → Ca²⁺ → exocytóza (stres, hypoglykémie, chlad, bolest).</p>`],
    ["Receptory a účinky", R`<table><tr><th>Receptor</th><th>Druhý posel</th><th>Hlavní účinky</th></tr>
<tr><td><b>α₁</b></td><td>Gq → IP₃, DAG, Ca²⁺</td><td>vazokonstrikce (kůže, GIT), glykogenolýza v játrech, mydriáza</td></tr>
<tr><td><b>α₂</b></td><td>Gi → ↓ cAMP</td><td>↓ uvolnění NA (presynapticky), ↓ inzulin, ↓ lipolýza (xylazin, medetomidin – sedace)</td></tr>
<tr><td><b>β₁</b></td><td>Gs → cAMP</td><td>↑ srdeční frekvence a síla stahu, renin</td></tr>
<tr><td><b>β₂</b></td><td>Gs → cAMP</td><td>bronchodilatace, vazodilatace ve svalu, glykogenolýza, relaxace dělohy (klenbuterol)</td></tr>
<tr><td><b>β₃</b></td><td>Gs → cAMP</td><td>lipolýza, termogeneze v hnědém tuku</td></tr></table>
<p><b>Metabolicky:</b> ↑ glykémie (glykogenolýza v játrech i svalu, glukoneogeneze, ↓ inzulin), ↑ lipolýza (NEFA), ↑ spotřeba O₂ a teplo; noradrenalin hlavně vazokonstrikce (α), adrenalin i metabolické účinky (β).</p>`],
    ["Degradace", R`<ul><li>Zpětné vychytání do zakončení (hlavní pro noradrenalin).</li>
<li><b>COMT</b> (katechol-O-methyltransferáza, SAM; játra, ledviny) → metanefrin, normetanefrin.</li>
<li><b>MAO</b> (monoaminooxidáza, mitochondrie) → aldehyd → kyselina.</li>
<li>Konečný produkt: <b>kyselina vanilmandlová (VMA)</b> v moči; metanefriny – diagnostika <b>feochromocytomu</b>.</li>
<li>Poločas desítky sekund až ~2 min.</li></ul>`]
  ],
  quiz: [
    ["Regulační enzym syntézy katecholaminů:", ["tyrosinhydroxyláza", "PNMT", "DOPA-dekarboxyláza", "COMT"], "BH4."],
    ["Který receptor zprostředkuje bronchodilataci?", ["β₂", "α₁", "β₁", "α₂"], "Klenbuterol."],
    ["Druhý posel α₁-receptoru je:", ["IP₃ a DAG (Gq)", "cAMP (Gs)", "↓ cAMP (Gi)", "tyrozinkináza"], "Vazokonstrikce."],
    ["Konečný metabolit adrenalinu v moči:", ["kyselina vanilmandlová", "kyselina homovanilová", "5-HIAA", "kreatinin"], "Diagnostika feochromocytomu."],
    ["Proč dřeň tvoří adrenalin, kdežto nervová zakončení noradrenalin?", ["PNMT je v dřeni (indukce kortizolem z kůry)", "zakončení nemají tyrosin", "dřeň nemá DβH", "zakončení mají COMT"], "Kůra obklopuje dřeň."]
  ],
  exam: R`<ol><li><b>Biosyntéza:</b> Tyr → DOPA (tyrosinhydroxyláza, BH4) → dopamin (PLP) → noradrenalin (DβH, vit. C, Cu) → adrenalin (PNMT, SAM, kortizol); dřeň nadledvin, sympatikus; uvolnění ACh/Ca²⁺.</li>
<li><b>Receptory:</b> α₁ (Gq, IP₃/DAG), α₂ (Gi), β₁, β₂, β₃ (Gs, cAMP).</li>
<li><b>Účinky:</b> srdce, cévy, bronchy, ↑ glykémie, lipolýza, termogeneze, ↓ inzulin.</li>
<li><b>Degradace:</b> zpětné vychytání, COMT, MAO → VMA, metanefriny.</li></ol>`,
  cards: [
    ["Adrenergní receptory", R`α₁ (Gq) vazokonstrikce; α₂ (Gi) ↓ uvolnění; β₁ srdce; β₂ bronchy, cévy svalu; β₃ lipolýza, hnědý tuk.`, 1],
    ["Odbourání katecholaminů", R`Zpětné vychytání, COMT (SAM), MAO → kyselina vanilmandlová, metanefriny.`, 2]
  ]
});

BQ(2, {
  n: 104, kind: "Hormony", t: "Pohlavní hormony",
  task: "Pohlavní hormony (biosyntéza, význam, transport, účinek).",
  idea: R`Pohlavní hormony jsou steroidy z <b>cholesterolu</b>: přes pregnenolon vznikne <b>progesteron</b>, z něj <b>androgeny</b> (testosteron) a z nich <b>aromatázou estrogeny</b>. Řídí je GnRH → FSH, LH. V krvi jedou na <b>SHBG</b> a albuminu, působí přes <b>nitrobuněčné receptory</b> na geny.`,
  learn: [
    ["Biosyntéza", R`${KR.chain([["cholesterol", "StAR (do mitochondrie), P450scc (desmoláza) – rychlost určující"], ["pregnenolon (C21)", "3β-HSD"], ["PROGESTERON (C21)", "17α-hydroxyláza, 17,20-lyáza", 0], ["androstendion (C19)", "17β-HSD"], ["TESTOSTERON (C19)", "AROMATÁZA → estradiol; 5α-reduktáza → DHT", 0], ["ESTRADIOL (C18)", "", 1]], "Syntéza pohlavních hormonů (gonády, placenta, kůra nadledvin)")}
<ul><li><b>Varle:</b> Leydigovy buňky (LH) → testosteron; Sertoliho buňky (FSH) → aromatáza, inhibin, ABP.</li>
<li><b>Vaječník:</b> theka (LH) → androgeny → granulóza (FSH, aromatáza) → <b>estradiol</b>; žluté tělísko → <b>progesteron</b>.</li>
<li><b>Placenta</b> (progesteron, estrogeny), kůra nadledvin (slabé androgeny).</li>
<li>Řízení: hypotalamus <b>GnRH</b> → hypofýza <b>FSH, LH</b> → gonády; zpětná vazba (negativní; pozitivní estradiolová před ovulací → vlna LH).</li></ul>`],
    ["Transport, účinek, význam", R`<ul><li><b>Transport:</b> <b>SHBG</b> (globulin vážící pohlavní hormony) a albumin; jen volná frakce je aktivní. Inaktivace v játrech (hydroxylace, konjugace) → moč, žluč.</li>
<li><b>Mechanismus:</b> difuze do buňky → <b>intracelulární receptor</b> (AR, ER, PR) → dimer → vazba na HRE v DNA → transkripce. (Rychlé negenomové účinky přes membránové receptory také.)</li></ul>
<table><tr><th>Hormon</th><th>Význam</th></tr>
<tr><td><b>testosteron</b> (a DHT)</td><td>spermatogeneze, samčí pohlavní znaky a chování, <b>anabolický</b> účinek (sval, kost), erytropoéza</td></tr>
<tr><td><b>estrogeny</b></td><td>folikulární fáze, říje, proliferace endometria, mléčná žláza (vývody), kost, vlna LH; zvyšují SHBG a transkortin</td></tr>
<tr><td><b>progesteron</b></td><td>udržení <b>březosti</b> („pro-gestace“), sekreční endometrium, tlumí kontrakce dělohy, alveoly mléčné žlázy, ↑ teplota</td></tr></table>
<p><b>Praxe:</b> březost u fen a koček – progesteron; diestrus fen (progesteron → GH → inzulinová rezistence); hyperestrogenismus (Sertoliom psů → útlum kostní dřeně).</p>`]
  ],
  quiz: [
    ["Rychlost určující krok syntézy steroidů je:", ["přeměna cholesterolu na pregnenolon (P450scc, StAR)", "aromatáza", "5α-reduktáza", "17β-HSD"], "Transport cholesterolu do mitochondrie."],
    ["Estradiol vzniká z testosteronu enzymem:", ["aromatáza", "5α-reduktáza", "3β-HSD", "21-hydroxyláza"], "Granulózové a Sertoliho buňky."],
    ["Který hormon udržuje březost?", ["progesteron", "estradiol", "testosteron", "LH"], "Žluté tělísko, placenta."],
    ["Pohlavní hormony se v krvi přenášejí na:", ["SHBG a albuminu", "TBG", "transferinu", "haptoglobinu"], "Volná frakce aktivní."],
    ["Testosteron tvoří:", ["Leydigovy buňky po LH", "Sertoliho buňky po FSH", "granulózové buňky", "dřeň nadledvin"], "Intersticiální buňky varlat."]
  ],
  exam: R`<ol><li><b>Biosyntéza:</b> cholesterol → (StAR, P450scc) pregnenolon → progesteron → (17α-hydroxyláza, lyáza) androgeny → testosteron → (aromatáza) estradiol; DHT (5α-reduktáza). Gonády, placenta, nadledviny; GnRH → FSH, LH.</li>
<li><b>Transport:</b> SHBG, albumin; inaktivace játra.</li>
<li><b>Účinek:</b> intracelulární receptory → HRE → transkripce.</li>
<li><b>Význam:</b> testosteron (spermatogeneze, anabolismus), estrogeny (říje, endometrium, vlna LH), progesteron (březost).</li></ol>`,
  cards: [
    ["Syntéza pohlavních hormonů", R`Cholesterol → pregnenolon → progesteron → androstendion → testosteron → (aromatáza) estradiol.`, 0],
    ["Funkce progesteronu", R`Udržení březosti, sekreční endometrium, klid dělohy, alveoly mléčné žlázy.`, 1]
  ]
});

BQ(2, {
  n: 105, kind: "Hormony", t: "Glukokortikoidy",
  task: "Glukokortikoidy (biosyntéza, význam v metabolismu sacharidů a lipidů).",
  idea: R`<b>Kortizol</b> (u hlodavců a ptáků kortikosteron) z <b>zona fasciculata</b> kůry nadledvin je hormon dlouhodobého stresu a hladu: <b>zvyšuje glykémii</b> (glukoneogeneze z AK svalu), šetří glukózu, rozkládá bílkoviny, přerozdělí tuk a <b>tlumí zánět a imunitu</b>. Řízení CRH → ACTH → kortizol.`,
  learn: [
    ["Biosyntéza a řízení", R`${KR.chain([["cholesterol", "P450scc (StAR; ACTH)"], ["pregnenolon", "3β-HSD"], ["progesteron", "17α-hydroxyláza"], ["17-OH-progesteron", "21-hydroxyláza"], ["11-deoxykortizol", "11β-hydroxyláza (mitochondrie)", 0], ["KORTIZOL", "", 1]], "Syntéza kortizolu (zona fasciculata)")}
<ul><li><b>Řízení:</b> stres, cirkadiánní rytmus → hypotalamus <b>CRH</b> → hypofýza <b>ACTH</b> (z POMC) → kortizol; negativní zpětná vazba.</li>
<li><b>Transport:</b> <b>transkortin (CBG)</b> ~90 %, albumin; volný kortizol je aktivní.</li>
<li><b>Účinek:</b> glukokortikoidní receptor v cytosolu → jádro → GRE → transkripce. Inaktivace v játrech, 11β-HSD2 (ledviny) chrání mineralokortikoidní receptor.</li></ul>`],
    ["Metabolické účinky", R`<table><tr><th>Oblast</th><th>Účinek</th></tr>
<tr><td><b>sacharidy</b></td><td>↑ <b>glukoneogeneze</b> (indukce PEPCK, G6-fosfatázy; substrát AK ze svalu, glycerol), ↑ glykogen v játrech, ↓ příjem glukózy svalem a tukem (<b>inzulinová rezistence</b>) → <b>↑ glykémie</b>; permisivní pro glukagon a adrenalin</td></tr>
<tr><td><b>lipidy</b></td><td>↑ lipolýza na končetinách (permisivně), ale ukládání tuku na trupu a břiše (redistribuce); ↑ NEFA, ↑ cholesterol a TAG</td></tr>
<tr><td><b>bílkoviny</b></td><td>↑ <b>proteolýza</b> ve svalu, kůži, kosti (katabolismus), ↑ syntéza v játrech (enzymy, RAF)</td></tr>
<tr><td>imunita</td><td><b>protizánětlivé</b> a imunosupresivní (↓ fosfolipáza A₂ přes lipokortin, ↓ cytokiny; stresový leukogram)</td></tr>
<tr><td>další</td><td>zrání plic plodu (surfaktant), start porodu u přežvýkavců, ↑ PNMT (adrenalin), ↓ osteoblasty, ↓ kolagen, polyurie</td></tr></table>
<p><b>Praxe:</b> <b>Cushing</b> psů (PU/PD, polyfagie, břicho, alopecie, ↑ ALP, ↑ cholesterol), PPID koní (otázka 120), <b>Addison</b> (hypokortizolismus + hypoaldosteronismus).</p>`]
  ],
  quiz: [
    ["Ve které zóně kůry nadledvin vzniká kortizol?", ["zona fasciculata", "zona glomerulosa", "zona reticularis", "dřeň"], "Glomerulosa – aldosteron."],
    ["Jak kortizol zvyšuje glykémii?", ["indukcí glukoneogeneze z AK a inzulinovou rezistencí", "aktivací glykogenolýzy ve svalu", "stimulací sekrece glukagonu jen", "inhibicí glukóza-6-fosfatázy"], "Katabolismus bílkovin."],
    ["Na čem se kortizol v krvi přenáší?", ["transkortin (CBG)", "SHBG", "TBG", "transferin"], "~90 %."],
    ["Co řídí sekreci kortizolu?", ["ACTH", "TSH", "angiotenzin II", "K⁺"], "CRH → ACTH."],
    ["Který laboratorní nález je typický pro Cushing u psa?", ["↑ ALP a ↑ cholesterol", "↓ ALP", "hypoglykémie", "hyperkalémie"], "Steroidní izoenzym ALP."]
  ],
  exam: R`<ol><li><b>Syntéza:</b> zona fasciculata; cholesterol → pregnenolon → progesteron → 17-OH-progesteron → 11-deoxykortizol → kortizol (11β-hydroxyláza).</li>
<li><b>Řízení:</b> CRH → ACTH → kortizol; zpětná vazba; transkortin; cytosolový receptor → GRE.</li>
<li><b>Sacharidy:</b> glukoneogeneze (PEPCK, G6Páza), glykogen v játrech, inzulinová rezistence → hyperglykémie.</li>
<li><b>Lipidy:</b> lipolýza (permisivně), redistribuce tuku, ↑ NEFA, cholesterol.</li>
<li><b>Bílkoviny:</b> proteolýza ve svalu; imunosuprese, protizánětlivě; surfaktant.</li>
<li><b>Praxe:</b> Cushing, PPID, Addison.</li></ol>`,
  cards: [
    ["Kortizol a sacharidy", R`↑ glukoneogeneze z AK svalu, ↑ jaterní glykogen, inzulinová rezistence → hyperglykémie.`, 1],
    ["Osa HPA", R`CRH (hypotalamus) → ACTH (hypofýza) → kortizol (zona fasciculata); negativní zpětná vazba.`, 0]
  ]
});

BQ(2, {
  n: 106, kind: "Hormony", t: "Mineralokortikoidy",
  task: "Mineralokortikoidy (biosyntéza, význam).",
  idea: R`<b>Aldosteron</b> ze <b>zona glomerulosa</b> je „hlídač soli“: v distálním nefronu nechá <b>vrátit Na⁺ (a vodu)</b> a pošle <b>K⁺ a H⁺</b> do moči. Spouští ho <b>angiotenzin II</b> (RAAS) a <b>hyperkalémie</b>, méně ACTH. Nedostatek = Addison (hyponatrémie, hyperkalémie).`,
  learn: [
    ["Biosyntéza a řízení", R`${KR.chain([["cholesterol → pregnenolon → progesteron", "21-hydroxyláza"], ["11-deoxykortikosteron (DOC)", "11β-hydroxyláza"], ["kortikosteron", "ALDOSTERONSYNTÁZA (CYP11B2) – jen glomerulosa", 0], ["ALDOSTERON", "", 1]], "Syntéza aldosteronu (zona glomerulosa)")}
<ul><li><b>Stimuly:</b> <b>angiotenzin II</b> (↓ tlak, ↓ objem, ↓ Na⁺ → renin → RAAS), <b>↑ K⁺ v plazmě</b> (přímo), ACTH (slabě). Tlumí ANP.</li>
<li>V krvi ~60 % na albuminu (málo na CBG), krátký poločas.</li>
<li><b>Mineralokortikoidní receptor</b> (cytosol → jádro) v ledvinách, střevě (tračník), slinných a potních žlázách. Kortizol by ho obsadil taky – chrání ho <b>11β-HSD2</b>, který kortizol mění na kortizon.</li></ul>`],
    ["Účinky a poruchy", R`<ul><li><b>Distální tubulus, sběrný kanálek:</b> indukce <b>ENaC</b> (apikální Na⁺ kanál) a <b>Na⁺/K⁺-ATPázy</b> → resorpce <b>Na⁺</b>, s ní <b>voda</b> (↑ objem ECT a tlak); sekrece <b>K⁺</b> (ROMK) a <b>H⁺</b>.</li>
<li>Totéž v tračníku, slinných žlázách (u přežvýkavců ↓ Na⁺ ve slinách při deficitu Na).</li>
<li>Dlouhodobě: fibróza srdce a cév (nadbytek).</li></ul>
<table><tr><th>Porucha</th><th>Nález</th></tr>
<tr><td><b>hypoadrenokorticismus (Addison)</b> – psi (mladé feny), vzácně kočky</td><td><b>hyponatrémie, hyperkalémie</b> (Na : K &lt; 27), hypovolémie, azotémie (prerenální), bradykardie, hypoglykémie; ACTH stimulační test</td></tr>
<tr><td><b>hyperaldosteronismus</b> (Connův syndrom; kočky – adenom)</td><td>hypertenze, <b>hypokalémie</b> (svalová slabost, ventroflexe krku u koček), metabolická alkalóza</td></tr></table>
<p>Léky: spironolakton (antagonista receptoru), fludrokortizon/DOCP (náhrada).</p>`]
  ],
  quiz: [
    ["Hlavní mineralokortikoid je:", ["aldosteron", "kortizol", "kortikosteron", "DHEA"], "Zona glomerulosa."],
    ["Hlavní stimuly sekrece aldosteronu:", ["angiotenzin II a hyperkalémie", "ACTH a hypoglykémie", "ANP a hyponatrémie", "inzulin"], "RAAS a K⁺."],
    ["Aldosteron v ledvině:", ["resorbuje Na⁺, vylučuje K⁺ a H⁺", "resorbuje K⁺", "vylučuje Na⁺", "resorbuje glukózu"], "ENaC, Na⁺/K⁺-ATPáza."],
    ["Typický nález u Addisonovy choroby:", ["hyponatrémie a hyperkalémie", "hypernatrémie a hypokalémie", "hyperglykémie", "alkalóza"], "Na : K < 27."],
    ["Co chrání mineralokortikoidní receptor před kortizolem?", ["11β-HSD2", "aromatáza", "aldosteronsyntáza", "transkortin"], "Kortizol → kortizon."]
  ],
  exam: R`<ol><li><b>Syntéza:</b> zona glomerulosa; cholesterol → pregnenolon → progesteron → DOC → kortikosteron → aldosteron (aldosteronsyntáza).</li>
<li><b>Řízení:</b> angiotenzin II (RAAS), ↑ K⁺, ACTH; ANP tlumí.</li>
<li><b>Mechanismus:</b> MR (intracelulární) → ENaC, Na⁺/K⁺-ATPáza; 11β-HSD2.</li>
<li><b>Účinky:</b> resorpce Na⁺ a vody, sekrece K⁺ a H⁺ (ledviny, tračník, sliny) → objem, tlak.</li>
<li><b>Poruchy:</b> Addison (↓ Na, ↑ K), hyperaldosteronismus (hypokalémie, hypertenze).</li></ol>`,
  cards: [
    ["Aldosteron – účinek", R`Distální nefron: ↑ resorpce Na⁺ a vody, ↑ sekrece K⁺ a H⁺ (ENaC, Na⁺/K⁺-ATPáza).`, 1],
    ["Addisonova choroba", R`Chybí aldosteron a kortizol: hyponatrémie, hyperkalémie (Na:K < 27), hypovolémie.`, 1]
  ]
});

BQ(2, {
  n: 107, kind: "Glykokonjugáty", t: "Aminocukry, glykosaminoglykany",
  task: "Aminocukry (biosyntéza a další zapojení v metabolismu). Vznik glykosaminoglykanů (typy, složení, funkce).",
  idea: R`Aminocukry vzniknou z <b>fruktóza-6-P + glutaminu</b> (→ glukosamin-6-P → UDP-N-acetylglukosamin). Spolu s <b>uronovými kyselinami</b> tvoří <b>glykosaminoglykany</b> – dlouhé, záporně nabité řetězce opakujících se disacharidů (hyaluronan, chondroitin-, dermatan-, keratan-, heparansulfát, heparin), které vážou vodu a tvoří mezibuněčnou hmotu.`,
  learn: [
    ["Biosyntéza aminocukrů", R`${KR.chain([["fruktóza-6-P + glutamin", "glutamin:F6P-amidotransferáza (regulační)", 0], ["glukosamin-6-P", "+ acetyl-CoA"], ["N-acetylglukosamin-6-P → -1-P", "+ UTP"], ["UDP-N-acetylglukosamin (UDP-GlcNAc)", "epimeráza → UDP-GalNAc; → kyselina sialová (CMP-NeuAc)", 1]], "Aminocukry")}
<p><b>Zapojení:</b> GAG a proteoglykany, <b>glykoproteiny</b> (N- a O-glykany), glykolipidy (gangliosidy – sialová kyselina), chitin (hmyz, houby), O-GlcNAc modifikace bílkovin (signalizace).</p>`],
    ["Glykosaminoglykany", R`<p><b>Stavba:</b> nevětvené řetězce opakujících se disacharidů <b>uronová kyselina</b> (glukuronová/iduronová; u keratansulfátu galaktóza) + <b>aminocukr</b> (GlcNAc nebo GalNAc), často <b>sulfatované</b> (PAPS) → silně záporné → vážou Na⁺ a <b>vodu</b> (gel, odolnost proti tlaku).</p>
<table><tr><th>GAG</th><th>Disacharid</th><th>Kde</th></tr>
<tr><td><b>kyselina hyaluronová</b></td><td>GlcA + GlcNAc; nesulfatovaná, bez proteinu</td><td>synoviální tekutina, sklivec, chrupavka (páteř agrekanu)</td></tr>
<tr><td><b>chondroitinsulfát</b></td><td>GlcA + GalNAc-sulfát</td><td>chrupavka, kost</td></tr>
<tr><td><b>dermatansulfát</b></td><td>IdoA + GalNAc-sulfát</td><td>kůže, cévy, šlachy</td></tr>
<tr><td><b>keratansulfát</b></td><td>Gal + GlcNAc-sulfát</td><td>rohovka, chrupavka</td></tr>
<tr><td><b>heparansulfát</b></td><td>GlcA/IdoA + GlcNAc</td><td>bazální membrány, povrch buněk (kotva LPL)</td></tr>
<tr><td><b>heparin</b></td><td>IdoA-sulfát + GlcN-sulfát (nejvíc sulfatovaný)</td><td>žírné buňky; <b>antikoagulant</b> (aktivuje antitrombin)</td></tr></table>
<ul><li><b>Syntéza</b> v Golgiho aparátu na <b>core proteinu</b> (přes xylózu na serinu → proteoglykan), sulfatace PAPS; hyaluronan vzniká na membráně bez proteinu.</li>
<li><b>Funkce:</b> mezibuněčná hmota, odolnost chrupavky proti tlaku, mazání kloubů, filtr bazální membrány, vazba růstových faktorů, antikoagulace.</li>
<li><b>Rozklad</b> v lysozomech; defekty = <b>mukopolysacharidózy</b> (kočky, psi).</li></ul>`]
  ],
  quiz: [
    ["Glukosamin-6-P vzniká z fruktóza-6-P a:", ["glutaminu", "glutamátu", "amoniaku", "aspartátu"], "Amidotransferáza."],
    ["Který GAG není sulfatovaný ani vázaný na protein?", ["kyselina hyaluronová", "chondroitinsulfát", "heparin", "keratansulfát"], "Vzniká na membráně."],
    ["Heparin působí jako antikoagulant, protože:", ["aktivuje antitrombin", "váže vápník", "štěpí fibrin", "blokuje vitamín K"], "Žírné buňky."],
    ["Aktivní sulfát pro sulfataci GAG je:", ["PAPS", "SAM", "UDP-sulfát", "cystein"], "Sulfotransferázy."],
    ["Proč GAG vážou hodně vody?", ["jsou silně záporně nabité", "jsou hydrofobní", "obsahují tuk", "jsou kladně nabité"], "Gel, odolnost proti tlaku."]
  ],
  exam: R`<ol><li><b>Aminocukry:</b> F6P + Gln → glukosamin-6-P (amidotransferáza) → N-acetylace → UDP-GlcNAc → UDP-GalNAc, sialová kyselina; GAG, glykoproteiny, glykolipidy.</li>
<li><b>GAG:</b> opakující se disacharid uronová kys. + aminocukr, sulfatace (PAPS), záporný náboj, voda.</li>
<li><b>Typy:</b> hyaluronan, chondroitinsulfát, dermatansulfát, keratansulfát, heparansulfát, heparin.</li>
<li><b>Syntéza:</b> Golgi, core protein, xylóza → proteoglykany; hyaluronan na membráně.</li>
<li><b>Funkce:</b> ECM, chrupavka, klouby, bazální membrány, antikoagulace; mukopolysacharidózy.</li></ol>`,
  cards: [
    ["Typy GAG", R`Hyaluronan, chondroitinsulfát, dermatansulfát, keratansulfát, heparansulfát, heparin.`, 1],
    ["Stavba GAG", R`Opakující se disacharid: uronová kyselina + aminocukr; sulfatace (PAPS); záporný náboj → voda.`, 1]
  ]
});

BQ(2, {
  n: 108, kind: "Glykokonjugáty", t: "Biosyntéza glykoproteinů, dolichol",
  task: "Biosyntéza glykoproteinů. Dolichol (vznik a jeho účast v biosyntéze glykoproteinů).",
  idea: R`Glykoproteiny jsou bílkoviny s cukernými „anténami“. <b>N-glykany</b> se staví na lipidovém nosiči <b>dolicholfosfátu</b> v ER a celé se přenesou na <b>asparagin</b>; v Golgiho aparátu se ostříhají a dozdobí. <b>O-glykany</b> se lepí cukr po cukru na <b>serin/threonin</b> v Golgi. Dolichol vzniká z <b>farnesyl-PP</b> (cholesterolová dráha).`,
  learn: [
    ["Dolichol", R`<ul><li>Dlouhý <b>polyizoprenoidní alkohol</b> (~16–20 izoprenových jednotek), zakotvený v membráně ER.</li>
<li><b>Vznik:</b> z <b>farnesyl-pyrofosfátu</b> (odbočka syntézy cholesterolu) postupným přidáváním izopentenyl-PP (<b>cis-prenyltransferáza</b>); aktivní forma <b>dolicholfosfát</b>.</li>
<li><b>Funkce:</b> lipidová „montážní deska“ – nosič oligosacharidu při N-glykosylaci. Statiny snižují i dolichol.</li></ul>`],
    ["N- a O-glykosylace", R`${KR.chain([["dolicholfosfát (ER, cytosolová strana)", "+ GlcNAc, Man z UDP-/GDP-cukrů"], ["Dol-PP-(GlcNAc)₂Man₅", "flip do lumen ER"], ["Dol-PP-Glc₃Man₉GlcNAc₂", "oligosacharyltransferáza → Asn v sekvenci Asn-X-Ser/Thr", 0], ["N-glykoprotein v ER", "glukosidázy, kontrola sbalení (kalnexin)"], ["Golgi: ořezání, přidání GlcNAc, Gal, sialové kyseliny, fukózy", "→ komplexní / hybridní / manózový typ", 1]], "N-glykosylace")}
<ul><li><b>N-glykosylace:</b> kotranslačně v ER; začíná vždy stejným „bločkem“ z dolicholu; <b>tunikamycin</b> ji blokuje.</li>
<li><b>O-glykosylace:</b> v <b>Golgi</b>, cukr po cukru (GalNAc první) na <b>-OH serinu/threoninu</b>; muciny, proteoglykany (přes xylózu).</li>
<li><b>Manóza-6-fosfát</b> = adresa, která posílá enzymy do <b>lysozomů</b>.</li></ul>
<p><b>Funkce glykanu:</b> rozpustnost a stabilita, ochrana před proteázami, správné sbalení, třídění (lysozomy), rozpoznávání buněk (krevní skupiny, receptory, imunita), poločas v krvi (sialová kyselina – ztráta → odbourání v játrech), hormony (FSH, LH, TSH, EPO), imunoglobuliny.</p>`]
  ],
  quiz: [
    ["Na kterou aminokyselinu se váže N-glykan?", ["asparagin", "serin", "threonin", "lysin"], "Sekvence Asn-X-Ser/Thr."],
    ["Z čeho vzniká dolichol?", ["z farnesyl-pyrofosfátu", "z cholesterolu", "z mastných kyselin", "z glycerolu"], "Odbočka cholesterolové dráhy."],
    ["Kde začíná N-glykosylace?", ["v ER na dolicholfosfátu", "v Golgi", "v cytosolu na ribozomu", "v lysozomu"], "Kotranslačně."],
    ["O-glykosylace probíhá:", ["v Golgi na Ser/Thr", "v ER na Asn", "v jádře", "v mitochondrii"], "Cukr po cukru."],
    ["Manóza-6-fosfát slouží jako:", ["signál pro transport enzymů do lysozomů", "kotva do membrány", "aktivovaná manóza", "kofaktor"], "Receptor v Golgi."]
  ],
  exam: R`<ol><li><b>Glykoproteiny:</b> bílkovina + oligosacharidy (N-, O-).</li>
<li><b>Dolichol:</b> polyizoprenoid z farnesyl-PP (cis-prenyltransferáza); dolicholfosfát v membráně ER – nosič.</li>
<li><b>N-glykosylace:</b> Dol-PP + GlcNAc, Man, Glc → Glc₃Man₉GlcNAc₂ → oligosacharyltransferáza na Asn (Asn-X-Ser/Thr) → ořezání v ER → úpravy v Golgi.</li>
<li><b>O-glykosylace:</b> Golgi, Ser/Thr, postupně (GalNAc); muciny.</li>
<li><b>Funkce:</b> stabilita, sbalení, třídění (M6P), rozpoznávání, poločas, hormony.</li></ol>`,
  cards: [
    ["Dolichol", R`Polyizoprenoid z farnesyl-PP; dolicholfosfát v ER nese oligosacharid pro N-glykosylaci.`, 0],
    ["N- × O-glykosylace", R`N: ER, dolichol, Asn, en bloc. O: Golgi, Ser/Thr, cukr po cukru.`, 1]
  ]
});

BQ(2, {
  n: 109, kind: "Glykokonjugáty", t: "Struktura a význam kyseliny hyaluronové a kolagenu",
  task: "Struktura a význam kyseliny hyaluronové a kolagenu.",
  idea: R`<b>Kyselina hyaluronová</b> je obří nesulfatovaný GAG (GlcA + GlcNAc), který váže spoustu vody – maže klouby, drží sklivec a je páteří proteoglykanů chrupavky. <b>Kolagen</b> je nejhojnější bílkovina těla: <b>trojitá šroubovice</b> s opakováním <b>Gly-X-Y</b> (prolin, hydroxyprolin), zpevněná příčnými vazbami (lysyloxidáza, Cu); syntéza potřebuje <b>vitamín C</b>.`,
  learn: [
    ["Kyselina hyaluronová", R`<ul><li><b>Struktura:</b> opakující se disacharid <b>D-glukuronová kyselina + N-acetylglukosamin</b> (β-1,3 a β-1,4), tisíce jednotek, Mr až miliony; <b>nesulfatovaná</b>, <b>nevázaná na protein</b>; v těle jako sodná sůl (hyaluronan).</li>
<li><b>Syntéza:</b> hyaluronansyntáza na vnitřní straně plazmatické membrány, řetězec se vysouvá ven.</li>
<li><b>Význam:</b> <b>váže vodu</b> → viskoelastický gel; <b>synoviální tekutina</b> (mazání kloubů, tlumení nárazů), <b>sklivec</b>, kůže (hydratace), chrupavka – <b>páteř agrekanu</b> (proteoglykany se na ni navěšují přes link protein); migrace buněk, hojení ran, embryogeneze. Biologická role závisí na velikosti (velký – protizánětlivý, fragmenty – prozánětlivé).</li>
<li><b>Praxe:</b> intraartikulární injekce u koní a psů (osteoartróza), oční chirurgie; rozkládá ji hyaluronidáza (i bakteriální – šíření infekce).</li></ul>`],
    ["Kolagen", R`<ul><li>~30 % bílkovin těla; ve vodě nerozpustný; varem → želatina.</li>
<li><b>Struktura:</b> tři α-řetězce stočené do <b>trojité šroubovice</b>; každá 3. AK <b>glycin</b> (Gly-X-Y; X často prolin, Y hydroxyprolin); hodně <b>hydroxyprolinu a hydroxylysinu</b>.</li>
<li><b>Typy:</b> I (kůže, šlachy, kost – nejvíc), II (chrupavka), III (cévy, retikulární vlákna), IV (bazální membrány – síť).</li></ul>
${KR.chain([["preprokolagen (ribozom, ER)", "hydroxylace Pro, Lys (prolyl-, lysylhydroxyláza + vitamín C, Fe²⁺)", 0], ["glykosylace hydroxylysinu", "trojitá šroubovice (prokolagen)"], ["sekrece z buňky", "prokolagenpeptidázy odstřihnou konce"], ["tropokolagen → fibrily", "lysyloxidáza (Cu) – příčné vazby", 0], ["kolagenní vlákno", "", 1]], "Syntéza kolagenu")}
<p><b>Poruchy:</b> <b>kurděje</b> (deficit vitamínu C – morčata), <b>deficit mědi</b> (slabé vazby: ruptury aorty, zlomeniny), <b>Ehlers-Danlosův syndrom</b> / dermatosparaxe (křehká, natahovací kůže – skot, ovce, kočky, psi), osteogenesis imperfecta, latyrismus (inhibice lysyloxidázy). Glukokortikoidy syntézu kolagenu tlumí.</p>`]
  ],
  quiz: [
    ["Z čeho se skládá disacharid kyseliny hyaluronové?", ["glukuronová kyselina + N-acetylglukosamin", "iduronová kyselina + GalNAc", "galaktóza + GlcNAc-sulfát", "glukóza + glukosamin"], "Nesulfatovaná."],
    ["Kde je hodně hyaluronanu?", ["v synoviální tekutině a sklivci", "v kostní hmotě", "v hemoglobinu", "v myelinu"], "Mazání a gel."],
    ["Která aminokyselina je každá třetí v kolagenu?", ["glycin", "prolin", "lysin", "cystein"], "Gly-X-Y."],
    ["K hydroxylaci prolinu v kolagenu je potřeba:", ["vitamín C", "vitamín K", "vitamín B12", "biotin"], "Kurděje."],
    ["Lysyloxidáza (příčné vazby kolagenu) potřebuje:", ["měď", "zinek", "selen", "železo"], "Deficit Cu → ruptury aorty."]
  ],
  exam: R`<ol><li><b>Hyaluronan:</b> GlcA + GlcNAc, obří, nesulfatovaný, bez proteinu, hyaluronansyntáza na membráně; váže vodu; synovie, sklivec, kůže, páteř agrekanu; hojení, migrace; léčba kloubů.</li>
<li><b>Kolagen – struktura:</b> trojitá šroubovice, Gly-X-Y, hydroxyprolin, hydroxylysin; typy I–IV.</li>
<li><b>Syntéza:</b> ER: hydroxylace (vit. C, Fe²⁺), glykosylace, šroubovice → sekrece → odštěpení propeptidů → fibrily → lysyloxidáza (Cu) příčné vazby.</li>
<li><b>Význam:</b> pevnost kůže, šlach, kostí, cév; poruchy – kurděje, deficit Cu, dermatosparaxe.</li></ol>`,
  cards: [
    ["Kolagen – struktura", R`Trojitá šroubovice, opakování Gly-X-Y, hydroxyprolin, hydroxylysin; příčné vazby lysyloxidázou (Cu).`, 1],
    ["Kyselina hyaluronová", R`GlcA + GlcNAc; nesulfatovaná, bez proteinu; váže vodu; synovie, sklivec, páteř agrekanu.`, 0]
  ]
});

})();
