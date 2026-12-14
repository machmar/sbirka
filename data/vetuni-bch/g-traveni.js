/* II. část – orgánová biochemie: trávení a játra (otázky 82–91). */
(function () {
const R = String.raw;

BQ(2, {
  n: 82, kind: "Trávení", t: "Trávení sacharidů, vstup glukózy do enterocytu a do buněk",
  task: "Trávení sacharidů v dutině ústní, trávení a vstřebávání ve střevě. Vstupy glukosy do enterocytu. Vstup glukosy do buněk.",
  idea: R`Škrob začne štěpit <b>slinná amyláza</b> (ne u všech zvířat), hlavně ale <b>pankreatická α-amyláza</b> v duodenu; disacharidy dorazí <b>disacharidázy kartáčového lemu</b>. Glukóza vstoupí do enterocytu přes <b>SGLT1</b> (s Na⁺, aktivně), ven přes <b>GLUT2</b>; do buněk pak přes GLUT1–4 (GLUT4 závislý na inzulinu).`,
  learn: [
    ["Příběh: od škrobu ke glukóze", R`<p>Škrob je dlouhý náhrdelník glukóz (α-1,4 a v amylopektinu větve α-1,6). Trávení ho postupně stříhá:</p>
${KR.chain([["škrob, glykogen", "slinná α-amyláza (člověk, prase; pes a kočka málo, přežvýkavci ne)"], ["dextriny", "pankreatická α-amyláza (duodenum, pH ~7–8)", 0], ["maltóza, maltotrióza, α-limitní dextriny", "disacharidázy kartáčového lemu", 0], ["glukóza (fruktóza, galaktóza)", "SGLT1 / GLUT5 → enterocyt → GLUT2 → portální krev", 1]], "Trávení sacharidů")}
<p><b>Disacharidázy kartáčového lemu:</b> maltáza (glukoamyláza), izomaltáza (α-1,6), <b>sacharáza</b> (→ glukóza + fruktóza), <b>laktáza</b> (→ glukóza + galaktóza; s věkem klesá – dospělé kočky a psi špatně snášejí mléko).</p>
<p><b>Celulóza</b> (β-1,4) savčí enzymy neštěpí – jen mikroby (bachor, slepé střevo).</p>`],
    ["Přenašeče glukózy", R`<table><tr><th>Přenašeč</th><th>Kde</th><th>Jak</th></tr>
<tr><td><b>SGLT1</b></td><td>apikální membrána enterocytu, proximální tubulus</td><td>sekundárně aktivní symport <b>2 Na⁺ + glukóza/galaktóza</b>; gradient Na⁺ drží Na⁺/K⁺-ATPáza</td></tr>
<tr><td><b>GLUT5</b></td><td>apikálně</td><td>fruktóza, usnadněná difuze</td></tr>
<tr><td><b>GLUT2</b></td><td>bazolaterálně (enterocyt), játra, β-buňky, ledviny</td><td>obousměrný, nízká afinita (vysoké Km) – „senzor“ glukózy</td></tr>
<tr><td><b>GLUT1</b></td><td>erytrocyty, mozek (HEB), placenta</td><td>bazální příjem, nezávislý na inzulinu</td></tr>
<tr><td><b>GLUT3</b></td><td>neurony</td><td>vysoká afinita</td></tr>
<tr><td><b>GLUT4</b></td><td><b>sval, tuková tkáň</b></td><td><b>inzulin</b> ho vysune z vezikul do membrány</td></tr></table>
<p><b>Praxe:</b> přežvýkavci vstřebávají ze střeva málo glukózy (vše zfermentuje bachor) – glukózu si dělají glukoneogenezí z propionátu. Kočky mají nízkou aktivitu sacharidáz a jaterní glukokinázy – jsou stavěné na bílkoviny.</p>`]
  ],
  quiz: [
    ["Jak vstupuje glukóza do enterocytu?", ["SGLT1 se 2 Na⁺ (sekundárně aktivní)", "GLUT4 po inzulinu", "prostou difuzí", "GLUT5"], "Gradient Na⁺ od Na⁺/K⁺-ATPázy."],
    ["Který přenašeč je závislý na inzulinu?", ["GLUT4", "GLUT1", "GLUT2", "SGLT1"], "Sval a tuk."],
    ["Fruktóza se vstřebává přes:", ["GLUT5", "SGLT1", "GLUT4", "GLUT3"], "Pak GLUT2 do krve."],
    ["Kde je hlavní trávení škrobu?", ["v duodenu pankreatickou α-amylázou", "v ústech", "v žaludku", "v tlustém střevě"], "Slinná amyláza je doplněk."],
    ["Laktáza je:", ["disacharidáza kartáčového lemu", "enzym pankreatu", "enzym slin", "bakteriální enzym bachoru"], "S věkem klesá."]
  ],
  exam: R`<ol><li><b>Ústa:</b> slinná α-amyláza (α-1,4; prase, člověk; masožravci málo, přežvýkavci ne).</li>
<li><b>Tenké střevo:</b> pankreatická α-amyláza → maltóza, maltotrióza, limitní dextriny; disacharidázy kartáčového lemu (maltáza, izomaltáza, sacharáza, laktáza) → monosacharidy.</li>
<li><b>Vstup do enterocytu:</b> SGLT1 (2 Na⁺ + Glc/Gal), GLUT5 (Fru); ven GLUT2; Na⁺/K⁺-ATPáza.</li>
<li><b>Vstup do buněk:</b> GLUT1 (erytrocyty, HEB), GLUT2 (játra, β-buňky), GLUT3 (neurony), GLUT4 (sval, tuk; inzulin).</li>
<li>Celulóza jen mikrobiálně; přežvýkavci, kočky.</li></ol>`,
  cards: [
    ["SGLT1 × GLUT2 × GLUT4", R`SGLT1: Na⁺ symport do enterocytu. GLUT2: obousměrný, játra, β-buňky. GLUT4: sval, tuk, inzulin.`, 1],
    ["Disacharidázy kartáčového lemu", R`Maltáza, izomaltáza, sacharáza, laktáza.`, 0]
  ]
});

BQ(2, {
  n: 83, kind: "Trávení", t: "Pankreas – exokrinní a endokrinní funkce",
  task: "Pankreas – exokrinní a endokrinní funkce.",
  idea: R`Pankreas je dvě továrny v jedné: <b>exokrinní</b> acinární buňky posílají do duodena trávicí enzymy (většinou jako neaktivní <b>proenzymy</b>) a HCO₃⁻, <b>endokrinní</b> Langerhansovy ostrůvky posílají do krve <b>inzulin (β), glukagon (α), somatostatin (δ) a pankreatický polypeptid (PP)</b>.`,
  learn: [
    ["Exokrinní pankreas", R`<ul><li><b>Duktální buňky:</b> HCO₃⁻ (neutralizace kyselé tráveniny; řídí <b>sekretin</b>).</li>
<li><b>Acinární buňky:</b> enzymy (řídí <b>cholecystokinin</b> a vagus):</li></ul>
<table><tr><th>Skupina</th><th>Enzymy</th></tr>
<tr><td>proteázy (proenzymy)</td><td>trypsinogen, chymotrypsinogen, proelastáza, prokarboxypeptidázy A, B</td></tr>
<tr><td>amylolytické</td><td>α-amyláza</td></tr><tr><td>lipolytické</td><td>lipáza + kolipáza, fosfolipáza A₂ (proenzym), cholesterolesteráza</td></tr>
<tr><td>nukleázy</td><td>DNáza, RNáza</td></tr></table>
${KR.chain([["trypsinogen", "enteropeptidáza (enterokináza) kartáčového lemu", 0], ["TRYPSIN", "aktivuje ostatní proenzymy (i sebe)", 1], ["chymotrypsin, elastáza, karboxypeptidázy, fosfolipáza A₂", ""]], "Aktivační kaskáda ve střevě")}
<p><b>Ochrana pankreatu:</b> proenzymy, <b>pankreatický inhibitor trypsinu</b> (SPINK1), zymogenní granula. Selže-li → <b>pankreatitida</b> (samotrávení; ↑ lipáza – cPLI/fPLI). <b>Exokrinní insuficience</b> (EPI; německý ovčák) → maldigesce, steatorea, hubnutí, deficit B12; diagnostika <b>TLI</b>, léčba pankreatin.</p>`],
    ["Endokrinní pankreas", R`<table><tr><th>Buňka</th><th>Hormon</th><th>Účinek</th></tr>
<tr><td><b>β</b> (~70 %)</td><td><b>inzulin</b></td><td>↓ glykémie, anabolismus (otázka 101)</td></tr>
<tr><td><b>α</b></td><td><b>glukagon</b></td><td>↑ glykémie (játra) (otázka 102)</td></tr>
<tr><td><b>δ</b></td><td><b>somatostatin</b></td><td>tlumí inzulin, glukagon i exokrinní sekreci</td></tr>
<tr><td><b>PP</b></td><td>pankreatický polypeptid</td><td>tlumí exokrinní sekreci a motilitu žlučníku</td></tr></table>
<p><b>Praxe:</b> diabetes mellitus (psi typ 1-like, kočky typ 2-like), inzulinom (hypoglykémie).</p>`]
  ],
  quiz: [
    ["Co aktivuje trypsinogen ve střevě?", ["enteropeptidáza", "pepsin", "žlučové soli", "HCl"], "Pak trypsin aktivuje ostatní."],
    ["Který hormon stimuluje sekreci HCO₃⁻ z pankreatu?", ["sekretin", "cholecystokinin", "gastrin", "inzulin"], "CCK stimuluje enzymy."],
    ["Které buňky tvoří glukagon?", ["α", "β", "δ", "PP"], "β inzulin, δ somatostatin."],
    ["Test na exokrinní insuficienci pankreatu u psa:", ["TLI (trypsin-like immunoreactivity)", "cPLI", "ALT", "SDMA"], "Nízká TLI."],
    ["Proč se pankreas normálně nenatráví sám?", ["proteázy jsou jako neaktivní proenzymy a s inhibitorem trypsinu", "nemá bílkoviny", "proteázy jsou kyselé", "je chráněn hlenem jako žaludek"], "Zymogeny."]
  ],
  exam: R`<ol><li><b>Exokrinní:</b> duktální HCO₃⁻ (sekretin); acinární enzymy (CCK) – proteázy jako proenzymy (trypsinogen, chymotrypsinogen, proelastáza, prokarboxypeptidázy), α-amyláza, lipáza + kolipáza, fosfolipáza A₂, nukleázy.</li>
<li><b>Aktivace:</b> enteropeptidáza → trypsin → ostatní; ochrana inhibitorem trypsinu.</li>
<li><b>Endokrinní:</b> β inzulin, α glukagon, δ somatostatin, PP.</li>
<li><b>Poruchy:</b> pankreatitida (PLI), EPI (TLI, B12), diabetes, inzulinom.</li></ol>`,
  cards: [
    ["Aktivace pankreatických proteáz", R`Enteropeptidáza: trypsinogen → trypsin → aktivuje chymotrypsinogen, proelastázu, prokarboxypeptidázy.`, 0],
    ["Buňky Langerhansových ostrůvků", R`β inzulin, α glukagon, δ somatostatin, PP pankreatický polypeptid.`, 1]
  ]
});

BQ(2, {
  n: 84, kind: "Trávení", t: "Trávení lipidů, směsná micela, resyntéza v enterocytech",
  task: "Trávení, transport a utilizace lipidů. Směsná micela (vznik, strukturní komponenty, rozklad). Resyntéza lipidů v enterocytech. Finální produkt a jeho další metabolizace.",
  idea: R`Tuk se ve vodě nerozpustí, takže ho <b>žlučové soli emulgují</b>, <b>pankreatická lipáza</b> (s kolipázou) nastříhá na 2-monoacylglyceroly a MK a ty se zabalí do <b>směsných micel</b>, které je dopraví ke kartáčovému lemu. V enterocytu se tuk <b>znovu postaví</b> a odjede jako <b>chylomikron</b> lymfou.`,
  learn: [
    ["Od kapky k micele", R`<ol><li><b>Ústa, žaludek:</b> jazyková a žaludeční lipáza (důležité u mláďat – mléčný tuk).</li>
<li><b>Emulgace</b> v duodenu: <b>žlučové soli</b> a lecitin rozbijí velké kapky na malé (větší povrch).</li>
<li><b>Štěpení:</b> pankreatická lipáza + <b>kolipáza</b>: TAG → <b>2-MAG + 2 MK</b>; fosfolipáza A₂: fosfolipidy → lysofosfolipid + MK; cholesterolesteráza: estery → cholesterol + MK.</li>
<li><b>Směsná micela</b> (~5 nm): uvnitř 2-MAG, MK, cholesterol, lysofosfolipidy, vitamíny A, D, E, K; na povrchu polární části <b>žlučových solí</b>. Je to „raketoplán“ přes vodní vrstvu u kartáčového lemu.</li>
<li><b>Rozklad micely</b> u membrány: lipidy difundují (a transportéry – CD36, NPC1L1 pro cholesterol) do enterocytu; <b>žlučové soli zůstanou</b> v lumen a vstřebají se až v <b>ileu</b> (enterohepatální oběh).</li></ol>
<p>Krátké a střední MK (&lt; C12) a glycerol jdou přímo <b>portální krví</b> (na albuminu) do jater.</p>`],
    ["Resyntéza a chylomikron", R`${KR.chain([["2-MAG + MK (aktivované na acyl-CoA)", "monoacylglycerolová dráha (ER)", 0], ["triacylglyceroly", "+ cholesterol (ACAT → estery), fosfolipidy, ADEK"], ["+ apoB-48 (MTP)", "Golgi"], ["CHYLOMIKRON", "exocytóza → lymfa → ductus thoracicus → krev", 1]], "Resyntéza tuku v enterocytu")}
<p><b>Další osud:</b> v krvi dostane apoC-II a apoE od HDL → <b>lipoproteinová lipáza</b> v kapilárách tukové tkáně, svalu a mléčné žlázy vyloží MK → remnant vychytají játra (apoE). Podrobně otázka 27 (I. část).</p>
<p><b>Praxe:</b> <b>steatorea</b> (tuk ve stolici) při EPI, obstrukci žlučovodu, malabsorpci; deficit vitamínů ADEK.</p>`]
  ],
  quiz: [
    ["Co obsahuje směsná micela?", ["žlučové soli, 2-MAG, MK, cholesterol, lysofosfolipidy, ADEK", "jen triacylglyceroly", "apoB-48 a TAG", "albumin a MK"], "Chylomikron vznikne až v enterocytu."],
    ["Produkty pankreatické lipázy jsou:", ["2-monoacylglycerol + 2 MK", "glycerol + 3 MK", "diacylglycerol + MK", "1-MAG + 2 MK"], "Štěpí polohy 1 a 3."],
    ["Co se stane se žlučovými solemi po rozpadu micely?", ["zůstanou v lumen a vstřebají se v ileu", "vstoupí do enterocytu a jsou součástí chylomikronu", "odejdou stolicí všechny", "rozloží se lipázou"], "Enterohepatální oběh."],
    ["Kudy jdou krátké MK?", ["portální krví do jater", "lymfou v chylomikronech", "nevstřebají se", "žlučí"], "Nemusí se balit."],
    ["Finální produkt resyntézy v enterocytu je:", ["chylomikron", "VLDL", "micela", "HDL"], "Odjede lymfou."]
  ],
  exam: R`<ol><li><b>Trávení:</b> jazyková/žaludeční lipáza (mláďata); emulgace žlučovými solemi; pankreatická lipáza + kolipáza → 2-MAG + MK; fosfolipáza A₂; cholesterolesteráza.</li>
<li><b>Směsná micela:</b> žlučové soli (povrch) + 2-MAG, MK, cholesterol, lysofosfolipidy, ADEK; přenos k kartáčovému lemu; rozpad, lipidy do enterocytu, žlučové soli do ilea.</li>
<li><b>Resyntéza:</b> acyl-CoA + 2-MAG → TAG (ER); ACAT; + apoB-48 (MTP) → Golgi → chylomikron.</li>
<li><b>Transport:</b> lymfa → krev; krátké MK portální krví.</li>
<li><b>Další osud:</b> apoC-II, LPL → MK do tkání; remnant → játra.</li></ol>`,
  cards: [
    ["Směsná micela", R`Žlučové soli + 2-MAG, MK, cholesterol, lysofosfolipidy, vitamíny ADEK; dopraví lipidy ke kartáčovému lemu.`, 0],
    ["Resyntéza tuku v enterocytu", R`2-MAG + acyl-CoA → TAG; + cholesterol, fosfolipidy, apoB-48 → chylomikron → lymfa.`, 1]
  ]
});

BQ(2, {
  n: 85, kind: "Trávení", t: "Trávení proteinů, resorpce AK, degradace proteinů v buňce",
  task: "Trávení proteinů. Resorpce aminokyselin a peptidů z GIT. Vstup aminokyselin do buněk. Způsoby degradace proteinů v buňce (popište mechanismy).",
  idea: R`Bílkoviny rozbalí <b>HCl</b> a začne štěpit <b>pepsin</b>, pokračuje <b>trypsin, chymotrypsin, elastáza, karboxypeptidázy</b> a dokončí <b>aminopeptidázy</b> kartáčového lemu. Vstřebávají se volné AK (Na⁺-kotransport) a di-/tripeptidy (<b>PEPT1</b> s H⁺). V buňce se bílkoviny rozkládají v <b>lysozomech</b> nebo v <b>proteazomu</b> (po označení <b>ubikvitinem</b>).`,
  learn: [
    ["Trávení a vstřebávání", R`${KR.chain([["bílkovina", "žaludek: HCl denaturuje; pepsinogen → pepsin (HCl, autokatalýza)"], ["polypeptidy", "duodenum: trypsin, chymotrypsin, elastáza (endopeptidázy)", 0], ["oligopeptidy", "karboxypeptidázy A, B (pankreas); aminopeptidázy, dipeptidázy (kartáčový lem)", 0], ["AK, di- a tripeptidy", "Na⁺-kotransport / PEPT1 (H⁺) → enterocyt", 1]], "Trávení bílkovin")}
<ul><li><b>Endopeptidázy</b> štěpí uvnitř řetězce: pepsin (aromatické AK), trypsin (za Lys, Arg), chymotrypsin (za aromatickými), elastáza.</li>
<li><b>Exopeptidázy</b> odštípávají z konců: karboxypeptidázy, aminopeptidázy.</li>
<li><b>Chymozin (rennin)</b> u telat sráží kasein mléka v slezu.</li>
<li><b>Vstřebání:</b> volné AK – sodíkové kotransportéry podle skupiny AK (neutrální, bazické, kyselé, iminokyseliny); <b>di-/tripeptidy</b> – PEPT1 (H⁺), v enterocytu se rozštěpí; ven do portální krve přenašeči.</li>
<li><b>Novorozenci</b> (tele, hříbě, sele) první ~24 h vstřebávají celé imunoglobuliny pinocytózou („uzávěr střeva“).</li>
<li><b>Vstup AK do buněk:</b> sekundárně aktivní Na⁺-kotransport a usnadněná difuze (přenašeče L, A, ASC, y⁺); γ-glutamylový cyklus (glutathion, GGT). Inzulin příjem AK do svalu zvyšuje.</li></ul>`],
    ["Degradace proteinů v buňce", R`<div class="cards"><div class="card"><h4>Lysozomální cesta</h4><p>Lysozomy (pH ~5) s <b>katepsiny</b> a dalšími hydrolázami. Rozkládají bílkoviny přijaté endocytózou (LDL, receptory) a vlastní organely a cytosol (<b>autofagie</b> – při hladovění). Neselektivní, nevyžaduje ubikvitin.</p></div>
<div class="card"><h4>Ubikvitin–proteazomová cesta</h4><p>Selektivní, potřebuje <b>ATP</b>:</p>
<ol><li><b>E1</b> aktivuje ubikvitin (ATP)</li><li><b>E2</b> ho převezme (konjugace)</li><li><b>E3</b> (ligáza) ho připojí na lysin cílové bílkoviny; řetízek ≥ 4 ubikvitinů = „černá známka“</li>
<li><b>26S proteazom</b> (válec 20S + regulační čepičky 19S) bílkovinu rozbalí a rozstříhá na peptidy; ubikvitin se recykluje</li></ol>
<p>Odstraňuje poškozené a špatně složené bílkoviny a krátkodobé regulační proteiny (cykliny, transkripční faktory). Kortizol a kachexie ji ve svalu zrychlují.</p></div></div>
<p>Další: kalpainy (Ca²⁺ – i zrání masa), kaspázy (apoptóza).</p>`]
  ],
  quiz: [
    ["Co aktivuje pepsinogen?", ["HCl (a pepsin autokatalyticky)", "enteropeptidáza", "trypsin", "žlučové soli"], "Kyselé pH žaludku."],
    ["Trypsin štěpí za:", ["lysinem a argininem", "aromatickými AK", "prolinem", "glycinem"], "Bazické AK."],
    ["Di- a tripeptidy se vstřebávají přes:", ["PEPT1 s H⁺", "SGLT1", "GLUT2", "pinocytózu vždy"], "V enterocytu se dorazí."],
    ["Co označuje bílkoviny pro proteazom?", ["polyubikvitin", "fosfát", "mannóza-6-P", "acetyl"], "Mannóza-6-P je adresa do lysozomu pro enzymy."],
    ["Který enzym připojuje ubikvitin na cílovou bílkovinu?", ["E3 ligáza", "E1", "proteazom", "katepsin"], "E1 aktivuje, E2 konjuguje."]
  ],
  exam: R`<ol><li><b>Žaludek:</b> HCl (denaturace), pepsin (z pepsinogenu); chymozin u telat.</li>
<li><b>Pankreas:</b> trypsin, chymotrypsin, elastáza (endo-), karboxypeptidázy (exo-); aktivace enteropeptidázou.</li>
<li><b>Kartáčový lem:</b> aminopeptidázy, dipeptidázy.</li>
<li><b>Resorpce:</b> AK Na⁺-kotransportéry, di/tripeptidy PEPT1 (H⁺); novorozenci Ig pinocytózou.</li>
<li><b>Vstup do buněk:</b> Na⁺-kotransport, usnadněná difuze, γ-glutamylový cyklus; inzulin.</li>
<li><b>Degradace:</b> lysozomy (katepsiny, autofagie); ubikvitin–proteazom (E1, E2, E3, 26S, ATP); kalpainy, kaspázy.</li></ol>`,
  cards: [
    ["Ubikvitin–proteazom", R`E1 aktivace (ATP) → E2 konjugace → E3 ligáza na Lys → polyubikvitin → 26S proteazom.`, 1],
    ["Endo- vs. exopeptidázy", R`Endo: pepsin, trypsin, chymotrypsin, elastáza. Exo: karboxypeptidázy, aminopeptidázy.`, 0]
  ]
});

BQ(2, {
  n: 86, kind: "Trávení", t: "Trávení v tlustém střevě (Eq, Cun, Su)",
  task: "Trávení a absorpce živin v tlustém střevě (specifika jednotlivých druhů zvířat – Eq, Cun, Su).",
  idea: R`Tlusté střevo vstřebává vodu a minerály a hlavně je to <b>fermentační kád</b>: mikroby štěpí vlákninu na <b>těkavé mastné kyseliny</b> (acetát, propionát, butyrát), vyrábějí vitamíny B a K. U <b>koně</b> a <b>králíka</b> (slepé střevo) nahrazuje předžaludky; králík navíc dělá <b>cékotrofii</b>.`,
  learn: [
    ["Co se v tlustém střevě děje", R`<ul><li><b>vstřebávání vody</b> (zahuštění), Na⁺, Cl⁻, K⁺ sekrece, HCO₃⁻</li>
<li><b>mikrobiální fermentace</b> vlákniny (celulóza, hemicelulóza, pektiny; β-1,4 vazby) → <b>TMK</b> (acetát, propionát, butyrát), CO₂, CH₄, H₂, laktát</li>
<li><b>butyrát</b> = hlavní palivo kolonocytů</li><li><b>syntéza vitamínů</b> K a B (vstřebávají se jen částečně)</li>
<li><b>hniloba bílkovin</b> → NH₃, biogenní aminy, indol a skatol (z tryptofanu)</li>
<li>bilirubin → sterkobilin; cholesterol → koprostanol; dekonjugace žlučových kyselin</li>
<li>sliznice bez klků, hodně pohárkových buněk (hlen); rektální podání léků (diazepam u psů)</li></ul>`],
    ["Kůň, králík, prase", R`<div class="cards">
<div class="card"><h4>Kůň (Eq)</h4><p>Obří <b>slepé střevo a velký tračník</b> = fermentační komora (býložravec se zadní fermentací). TMK pokryjí až ~70 % energie. Snadno stravitelné cukry a škrob se mají strávit v tenkém střevě; <b>přetížení škrobem</b> → přesun do tračníku → laktát, ↓ pH, úhyn bakterií, endotoxiny → <b>kolika, laminitida</b>. Bílkoviny mikrobů v tlustém střevě kůň skoro nevyužije.</p></div>
<div class="card"><h4>Králík (Cun)</h4><p>Velké <b>slepé střevo</b>; tračník třídí: velké částice vlákniny → tvrdé bobky, malé částice a mikroby → slepé střevo. <b>Cékotrofie</b>: v noci/ráno vylučuje měkké cékotrofy (bohaté na mikrobiální bílkoviny, vitamíny B a K) a rovnou je sní. Viz otázka 121.</p></div>
<div class="card"><h4>Prase (Su)</h4><p>Všežravec; tlusté střevo fermentuje zbytek škrobu a vlákniny (TMK pokryjí ~10–20 % energie), syntéza vitamínů, vstřebávání vody a minerálů. Dospělé prase zvládne víc vlákniny než sele.</p></div></div>
<p><b>Pozor:</b> u kočky nadbytek sacharidů dojde až do tlustého střeva → fermentace, plyny, průjem.</p>`]
  ],
  quiz: [
    ["Hlavní palivo kolonocytů je:", ["butyrát", "glukóza", "glutamin", "acetát"], "TMK z fermentace."],
    ["Co je cékotrofie?", ["pojídání měkkých bobků ze slepého střeva", "pojídání vlastního trusu kvůli minerálům", "fermentace v žaludku", "vylučování tvrdých bobků"], "Králík."],
    ["Proč je přetížení škrobem nebezpečné pro koně?", ["v tračníku vznikne laktát a endotoxiny → kolika, laminitida", "škrob se nevstřebá", "zvýší se glykémie", "nedostatek vitamínu K"], "Pokles pH v tlustém střevě."],
    ["Které vitamíny tvoří mikroby tlustého střeva?", ["K a B", "A a D", "C a E", "jen B12"], "Částečně se vstřebají."],
    ["Indol a skatol vznikají z:", ["tryptofanu (hniloba)", "celulózy", "tuků", "bilirubinu"], "Zápach trusu."]
  ],
  exam: R`<ol><li><b>Obecně:</b> vstřebávání vody, elektrolytů; fermentace vlákniny → TMK (acetát, propionát, butyrát), plyny; butyrát – kolonocyty; vitamíny K, B; hniloba (NH₃, indol, skatol); sterkobilin.</li>
<li><b>Kůň:</b> slepé střevo + tračník = fermentační komora, TMK hlavní energie; přetížení škrobem → acidóza, laminitida.</li>
<li><b>Králík:</b> slepé střevo, separace částic, cékotrofie (bílkoviny, B, K).</li>
<li><b>Prase:</b> menší fermentace, vitamíny, voda a minerály.</li></ol>`,
  cards: [
    ["Tlusté střevo – funkce", R`Voda a ionty, fermentace vlákniny → TMK, vitamíny K a B, hniloba bílkovin, sterkobilin.`, 0],
    ["Kůň vs. králík – tlusté střevo", R`Kůň: slepé střevo + tračník, TMK ~70 % energie. Králík: slepé střevo + cékotrofie.`, 1]
  ]
});

BQ(2, {
  n: 87, kind: "Játra", t: "Játra – exkreční funkce, žluč, žlučové kyseliny, bilirubin",
  task: "Játra – exkreční funkce (význam a složení žluči), metabolismus žlučových kyselin a bilirubinu.",
  idea: R`Žluč je „odpadní i prací“ tekutina jater: obsahuje <b>žlučové soli</b> (emulgace tuků, vylučování cholesterolu), <b>bilirubin</b> (odpad z hemu), cholesterol, fosfolipidy, HCO₃⁻ a xenobiotika. Žlučové kyseliny kolují <b>enterohepatálním oběhem</b>, bilirubin se konjuguje a mění ve střevě na sterkobilin.`,
  learn: [
    ["Žluč", R`<ul><li><b>Tvorba:</b> hepatocyty (kanalikulární žluč) + žlučovody (HCO₃⁻, voda – sekretin); u většiny zvířat se zahušťuje ve <b>žlučníku</b> (<b>kůň, potkan, holub, jelen žlučník nemají</b> – žluč teče stále).</li>
<li><b>Složení:</b> voda, <b>žlučové soli</b> (~70 % sušiny), <b>fosfolipidy</b> (lecitin), <b>cholesterol</b>, <b>bilirubin</b> (konjugovaný), elektrolyty, HCO₃⁻, IgA, xenobiotika a léky (konjugáty), kovy (Cu).</li>
<li><b>Vyprázdnění:</b> cholecystokinin (po tučném jídle) → kontrakce žlučníku, uvolnění Oddiho svěrače.</li>
<li><b>Význam:</b> trávení a vstřebávání tuků a ADEK; <b>vylučování</b> cholesterolu, bilirubinu, léků, mědi; neutralizace kyselé tráveniny; antibakteriální účinek.</li></ul>`],
    ["Žlučové kyseliny a bilirubin", R`<p><b>Žlučové kyseliny</b> (podrobně otázka 22 v I. části):</p>
<ul><li>cholesterol → <b>7α-hydroxyláza</b> → primární <b>cholová a chenodeoxycholová</b> → konjugace s <b>glycinem / taurinem</b> (kočka jen taurin) → žlučové soli</li>
<li>střevo: bakterie → sekundární <b>deoxycholová, lithocholová</b></li>
<li><b>enterohepatální oběh</b>: ~95 % reabsorpce v ileu → portální krev → játra (NTCP) → znovu do žluči; zpětně brzdí 7α-hydroxylázu</li>
<li><b>Diagnostika:</b> <b>žlučové kyseliny v séru</b> nalačno a po jídle – test jaterní funkce a portosystémového zkratu</li></ul>
<p><b>Bilirubin</b> (podrobně otázka 74): hem → biliverdin → nekonjugovaný bilirubin (albumin) → hepatocyt → <b>glukuronidace</b> → konjugovaný → aktivně do žluči (MRP2) → střevo → urobilinogen → sterkobilin (stolice), část urobilinogenu zpět krví → moč.</p>`]
  ],
  quiz: [
    ["Který druh nemá žlučník?", ["kůň", "pes", "skot", "kočka"], "Také potkan, jelen, holub."],
    ["Co způsobí vyprázdnění žlučníku?", ["cholecystokinin", "sekretin", "gastrin", "glukagon"], "Po tučném jídle."],
    ["Hlavní organická složka žluči jsou:", ["žlučové soli", "bilirubin", "cholesterol", "enzymy"], "~70 % sušiny."],
    ["Zvýšené žlučové kyseliny v séru po jídle u mladého psa svědčí o:", ["portosystémovém zkratu / poruše jater", "pankreatitidě", "hemolýze", "diabetu"], "Krev z portální žíly obejde játra."],
    ["Kterým kovem se tělo zbavuje žlučí?", ["měď", "železo", "sodík", "vápník"], "Porucha → hromadění Cu v játrech."]
  ],
  exam: R`<ol><li><b>Žluč:</b> hepatocyty + žlučovody; žlučník (ne kůň).</li>
<li><b>Složení:</b> žlučové soli, fosfolipidy, cholesterol, konjugovaný bilirubin, elektrolyty, HCO₃⁻, IgA, xenobiotika, Cu.</li>
<li><b>Význam:</b> emulgace a vstřebání tuků a ADEK, vylučování (cholesterol, bilirubin, léky, Cu), neutralizace, antibakteriální.</li>
<li><b>Žlučové kyseliny:</b> 7α-hydroxyláza, primární, konjugace Gly/Tau, sekundární, enterohepatální oběh, sérové ŽK (PSS).</li>
<li><b>Bilirubin:</b> konjugace (UGT), sekrece MRP2, urobilinogen, sterkobilin.</li></ol>`,
  cards: [
    ["Složení žluči", R`Žlučové soli, fosfolipidy, cholesterol, bilirubin, HCO₃⁻, IgA, xenobiotika, měď.`, 0],
    ["Žlučové kyseliny v séru", R`Test jaterní funkce a portosystémového zkratu (nalačno a po jídle).`, 1]
  ]
});

BQ(2, {
  n: 88, kind: "Játra", t: "Játra – metabolismus sacharidů",
  task: "Játra – úloha v metabolismu sacharidů (metabolické dráhy probíhající v játrech v resorpční a postresorpční fázi, homeostáze glukózy).",
  idea: R`Játra jsou „banka glukózy“ těla. <b>Po jídle</b> (inzulin) glukózu ukládají (glukokináza, <b>glykogeneze</b>, glykolýza → tuk). <b>Nalačno</b> (glukagon) ji vydávají: <b>glykogenolýza</b> a potom <b>glukoneogeneze</b> z laktátu, AK, glycerolu (u přežvýkavců z propionátu). Jen játra (a ledviny) mají glukóza-6-fosfatázu.`,
  learn: [
    ["Resorpční fáze (po jídle)", R`<ul><li>Portální krev přinese glukózu; vstup přes <b>GLUT2</b> (nezávisle na inzulinu, podle koncentrace).</li>
<li><b>Glukokináza</b> (vysoké Km, nebrzdí ji G6P) – pracuje, jen když je glukózy hodně; inzulin ji indukuje.</li>
<li><b>Glykogeneze</b> (glykogensyntáza aktivní, inzulin).</li>
<li><b>Glykolýza</b> → pyruvát → acetyl-CoA → <b>syntéza MK a TAG</b> → VLDL (přebytek cukru se mění na tuk).</li>
<li><b>Pentózový cyklus</b> → NADPH pro syntézy.</li>
<li>Fruktóza a galaktóza se v játrech převedou na glukózu/triózy.</li></ul>`],
    ["Postresorpční fáze (nalačno)", R`${KR.chain([["pokles glykémie", "↑ glukagon, (adrenalin, kortizol), ↓ inzulin"], ["GLYKOGENOLÝZA (hodiny)", "fosforyláza → G1P → G6P", 0], ["glukóza-6-fosfatáza", "volná glukóza do krve", 1], ["GLUKONEOGENEZE (při delším hladu)", "laktát (Coriho), alanin, glycerol, propionát", 0]], "Játra nalačno")}
<ul><li>Glykogen jater vystačí u psa ~12–24 h, pak převládne glukoneogeneze.</li>
<li><b>Přežvýkavci</b>: glukoneogeneze běží <b>stále</b> (glukóza ze střeva skoro žádná) – hlavní substrát <b>propionát</b>, dále AK, laktát, glycerol.</li>
<li><b>Kočky</b>: glukoneogeneze z AK běží trvale; málo glukokinázy → pomalé zpracování cukrů.</li></ul>
<p><b>Homeostáza glukózy:</b> inzulin × glukagon (+ adrenalin, kortizol, růstový hormon); játra udrží glykémii (~4–6 mmol/l u psa, přežvýkavci ~2,5–4) pro mozek a erytrocyty.</p>`]
  ],
  quiz: [
    ["Proč jen játra (a ledviny) zvýší glykémii z glykogenu?", ["mají glukóza-6-fosfatázu", "mají glukokinázu", "mají GLUT4", "mají více glykogenu"], "Sval tento enzym nemá."],
    ["Glukokináza má oproti hexokináze:", ["vysoké Km a není brzděna G6P", "nízké Km", "je ve svalu", "je inhibována inzulinem"], "Pracuje jen po jídle."],
    ["Hlavní substrát glukoneogeneze u přežvýkavců:", ["propionát", "acetát", "butyrát", "laktóza"], "Z bachoru."],
    ["Co se v játrech děje s přebytkem glukózy po jídle?", ["glykogen a syntéza tuku (VLDL)", "ketogeneze", "glukoneogeneze", "glykogenolýza"], "Inzulin."],
    ["Glukóza vstupuje do hepatocytu přes:", ["GLUT2 nezávisle na inzulinu", "GLUT4 s inzulinem", "SGLT1", "GLUT5"], "Obousměrný přenašeč."]
  ],
  exam: R`<ol><li><b>Resorpční fáze (inzulin):</b> GLUT2, glukokináza, glykogeneze, glykolýza → lipogeneze (VLDL), pentózový cyklus; fruktóza, galaktóza → glukóza.</li>
<li><b>Postresorpční fáze (glukagon, kortizol, adrenalin):</b> glykogenolýza → glukóza-6-fosfatáza → krev; glukoneogeneze (laktát, AK, glycerol, propionát).</li>
<li><b>Homeostáza glukózy:</b> játra jako pufr glykémie; hormonální regulace.</li>
<li><b>Druhy:</b> přežvýkavci – trvalá glukoneogeneze z propionátu; kočky – z AK, málo glukokinázy.</li></ol>`,
  cards: [
    ["Játra po jídle × nalačno (cukry)", R`Po jídle: glukokináza, glykogeneze, lipogeneze. Nalačno: glykogenolýza, glukoneogeneze, G6-fosfatáza.`, 0]
  ]
});

BQ(2, {
  n: 89, kind: "Játra", t: "Játra – metabolismus tuků a cholesterolu",
  task: "Játra – úloha v metabolismu tuků (metabolické dráhy probíhající v játrech v resorpční a postresorpční fázi, význam pro metabolismus cholesterolu).",
  idea: R`<b>Po jídle</b> játra z přebytku cukrů staví mastné kyseliny a TAG a posílají je ven ve <b>VLDL</b>; vychytávají zbytky chylomikronů. <b>Nalačno</b> pálí MK z tukové tkáně (β-oxidace) a dělají <b>ketolátky</b>. Pro cholesterol jsou centrálou: syntéza, LDL receptory, HDL, a jediný odvod – <b>žlučové kyseliny</b>.`,
  learn: [
    ["Po jídle a nalačno", R`<table><tr><th>Resorpční fáze (inzulin)</th><th>Postresorpční fáze (glukagon, adrenalin)</th></tr>
<tr><td><ul><li><b>lipogeneze</b>: glukóza → acetyl-CoA → MK (ACC, syntáza MK)</li><li>esterifikace na <b>TAG</b> a fosfolipidy</li><li>tvorba a sekrece <b>VLDL</b> (apoB-100)</li><li>vychytání <b>remnantů chylomikronů</b> (apoE)</li><li>syntéza cholesterolu (HMG-CoA-reduktáza aktivní)</li></ul></td>
<td><ul><li>lipolýza v tukové tkáni → <b>MK na albuminu</b> do jater</li><li><b>β-oxidace</b> (CAT I není brzděná malonyl-CoA)</li><li><b>ketogeneze</b> (HMG-CoA-syntáza)</li><li>glycerol → glukoneogeneze</li><li>přebytek MK → TAG → VLDL (při malé kapacitě <b>steatóza</b>)</li></ul></td></tr></table>`],
    ["Játra a cholesterol", R`<ul><li><b>syntéza</b> (HMG-CoA-reduktáza; regulace zpětnou vazbou, inzulin +, glukagon −)</li>
<li><b>příjem</b>: z remnantů chylomikronů (dietní), z LDL (LDL receptor), z HDL (SR-B1) – zpětný transport</li>
<li><b>výdej</b>: ve VLDL; jako volný cholesterol do žluči</li>
<li><b>přeměna na žlučové kyseliny</b> (7α-hydroxyláza) = hlavní cesta, jak se ho tělo zbaví</li>
<li>tvorba <b>LCAT</b>, apolipoproteinů (apoA-I, B-100, C, E), jaterní lipázy, paraoxonasy</li></ul>
<p><b>Praxe:</b> <b>jaterní lipidóza koček</b> (obézní kočka přestane žrát → masivní lipolýza, málo bílkovin pro apo-proteiny a málo karnitinu → tuk zůstane v hepatocytech), <b>lipomobilizační syndrom dojnic</b>, hyperlipidémie poníků; cholestáza → ↑ cholesterol.</p>`]
  ],
  quiz: [
    ["Ve kterém lipoproteinu játra posílají TAG ven?", ["VLDL", "chylomikronech", "HDL", "LDL"], "apoB-100."],
    ["Co v játrech nalačno vzniká z přebytku acetyl-CoA?", ["ketolátky", "glykogen", "chylomikrony", "laktóza"], "HMG-CoA-syntáza."],
    ["Hlavní cesta odstranění cholesterolu z těla je:", ["přeměna na žlučové kyseliny", "β-oxidace", "vydýchání", "vylučování močí"], "7α-hydroxyláza."],
    ["Proč vzniká jaterní lipidóza koček?", ["masivní lipolýza a nedostatečný export TAG z jater", "nadbytek inzulinu", "nedostatek tuku v krmivu", "nadbytek karnitinu"], "Hladovění obézní kočky."],
    ["Které receptory přijímají cholesterol z HDL v játrech?", ["SR-B1", "LDL receptor", "apoE receptor jen", "inzulinový receptor"], "Selektivní příjem esterů."]
  ],
  exam: R`<ol><li><b>Resorpční fáze:</b> lipogeneze (glukóza → MK), TAG, fosfolipidy, VLDL; remnanty chylomikronů; syntéza cholesterolu.</li>
<li><b>Postresorpční fáze:</b> MK z lipolýzy → β-oxidace, ketogeneze; glycerol → glukoneogeneze; přebytek → steatóza.</li>
<li><b>Cholesterol:</b> syntéza (HMG-CoA-reduktáza), příjem (chylomikrony, LDL-R, SR-B1), výdej (VLDL, žluč), žlučové kyseliny; LCAT, apo-proteiny.</li>
<li><b>Praxe:</b> lipidóza koček, lipomobilizační syndrom, hyperlipidémie.</li></ol>`,
  cards: [
    ["Játra a tuky – po jídle × nalačno", R`Po jídle: lipogeneze, VLDL. Nalačno: β-oxidace, ketogeneze, glycerol → glukóza.`, 0],
    ["Játra a cholesterol", R`Syntéza, příjem (remnanty, LDL-R, SR-B1), VLDL, žluč, žlučové kyseliny.`, 1]
  ]
});

BQ(2, {
  n: 90, kind: "Játra", t: "Játra – metabolismus proteinů",
  task: "Játra – úloha v metabolismu proteinů (metabolické dráhy probíhající v játrech v resorpční a postresorpční fázi, význam pro plazmatické proteiny).",
  idea: R`Játra jsou „dílna na aminokyseliny“: po jídle z nich staví <b>plazmatické bílkoviny</b> (albumin, srážecí faktory, transferin, apo-proteiny), přebytek <b>transaminují a deaminují</b> a dusík zabalí do <b>močoviny</b>. Nalačno používají AK ze svalu (alanin, glutamin) na <b>glukoneogenezi</b>.`,
  learn: [
    ["Dráhy", R`<ul><li><b>Syntéza bílkovin:</b> vlastní enzymy a hlavně <b>plazmatické proteiny</b> – albumin, fibrinogen a srážecí faktory (II, VII, IX, X s vitamínem K), transferin, haptoglobin, ceruloplasmin, CRP a další RAF, apolipoproteiny, angiotenzinogen, IGF-1.</li>
<li><b>Transaminace</b> (ALT, AST) a <b>oxidativní deaminace</b> (GDH) → NH₃.</li>
<li><b>Močovinový cyklus</b> (periportální hepatocyty) a <b>syntéza glutaminu</b> (perivenózní – „záchranná síť“ pro zbylý NH₃).</li>
<li><b>Glukoneogeneze</b> z glukogenních AK (alanin – glukózo-alaninový cyklus).</li>
<li>Syntéza neesenciálních AK, kreatinu (2. krok), glutathionu, karnitinu, purinů a pyrimidinů, hemu (cytochromy).</li>
<li>Rozklad AK kromě BCAA (ty jdou do svalu).</li></ul>
<table><tr><th>Resorpční fáze</th><th>Postresorpční fáze</th></tr>
<tr><td>AK z portální krve → syntéza bílkovin (inzulin), přebytek → transaminace, deaminace, močovina; uhlíkaté kostry → glukóza, tuk</td><td>AK ze svalu (alanin, glutamin) → glukoneogeneze (glukagon, kortizol); syntéza RAF; víc močoviny z endogenních bílkovin</td></tr></table>`],
    ["Praxe", R`<ul><li><b>Selhání jater</b> (ztráta > ~70 % parenchymu): ↓ <b>albumin</b> (otoky, ascites), ↓ srážecí faktory (krvácení, prodloužený PT), ↓ <b>močovina</b>, ↑ <b>NH₃</b> (jaterní encefalopatie), ↓ glukóza, ↓ cholesterol.</li>
<li><b>Portosystémový zkrat</b>: NH₃ obejde játra; amonium-urátové krystaly v moči.</li>
<li>Albumin má poločas ~2–3 týdny (pes) → klesá až u chronických procesů.</li></ul>`]
  ],
  quiz: [
    ["Které plazmatické bílkoviny játra NEtvoří?", ["imunoglobuliny", "albumin", "fibrinogen", "transferin"], "Ig z plazmatických buněk."],
    ["Kde v jaterním lalůčku probíhá močovinový cyklus?", ["v periportálních hepatocytech", "v perivenózních", "v Kupfferových buňkách", "ve žlučovodech"], "Perivenózní dělají glutamin."],
    ["Co je typické pro selhání jater?", ["↓ albumin, ↓ močovina, ↑ NH₃", "↑ albumin, ↑ močovina", "↓ NH₃", "↑ glukóza"], "Syntetická porucha."],
    ["Které AK játra skoro nerozkládají?", ["BCAA (Val, Leu, Ile)", "alanin", "aromatické", "glutamát"], "Rozkládá je sval."]
  ],
  exam: R`<ol><li><b>Syntéza:</b> plazmatické bílkoviny (albumin, fibrinogen a koagulační faktory, transferin, RAF, apo-proteiny).</li>
<li><b>Katabolismus AK:</b> transaminace, deaminace (GDH), močovinový cyklus (periportálně), glutamin (perivenózně); ne BCAA.</li>
<li><b>Resorpční fáze:</b> syntéza bílkovin, přebytek → močovina, kostry → glukóza/tuk.</li>
<li><b>Postresorpční:</b> alanin, glutamin → glukoneogeneze; RAF.</li>
<li><b>Praxe:</b> selhání jater (↓ alb, ↓ urea, ↑ NH₃, koagulopatie), PSS.</li></ol>`,
  cards: [
    ["Játra a bílkoviny – selhání", R`↓ albumin, ↓ srážecí faktory, ↓ močovina, ↑ amoniak (encefalopatie).`, 1]
  ]
});

BQ(2, {
  n: 91, kind: "Játra", t: "Narušení funkce jater, krevní markery a jaterní enzymy",
  task: "Metabolické důsledky narušení funkce jater (krevní markery) a diagnosticky významné jaterní enzymy.",
  idea: R`Poškození jater se pozná dvojím: <b>enzymy, které vytečou</b> z hepatocytů (ALT, AST, SDH, GLDH = poškození buněk; ALP, GGT = cholestáza) a <b>funkce, které chybí</b> (↓ albumin, močovina, glukóza, cholesterol, srážení; ↑ NH₃, bilirubin, žlučové kyseliny).`,
  learn: [
    ["Metabolické důsledky", R`<ul><li><b>bílkoviny:</b> ↓ albumin (otoky, ascites), ↓ koagulační faktory (krvácení)</li>
<li><b>dusík:</b> ↓ močovina, ↑ <b>NH₃</b> → <b>jaterní encefalopatie</b> (otázka 92)</li>
<li><b>cukry:</b> hypoglykémie (méně glykogenu a glukoneogeneze)</li>
<li><b>tuky:</b> ↓ cholesterol (selhání) nebo ↑ (cholestáza); steatóza</li>
<li><b>žluč a bilirubin:</b> ↑ bilirubin (ikterus), ↑ <b>žlučové kyseliny</b> v séru, malabsorpce tuků</li>
<li><b>ABR:</b> játra tvoří močovinu (H⁺ produkující) vs. glutamin; při selhání sklon k <b>metabolické alkalóze</b></li>
<li>detoxikace léků, inaktivace hormonů ↓</li></ul>
<p>Funkce selže až při ztrátě ~2/3 (70 %) parenchymu.</p>`],
    ["Jaterní enzymy", R`<table><tr><th>Enzym</th><th>Kde</th><th>Co znamená ↑</th><th>Druh</th></tr>
<tr><td><b>ALT</b></td><td>cytosol hepatocytů</td><td>poškození hepatocytů</td><td>pes, kočka (specifický)</td></tr>
<tr><td><b>AST</b></td><td>cytosol + mitochondrie; i sval</td><td>hepatocyty nebo sval (ověř CK)</td><td>kůň, přežvýkavci</td></tr>
<tr><td><b>SDH</b> (sorbitoldehydrogenáza)</td><td>cytosol hepatocytů</td><td>akutní poškození (krátký poločas)</td><td>kůň, přežvýkavci</td></tr>
<tr><td><b>GLDH</b></td><td>mitochondrie</td><td>těžší nekróza</td><td>přežvýkavci, kůň</td></tr>
<tr><td><b>ALP</b></td><td>membrány (játra, kost)</td><td>cholestáza; kost, růst; u psa indukce kortikoidy</td><td>pes, kočka (malý vzestup u kočky je významný)</td></tr>
<tr><td><b>GGT</b></td><td>membrány žlučovodů</td><td>cholestáza</td><td>přežvýkavci, kůň, kočka</td></tr>
<tr><td>LDH</td><td>všude</td><td>nespecifické</td><td></td></tr></table>
<p><b>Funkční testy:</b> albumin, močovina, glukóza, cholesterol, bilirubin, <b>žlučové kyseliny</b> (nalačno a po jídle), <b>amoniak</b>, koagulace (PT, aPTT).</p>`]
  ],
  quiz: [
    ["Jaterně specifický enzym u psa a kočky je:", ["ALT", "AST", "SDH", "CK"], "Cytosol hepatocytů."],
    ["Které enzymy ukazují na cholestázu?", ["ALP a GGT", "ALT a AST", "CK a LDH", "SDH a GLDH"], "Membránové."],
    ["Jaterní enzym pro koně a přežvýkavce s krátkým poločasem:", ["SDH", "ALT", "ALP", "lipáza"], "Akutní poškození."],
    ["Selhání jater vede k:", ["↓ albuminu, ↓ močoviny, ↑ amoniaku", "↑ albuminu", "↑ močoviny", "↓ bilirubinu"], "Syntetické funkce selžou."],
    ["Proč u psa roste ALP po kortikoidech?", ["kortikoidy indukují tvorbu ALP", "ALP uniká z kostí", "játra jsou zničená", "artefakt"], "Steroidní izoenzym."]
  ],
  exam: R`<ol><li><b>Důsledky selhání:</b> ↓ albumin (otoky), ↓ koagulační faktory, ↓ urea, ↑ NH₃ (encefalopatie), hypoglykémie, změny cholesterolu, ↑ bilirubin, ↑ ŽK, alkalóza, ↓ detoxikace.</li>
<li><b>Hepatocelulární enzymy:</b> ALT (pes, kočka), AST (+ sval; kůň, skot), SDH, GLDH.</li>
<li><b>Cholestatické:</b> ALP (pes – kortikoidy, kost), GGT (skot, kůň, kočka).</li>
<li><b>Funkční testy:</b> žlučové kyseliny, amoniak, albumin, urea, glukóza, cholesterol, bilirubin, koagulace.</li></ol>`,
  cards: [
    ["Jaterní enzymy podle druhu", R`Pes, kočka: ALT, ALP. Kůň, přežvýkavci: AST, SDH, GLDH, GGT.`, 1],
    ["Hepatocelulární vs. cholestatické", R`Hepatocelulární: ALT, AST, SDH, GLDH. Cholestatické: ALP, GGT.`, 1]
  ]
});

})();
