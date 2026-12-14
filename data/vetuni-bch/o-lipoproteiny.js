/* I. část – obecná biochemie: lipoproteiny a ketolátky (otázky 26–32). */
(function () {
const R = String.raw;
const BUS = R`<p>Tuk se v krvi nerozpustí, takže cestuje v <b>„autobusech“ – lipoproteinech</b>. Uvnitř je vodoodpudivý náklad (triacylglyceroly, estery cholesterolu), na povrchu fosfolipidy, volný cholesterol a <b>apolipoproteiny</b>. Čím víc bílkoviny, tím vyšší hustota: <b>chylomikron &lt; VLDL &lt; IDL &lt; LDL &lt; HDL</b>.</p>`;

BQ(1, {
  n: 26, kind: "Lipoproteiny", t: "Apolipoproteiny, paraoxonasa",
  task: "Apolipoproteiny (klasifikace a funkce jednotlivých apolipoproteinů v cirkulaci). Paraoxonasa (význam, zařazení do metabolismu).",
  idea: R`Apolipoproteiny jsou „doklady a řidičák“ lipoproteinů: drží částici pohromadě, aktivují enzymy (<b>apoA-I → LCAT</b>, <b>apoC-II → LPL</b>) a slouží jako adresa pro receptory (<b>apoB-100, apoE</b>). <b>Paraoxonasa</b> sedí na HDL, rozkládá organofosfáty a chrání LDL před oxidací.`,
  learn: [
    ["Příběh: doklady autobusů", R`${BUS}
<p>Některé doklady jsou <b>přivařené natrvalo</b> – <b>apoB</b> (integrální): autobus s ním vznikne a s ním zanikne. Jiné se dají <b>předávat</b> (apoA, apoC, apoE – periferní) a <b>HDL funguje jako úřad</b>, který je rozdává ostatním. Podle dokladů enzymy a receptory poznají, s kým mají tu čest.</p>
<p><b>Tři funkce:</b> strukturní · kofaktory enzymů · ligandy receptorů.</p>`],
    ["Tabulka apolipoproteinů", R`<table><tr><th>Apo</th><th>Vzniká</th><th>Na čem</th><th>Funkce</th></tr>
<tr><td><b>A-I</b></td><td>játra, střevo</td><td>HDL (chylomikrony)</td><td>hlavní bílkovina HDL, <b>aktivuje LCAT</b>, váže SR-B1</td></tr>
<tr><td><b>B-48</b></td><td>střevo</td><td>chylomikrony</td><td>strukturní; nemá vazbu na LDL receptor</td></tr>
<tr><td><b>B-100</b></td><td>játra</td><td>VLDL, IDL, LDL</td><td>strukturní + <b>ligand LDL receptoru</b></td></tr>
<tr><td><b>C-II</b></td><td>játra</td><td>HDL → předává chylomikronům a VLDL</td><td><b>aktivuje lipoproteinovou lipázu</b></td></tr>
<tr><td>C-III</td><td>játra</td><td>HDL, VLDL</td><td>brzdí LPL</td></tr>
<tr><td><b>E</b></td><td>játra (makrofágy)</td><td>chylomikrony, VLDL, IDL, HDL</td><td><b>ligand jaterních receptorů</b> – vychytání remnantů a IDL</td></tr></table>
<p>apoB-48 a apoB-100 jsou z jednoho genu; ve střevě se mRNA „editací“ zkrátí na 48 % délky.</p>`],
    ["Paraoxonasa (PON1)", R`<ul><li>Esteráza závislá na <b>Ca²⁺</b>, tvoří ji <b>játra</b>, v krvi sedí na <b>HDL</b> (s apoA-I).</li>
<li>Rozkládá <b>organofosfáty</b> (paraoxon – metabolit insekticidu parathionu) → <b>detoxikace</b>.</li>
<li><b>Antioxidant:</b> brání oxidaci LDL, rozkládá oxidované fosfolipidy → méně pěnových buněk → ochrana před aterosklerózou.</li>
<li><b>Zařazení:</b> metabolismus lipoproteinů (antiaterogenní účinek HDL) + metabolismus xenobiotik.</li>
<li>Ptáci ji mají velmi nízkou → citliví na organofosfáty. Klesá i při zánětu (negativní protein akutní fáze).</li></ul>`]
  ],
  quiz: [
    ["Který apolipoprotein aktivuje lipoproteinovou lipázu?", ["apoC-II", "apoA-I", "apoB-48", "apoE"], "apoC-III ji naopak brzdí."],
    ["Ligand LDL receptoru je:", ["apoB-100", "apoB-48", "apoA-I", "apoC-II"], "apoB-48 vazbu na LDL receptor nemá."],
    ["Díky kterému apolipoproteinu játra vychytají zbytky chylomikronů?", ["apoE", "apoA-I", "apoC-III", "apoB-100"], "apoE je ligand jaterních receptorů."],
    ["Na kterém lipoproteinu sedí paraoxonasa?", ["HDL", "LDL", "VLDL", "chylomikronech"], "Spolu s apoA-I."],
    ["Co rozkládá paraoxonasa?", ["organofosfáty a oxidované lipidy", "triacylglyceroly", "estery cholesterolu", "žlučové kyseliny"], "Detoxikace insekticidů + antioxidační ochrana LDL."]
  ],
  exam: R`<ol><li><b>Dělení:</b> integrální (apoB-48, B-100), periferní (A, C, E). Funkce strukturní, kofaktory enzymů, ligandy receptorů.</li>
<li><b>apoA-I</b> – HDL, aktivuje LCAT, SR-B1; <b>apoB-48</b> – chylomikrony; <b>apoB-100</b> – VLDL/IDL/LDL, LDL receptor; <b>apoC-II</b> – aktivuje LPL; apoC-III – brzdí LPL; <b>apoE</b> – jaterní receptory (remnanty, IDL).</li>
<li><b>Paraoxonasa:</b> Ca²⁺-esteráza z jater na HDL; hydrolýza organofosfátů (paraoxon); antioxidant (ochrana LDL) → antiaterogenní; metabolismus lipoproteinů + xenobiotik; nízká u ptáků.</li></ol>`,
  cards: [
    ["apoC-II vs. apoC-III", R`C-II aktivuje lipoproteinovou lipázu, C-III ji brzdí.`, 1],
    ["apoB-48 vs. apoB-100", R`B-48: střevo, chylomikrony, bez vazby na LDL-R. B-100: játra, VLDL→LDL, ligand LDL receptoru.`, 1],
    ["Paraoxonasa", R`Na HDL; rozkládá organofosfáty, chrání LDL před oxidací; nízká u ptáků.`, 2]
  ]
});

BQ(1, {
  n: 27, kind: "Lipoproteiny", t: "Chylomikrony",
  task: "Lipoproteiny – chylomikrony (vznik a další osud v metabolismu, význam).",
  idea: R`<b>Chylomikron</b> je kamion s tukem z potravy: postaví ho enterocyt na <b>apoB-48</b>, vyjede <b>lymfou</b>, od HDL dostane apoC-II a apoE, <b>lipoproteinová lipáza</b> mu v kapilárách vyloží triacylglyceroly do tkání a zbytek (remnant) spolknou játra přes apoE.`,
  learn: [
    ["Příběh: kamion s tukem z potravy", R`${BUS}
<p><b>Chylomikron</b> je největší a nejlehčí autobus: ~85–90 % triacylglycerolů, jen ~2 % bílkoviny. Veze <b>exogenní</b> (dietní) tuky, cholesterol a vitamíny A, D, E, K.</p>
${KR.chain([["enterocyt: resyntéza TAG + apoB-48", "Golgi, exocytóza", 0], ["lymfa → ductus thoracicus → krev", "od HDL dostane apoC-II, apoE"], ["zralý chylomikron", "LPL v kapilárách (apoC-II)", 0], ["MK do tuku, svalu, mléčné žlázy", "vrátí apoC do HDL"], ["remnant (bohatý na cholesterol)", "apoE → jaterní receptor", 1], ["játra: endocytóza, lysozom", ""]], "Osud chylomikronu")}`],
    ["Podrobněji", R`<ul><li><b>Vznik (enterocyt):</b> z 2-monoacylglycerolu a MK se znovu postaví TAG, cholesterol se esterifikuje (ACAT); v ER se lipidy naloží na <b>apoB-48</b> (mikrozomální transferový protein) → Golgi → exocytóza do <b>lymfy</b>. Je moc velký na kapiláry portální krve → <b>játra napoprvé objede</b>. Nascentní má apoB-48 a apoA.</li>
<li><b>Dozrání:</b> od HDL dostane <b>apoC-II a apoE</b>.</li>
<li><b>Využití:</b> LPL → MK do adipocytů (zásoba), svalů (energie), mléčné žlázy (mléčný tuk); glycerol do jater.</li>
<li><b>Remnant:</b> menší, bohatý na cholesterol, vrátí apoC do HDL; přes apoE ho vychytají <b>játra</b>.</li></ul>
<p><b>Praxe:</b> po jídle je plazma zakalená chylomikrony (<b>postprandiální lipémie</b>). Lipemické sérum ruší měření → krev se bere <b>nalačno</b>. U miniaturních knírači bývá primární hyperlipidémie.</p>`]
  ],
  quiz: [
    ["Kudy se chylomikrony dostávají do krve?", ["lymfou (ductus thoracicus)", "portální žílou", "přímo z enterocytu do kapilár", "žlučí"], "Jsou příliš velké, játra napoprvé objedou."],
    ["Strukturní apolipoprotein chylomikronů je:", ["apoB-48", "apoB-100", "apoA-I", "apoE"], "Vzniká ve střevě."],
    ["Co chylomikronům vyloží TAG do tkání?", ["lipoproteinová lipáza", "jaterní lipáza", "LCAT", "pankreatická lipáza"], "Na endotelu kapilár, aktivace apoC-II."],
    ["Jak játra poznají remnant chylomikronu?", ["podle apoE", "podle apoB-48", "podle apoC-II", "podle apoA-I"], "apoE je ligand jaterních receptorů."],
    ["Proč se krev na biochemii bere nalačno?", ["chylomikrony zakalí sérum a ruší měření", "glukóza by byla nulová", "po jídle chybí albumin", "jaterní enzymy by byly nulové"], "Postprandiální lipémie."]
  ],
  exam: R`<ol><li><b>Charakteristika:</b> největší, nejlehčí; 85–90 % TAG; exogenní tuky, cholesterol, ADEK.</li>
<li><b>Vznik:</b> enterocyt – resyntéza TAG z 2-MAG + MK, ACAT; apoB-48 (MTP); Golgi → lymfa → ductus thoracicus → krev.</li>
<li><b>Dozrání:</b> apoC-II a apoE od HDL.</li>
<li><b>Osud:</b> LPL (apoC-II) → MK do tuku, svalu, mléčné žlázy; glycerol do jater; remnant → apoE → játra (endocytóza).</li>
<li><b>Význam:</b> transport dietních lipidů; postprandiální lipémie.</li></ol>`,
  cards: [
    ["Chylomikron – osud", R`Enterocyt (apoB-48) → lymfa → krev (apoC-II, apoE od HDL) → LPL → remnant → játra (apoE).`, 0]
  ]
});

BQ(1, {
  n: 28, kind: "Lipoproteiny", t: "VLDL",
  task: "Lipoproteiny – VLDL (vznik a další osud v metabolismu, význam).",
  idea: R`<b>VLDL</b> je kamion z jaterní továrny: veze <b>endogenní</b> triacylglyceroly, které si játra vyrobila. Na <b>apoB-100</b>, cestou mu LPL vykládá tuk, zmenšuje se a těžkne: <b>VLDL → IDL → LDL</b>.`,
  learn: [
    ["Příběh: matrjoška z jater", R`${BUS}
<p>VLDL veze tuk, který si játra vyrobila sama (z přebytku sacharidů) nebo který jim připlul z tukové tkáně jako MK. Cestou vykládá triacylglyceroly, zmenšuje se a těžkne – je to <b>matrjoška</b>, ze které nakonec zbude malé jádro plné cholesterolu (LDL).</p>
${KR.chain([["hepatocyt: TAG + cholesterol + apoB-100", "ER, Golgi", 0], ["nascentní VLDL", "od HDL apoC-II, apoE"], ["zralá VLDL", "LPL (apoC-II) → MK do tkání", 0], ["IDL (apoB-100 + apoE)", "část do jater (apoE) / jaterní lipáza"], ["LDL (jen apoB-100, estery cholesterolu)", "", 1]], "VLDL → IDL → LDL")}
<p><b>CETP:</b> VLDL dostávají od HDL estery cholesterolu výměnou za triacylglyceroly.</p>
<p><b>Význam:</b> rozvoz <b>endogenních TAG</b> z jater do periferie (sval, tuk, mléčná žláza); z VLDL vzniká LDL.</p>`],
    ["Praxe: ztučnělá játra", R`<p>Když do jater přitéká víc MK, než stihnou poslat ven jako VLDL, tuk zůstane v hepatocytech → <b>steatóza</b>.</p>
<ul><li><b>Dojnice</b> (lipomobilizační syndrom, otázka 116): přežvýkavci mají malou kapacitu tvořit VLDL.</li>
<li><b>Kočky</b>: jaterní lipidóza při hladovění obézních koček.</li>
<li>Pro tvorbu VLDL je potřeba dost bílkovin a <b>cholinu</b> (fosfatidylcholin) – lipotropní faktory.</li></ul>`]
  ],
  quiz: [
    ["Kde vzniká VLDL?", ["v hepatocytech", "v enterocytech", "v plazmě z HDL", "v tukové tkáni"], "Endogenní TAG z jater."],
    ["Strukturní apolipoprotein VLDL je:", ["apoB-100", "apoB-48", "apoA-I", "apoC-II"], "Zůstává až do LDL."],
    ["Co vznikne z VLDL po odebrání TAG?", ["IDL a pak LDL", "HDL", "chylomikron", "remnant chylomikronu"], "LPL a jaterní lipáza."],
    ["Proč dojnice snadno dostanou ztučnělá játra?", ["mají malou kapacitu tvořit VLDL", "nemají LPL", "nemají β-oxidaci", "netvoří apoE"], "MK z lipolýzy zůstávají v játrech jako TAG."]
  ],
  exam: R`<ol><li><b>Vznik:</b> hepatocyt (ER, Golgi): apoB-100 + endogenní TAG + cholesterol + fosfolipidy → nascentní VLDL; od HDL apoC-II, apoE.</li>
<li><b>Osud:</b> LPL → MK do tkání → IDL (apoB-100, apoE) → část do jater, zbytek jaterní lipáza → LDL; CETP výměna s HDL.</li>
<li><b>Význam:</b> transport endogenních TAG; prekurzor LDL.</li>
<li><b>Praxe:</b> steatóza (lipomobilizační syndrom dojnic, lipidóza koček).</li></ol>`,
  cards: [
    ["VLDL", R`Játra, apoB-100, endogenní TAG; LPL → IDL → jaterní lipáza → LDL.`, 0]
  ]
});

BQ(1, {
  n: 29, kind: "Lipoproteiny", t: "LDL",
  task: "Lipoproteiny – LDL (vznik, pohyb a využití v organismu, internalizace do buňky a další osud cholesterolu z LDL).",
  idea: R`<b>LDL</b> je kurýr cholesterolu pro tkáně s jedinou adresou <b>apoB-100</b>. LDL receptor ho pozná, buňka ho spolkne (<b>endocytóza</b>), v lysozomu z něj uvolní cholesterol, a ten utlumí HMG-CoA-reduktázu i tvorbu receptorů. Oxidované LDL sežerou makrofágy → pěnové buňky.`,
  learn: [
    ["Příběh: kurýr s jedinou adresou", R`<p>LDL vznikne v krvi z VLDL přes IDL. Je to malá částice plná <b>esterů cholesterolu</b> s jediným dokladem – <b>apoB-100</b>. Cholesterol rozváží do <b>periferních buněk</b> (nadledviny a gonády na steroidy, dělící se buňky na membrány) a hlavně zpět do <b>jater</b> (~70 % LDL).</p>
${KR.chain([["LDL (apoB-100)", "LDL receptor v klathrinové jamce", 0], ["endocytóza → endozom", "kyselé pH: receptor zpět na povrch"], ["lysozom", "kyselá lipáza, proteázy"], ["volný cholesterol + aminokyseliny", "", 1]], "Internalizace LDL")}`],
    ["Co cholesterol v buňce udělá", R`<ul><li>utlumí <b>HMG-CoA-reduktázu</b> → buňka přestane cholesterol vyrábět</li>
<li>sníží tvorbu <b>LDL receptorů</b> → „zavře dveře“</li><li>aktivuje <b>ACAT</b> → uloží se jako ester</li>
<li>použije se na membrány, steroidní hormony, v játrech na žlučové kyseliny</li></ul>
<p><b>Ateroskleróza:</b> LDL, které bloudí krví moc dlouho, se ve stěně cév <b>zoxiduje</b>. Makrofágy ho pohlcují <b>scavengerovými receptory</b> bez regulace → přecpané <b>pěnové buňky</b> → aterosklerotický plát.</p>
<p><b>Praxe:</b> psi a kočky nosí většinu cholesterolu v HDL („HDL-zvířata“) → ateroskleróza vzácná; u psa se může objevit při <b>hypotyreóze</b> nebo diabetu.</p>`]
  ],
  quiz: [
    ["Jak LDL vstupuje do buňky?", ["receptorem zprostředkovanou endocytózou", "difuzí přes membránu", "přes SR-B1 jen estery", "fagocytózou"], "LDL receptor + klathrin."],
    ["Co v buňce udělá cholesterol uvolněný z LDL?", ["utlumí HMG-CoA-reduktázu a tvorbu LDL receptorů", "aktivuje HMG-CoA-reduktázu", "zvýší počet LDL receptorů", "aktivuje lipoproteinovou lipázu"], "Zpětná vazba – buňka má dost."],
    ["Pěnové buňky vznikají z:", ["makrofágů pohlcujících oxidované LDL", "hepatocytů s VLDL", "adipocytů", "erytrocytů"], "Scavengerové receptory nejsou regulované."],
    ["Proč je ateroskleróza u psa vzácná?", ["většina cholesterolu je v HDL", "pes nemá LDL", "pes netvoří cholesterol", "pes nemá makrofágy"], "Minimální CETP → HDL-zvíře."]
  ],
  exam: R`<ol><li><b>Vznik:</b> VLDL → IDL → LDL (LPL, jaterní lipáza); apoB-100, estery cholesterolu.</li>
<li><b>Pohyb:</b> krev → intersticium → periferní buňky (steroidogenní, dělící se), játra ~70 %.</li>
<li><b>Internalizace:</b> LDL receptor (apoB-100) → klathrinová jamka → endozom (receptor recykluje) → lysozom → cholesterol + AK.</li>
<li><b>Osud cholesterolu:</b> − HMG-CoA-reduktáza, − LDL-R, + ACAT; membrány, steroidy, žlučové kyseliny.</li>
<li><b>Patologie:</b> oxidované LDL → scavengerové receptory makrofágů → pěnové buňky → ateroskleróza; psi a kočky = HDL-zvířata.</li></ol>`,
  cards: [
    ["Osud cholesterolu z LDL v buňce", R`Inhibuje HMG-CoA-reduktázu, snižuje LDL receptory, aktivuje ACAT; membrány, steroidy, žlučové kys.`, 1]
  ]
});

BQ(1, {
  n: 30, kind: "Lipoproteiny", t: "HDL",
  task: "Lipoproteiny – HDL (vznik, pohyb a vnitřní prostředí organismu, internalizace do buňky a další osud cholesterolu, SR-B1, ABCA1, ABCG1, CETP).",
  idea: R`<b>HDL</b> je popelář: sbírá přebytečný cholesterol z tkání (<b>ABCA1, ABCG1</b>), zabalí ho (<b>LCAT</b>) a odveze do jater (<b>SR-B1</b>) = <b>zpětný transport cholesterolu</b>. <b>CETP</b> mění jeho estery za TAG s VLDL/LDL. Zároveň rozdává apoC a apoE.`,
  learn: [
    ["Příběh: popelář a úřad", R`<p>HDL objíždí tkáně, sbírá přebytečný cholesterol (hlavně z makrofágů ve stěně cév), zabalí ho a odveze do jater. Proto se mu říká „hodný cholesterol“. Navíc je to <b>úřad</b>, který rozdává ostatním lipoproteinům doklady <b>apoC a apoE</b>, a nese <b>paraoxonasu</b>.</p>
${KR.chain([["játra / střevo: apoA-I + fosfolipidy", "", 0], ["nascentní (diskovité) HDL", "ABCA1 z makrofágů: cholesterol + PL"], ["LCAT (apoA-I) → estery do jádra", "kulovité HDL3"], ["ABCG1: další cholesterol", "větší HDL2"], ["SR-B1 v játrech: vybere jen estery", "ochuzené HDL zpět do oběhu", 1]], "Zrání HDL a zpětný transport cholesterolu")}`],
    ["Hráči: ABCA1, ABCG1, LCAT, CETP, SR-B1", R`<table><tr><th>Hráč</th><th>Kde</th><th>Co dělá</th></tr>
<tr><td><b>ABCA1</b></td><td>membrána buněk (makrofágy)</td><td>ATP-závislá pumpa: volný cholesterol + PL na chudé apoA-I / nascentní HDL</td></tr>
<tr><td><b>LCAT</b></td><td>na HDL</td><td>esterifikuje cholesterol → ester zapadne do jádra → HDL3</td></tr>
<tr><td><b>ABCG1</b></td><td>membrána buněk</td><td>předává cholesterol na zralé HDL → HDL2</td></tr>
<tr><td><b>CETP</b></td><td>plazma</td><td>přesouvá estery cholesterolu z HDL na VLDL/IDL/LDL výměnou za TAG → cholesterol do jater nepřímo přes LDL-R</td></tr>
<tr><td><b>SR-B1</b></td><td>hepatocyty, nadledviny, gonády</td><td><b>vybere z HDL jen estery</b>, celou částici nespolkne</td></tr>
<tr><td>jaterní lipáza</td><td>sinusoidy</td><td>HDL2 → HDL3</td></tr></table>
<p><b>Praxe:</b> psi mají CETP minimální → většina cholesterolu v HDL („HDL-zvířata“), ateroskleróza vzácná. Skot, kůň také převážně HDL.</p>`]
  ],
  quiz: [
    ["Hlavní apolipoprotein HDL je:", ["apoA-I", "apoB-100", "apoB-48", "apoC-III"], "Aktivuje LCAT, váže SR-B1."],
    ["Co dělá SR-B1?", ["vybírá z HDL estery cholesterolu bez endocytózy celé částice", "pohlcuje celé LDL", "pumpuje cholesterol z buňky na HDL", "esterifikuje cholesterol"], "Selektivní vychytání esterů."],
    ["Co dělá ABCA1?", ["vypumpuje cholesterol a fosfolipidy z buňky na apoA-I", "esterifikuje cholesterol", "štěpí TAG v HDL", "váže LDL"], "Start zpětného transportu cholesterolu."],
    ["CETP přenáší:", ["estery cholesterolu z HDL na VLDL/LDL výměnou za TAG", "apoC-II z HDL na VLDL", "MK z chylomikronů do tkání", "cholesterol z buňky na HDL"], "Psi ho mají minimálně."]
  ],
  exam: R`<ol><li><b>Vznik:</b> játra, střevo – nascentní diskovité HDL (PL + apoA-I); materiál i z povrchu chylomikronů a VLDL.</li>
<li><b>Apo:</b> A-I (LCAT, SR-B1), A-II, C-II, C-III, E; paraoxonasa.</li>
<li><b>Zrání:</b> ABCA1 (cholesterol + PL z makrofágů) → LCAT (estery) → HDL3 → ABCG1 → HDL2.</li>
<li><b>Výdej:</b> SR-B1 (játra, nadledviny, gonády) – selektivně estery; CETP – estery na VLDL/LDL za TAG; jaterní lipáza HDL2 → HDL3.</li>
<li><b>Význam:</b> zpětný transport cholesterolu (antiaterogenní), rezervoár apoC/E, antioxidant; psi HDL-zvířata.</li></ol>`,
  cards: [
    ["Zpětný transport cholesterolu", R`ABCA1/ABCG1 → HDL → LCAT (estery) → SR-B1 v játrech; nepřímo CETP → LDL → LDL-R.`, 0],
    ["CETP", R`Estery cholesterolu z HDL na VLDL/LDL za TAG; psi ho mají minimálně → HDL-zvířata.`, 1]
  ]
});

BQ(1, {
  n: 31, kind: "Ketolátky", t: "Ketogeneze",
  task: "Ketogeneze (průběh, lokalizace, význam ketolátek).",
  idea: R`Při hladu játra dostanou tolik mastných kyselin, že Krebsův cyklus nestíhá (oxalacetát odešel do glukoneogeneze). Z přebytku acetyl-CoA v mitochondriích udělají <b>ketolátky</b> (přes <b>HMG-CoA</b>): acetacetát, β-hydroxybutyrát a aceton – konzervy energie pro ostatní tkáně.`,
  learn: [
    ["Příběh: konzervárna v játrech", R`<p><b>Hlad</b> (nebo začátek laktace, konec březosti, diabetes): převládá <b>glukagon nad inzulinem</b> → tuková tkáň pouští MK → játra je pálí β-oxidací a vzniká obrovské množství acetyl-CoA. Jenže kolotočář Krebsova cyklu <b>oxalacetát</b> odešel pomáhat do glukoneogeneze. Acetyl-CoA se hromadí.</p>
<p>Játra z něj udělají <b>ketolátky</b> – konzervy energie rozpustné ve vodě – a rozešlou je krví svalům, srdci, ledvinám, při delším hladu i mozku. Sama je nesní (nemají otvírák, otázka 32).</p>
<p><b>Kde:</b> <b>mitochondrie hepatocytů</b>. U přežvýkavců vzniká β-hydroxybutyrát i ve <b>stěně bachoru</b> z butyrátu.</p>`],
    ["Průběh", R`${KR.chain([["2 acetyl-CoA", "thioláza"], ["acetoacetyl-CoA", "+ acetyl-CoA: HMG-CoA-syntáza (mitoch., regulační)", 0], ["HMG-CoA", "HMG-CoA-lyáza → acetyl-CoA"], ["ACETACETÁT", "β-hydroxybutyrát-DH + NADH", 1], ["β-HYDROXYBUTYRÁT (nejvíc)", "", 1]], "Ketogeneze v mitochondrii jater")}
<p>Acetacetát se samovolně dekarboxyluje na <b>aceton</b> + CO₂ → vydýchá se (acetonový dech), odchází močí a mlékem. Aceton je odpad, ne palivo.</p>
<p><b>Pozor:</b> HMG-CoA vzniká na dvou místech: v <b>mitochondrii → ketolátky</b>, v <b>cytosolu → cholesterol</b>.</p>`],
    ["Význam a nadbytek", R`<p><b>Význam:</b> náhradní palivo pro srdce, sval, ledviny, mléčnou žlázu a při delším hladu mozek; <b>šetří glukózu a svalové bílkoviny</b>.</p>
<p><b>Nadbytek</b> → ketonémie, ketonurie, <b>ketoacidóza</b> (acetacetát a β-hydroxybutyrát jsou kyseliny):</p>
<ul><li><b>ketóza dojnic</b> (začátek laktace), <b>březostní toxémie</b> ovcí a koz</li><li><b>diabetická ketoacidóza</b> psů a koček</li></ul>
<p><b>Diagnostika:</b> β-hydroxybutyrát v krvi (nad ~1,2 mmol/l subklinická ketóza u krav), acetacetát a aceton v moči a mléce (proužky).</p>`]
  ],
  quiz: [
    ["Kde probíhá ketogeneze?", ["v mitochondriích hepatocytů", "v cytosolu hepatocytů", "ve svalu", "v mozku"], "U přežvýkavců i ve stěně bachoru (BHB z butyrátu)."],
    ["Regulační enzym ketogeneze je:", ["mitochondriální HMG-CoA-syntáza", "HMG-CoA-reduktáza", "thioláza", "sukcinyl-CoA-transferáza"], "Reduktáza je cholesterol (cytosol/ER)."],
    ["Proč se při hladu hromadí acetyl-CoA v játrech?", ["oxalacetát je spotřebován glukoneogenezí", "chybí CoA", "β-oxidace je zastavená", "inzulin aktivuje lipolýzu"], "Krebsův cyklus nemá s čím acetyl kondenzovat."],
    ["Která ketolátka je v krvi nejhojnější?", ["β-hydroxybutyrát", "acetacetát", "aceton", "acetoacetyl-CoA"], "Měří se při diagnostice ketózy."],
    ["Aceton vzniká:", ["samovolnou dekarboxylací acetacetátu", "redukcí β-hydroxybutyrátu", "z HMG-CoA lyázou", "v mozku"], "Vydýchá se – acetonový zápach."]
  ],
  exam: R`<ol><li><b>Kde a kdy:</b> mitochondrie hepatocytů (přežvýkavci i bachorová stěna); hladovění, NEB, diabetes; glukagon > inzulin.</li>
<li><b>Proč:</b> lipolýza → MK → β-oxidace → acetyl-CoA; OAA spotřebován glukoneogenezí.</li>
<li><b>Průběh:</b> 2 acetyl-CoA → acetoacetyl-CoA (thioláza) → HMG-CoA (HMG-CoA-syntáza) → acetacetát (HMG-CoA-lyáza) ⇄ β-hydroxybutyrát (NADH); acetacetát → aceton + CO₂.</li>
<li><b>Význam:</b> palivo pro srdce, sval, ledviny, mozek; šetří glukózu a bílkoviny.</li>
<li><b>Nadbytek:</b> ketoacidóza; ketóza dojnic, březostní toxémie, DKA.</li></ol>`,
  cards: [
    ["Ketolátky", R`Acetacetát, β-hydroxybutyrát (nejvíc), aceton (odpad). Vznik: HMG-CoA v mitochondrii jater.`, 1],
    ["Proč vzniká ketóza?", R`Hlad/NEB → lipolýza → acetyl-CoA; oxalacetát odešel do glukoneogeneze → Krebs nestíhá.`, 0]
  ]
});

BQ(1, {
  n: 32, kind: "Ketolátky", t: "Ketolýza, energetická bilance, acetacetát a CNS",
  task: "Ketolýza (včetně celkové energetické bilance). Acetacetát a CNS.",
  idea: R`Ketolýza = otevření konzervy v cílové tkáni. Otvírák je <b>sukcinyl-CoA-transferáza</b> (vymění CoA ze sukcinyl-CoA na acetacetát). Játra ho nemají. β-hydroxybutyrát dá <b>26 ATP</b>, acetacetát <b>23 ATP</b> (skripta uvádějí 32 a 29). Mozek se na ketolátky přepne po dnech hladu.`,
  learn: [
    ["Příběh: otvírák na konzervy", R`<p>Ketolátky z jater doputují krví do <b>srdce, svalu, ledvin, mozku a mléčné žlázy</b>. V jejich mitochondriích se konzerva otevře:</p>
${KR.chain([["β-hydroxybutyrát", "β-HB-dehydrogenáza → NADH"], ["acetacetát", "sukcinyl-CoA-transferáza (sukcinyl-CoA → sukcinát)", 0], ["acetoacetyl-CoA", "thioláza + CoA"], ["2 acetyl-CoA → Krebsův cyklus", "", 1]], "Ketolýza v mimojaterních mitochondriích")}
<p>Otvírák (<b>sukcinyl-CoA:acetacetát-CoA-transferáza</b>) si půjčí CoA od sukcinyl-CoA z Krebsova cyklu. <b>Játra ho nemají</b> → vyrábějí ketolátky jen pro ostatní. Vedlejší cesta: acetoacetyl-CoA-syntetáza (ATP → AMP).</p>`],
    ["Energetická bilance", R`<table><tr><th></th><th>β-hydroxybutyrát</th><th>acetacetát</th></tr>
<tr><td>NADH z β-HB-dehydrogenázy</td><td>+3</td><td>–</td></tr>
<tr><td>2 acetyl-CoA × 12</td><td>+24</td><td>+24</td></tr>
<tr><td>sukcinyl-CoA odkloněn (nevznikne GTP)</td><td>−1</td><td>−1</td></tr>
<tr><th>celkem</th><th>26 ATP</th><th>23 ATP</th></tr></table>
<p><b>Skripta uvádějí 32 a 29</b> – přičítají navíc 5 ATP za sukcinát → oxalacetát. Ten krok ale cyklus udělá tak jako tak. U zkoušky <b>rozepiš výpočet</b>, ať je vidět úvaha; obě čísla s vysvětlením obstojí.</p>`],
    ["Acetacetát a CNS", R`<ul><li>Mozek normálně spaluje jen <b>glukózu</b> – mastné kyseliny přes hematoencefalickou bariéru neprojdou.</li>
<li>Ketolátky jsou malé a rozpustné, projdou přes <b>monokarboxylátové transportéry (MCT)</b>.</li>
<li>Po <b>dnech až týdnech hladu</b> mozek zvýší transportéry i enzymy ketolýzy a ketolátky pokryjí velkou část jeho energie (až ~2/3).</li>
<li>Tím klesne spotřeba glukózy a <b>šetří se svalové bílkoviny</b> (jinak by se z nich vyráběla glukóza).</li>
<li>Nadbytek ketolátek ale okyselí krev → útlum CNS až <b>ketoacidotické kóma</b>; u krav <b>nervová forma ketózy</b> (zčásti i přes isopropanol z acetonu).</li></ul>`]
  ],
  quiz: [
    ["Který enzym chybí v játrech, takže ketolátky nevyužijí?", ["sukcinyl-CoA:acetacetát-CoA-transferáza", "thioláza", "β-hydroxybutyrátdehydrogenáza", "HMG-CoA-syntáza"], "Proto játra ketolátky jen vyrábějí."],
    ["Kolik ATP dá β-hydroxybutyrát (výpočet bez započtení sukcinát → OAA)?", ["26", "23", "32", "12"], "3 + 24 − 1."],
    ["Jak se ketolátky dostanou do mozku?", ["monokarboxylátovými transportéry (MCT)", "na albuminu", "v lipoproteinech", "neprojdou vůbec"], "Mastné kyseliny HEB neprojdou, ketolátky ano."],
    ["Proč se ve výpočtu odečítá 1 ATP?", ["sukcinyl-CoA se odkloní a nevznikne z něj GTP", "aktivace stojí ATP", "aceton se ztratí", "NADH se spotřebuje"], "CoA si transferáza bere ze sukcinyl-CoA."],
    ["Jaký je přínos přepnutí mozku na ketolátky?", ["šetří glukózu a svalové bílkoviny", "zvyšuje glykémii", "snižuje lipolýzu", "zrychluje ketogenezi"], "Méně glukoneogeneze z aminokyselin."]
  ],
  exam: R`<ol><li><b>Kde:</b> mitochondrie srdce, svalu, ledvin, mozku, mléčné žlázy; ne játra.</li>
<li><b>Průběh:</b> β-HB + NAD⁺ → acetacetát + NADH; acetacetát + sukcinyl-CoA → acetoacetyl-CoA + sukcinát (transferáza); acetoacetyl-CoA + CoA → 2 acetyl-CoA (thioláza) → Krebs.</li>
<li><b>Bilance:</b> β-HB 3 + 24 − 1 = 26 ATP; acetacetát 24 − 1 = 23 ATP (skripta 32/29 se započtením sukcinát → OAA).</li>
<li><b>CNS:</b> normálně glukóza; při delším hladu MCT a enzymy ↑ → až 2/3 energie z ketolátek → šetří glukózu a proteiny; nadbytek → acidóza, kóma, nervová ketóza.</li></ol>`,
  cards: [
    ["Ketolýza – otvírák", R`Sukcinyl-CoA:acetacetát-CoA-transferáza; játra ji nemají.`, 0],
    ["Bilance ketolýzy", R`β-HB: 3 + 24 − 1 = <b>26 ATP</b>; acetacetát: <b>23 ATP</b> (skripta 32/29).`, 1],
    ["Mozek a ketolátky", R`Po dnech hladu až ~2/3 energie z ketolátek (MCT); šetří glukózu a svalové bílkoviny.`, 2]
  ]
});

})();
