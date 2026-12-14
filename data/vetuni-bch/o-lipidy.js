/* I. část – obecná biochemie: lipidy (otázky 17–25). */
(function () {
const R = String.raw;

BQ(1, {
  n: 17, kind: "Lipidy", t: "Lipoproteinová lipasa, LCAT, ACAT, pankreatická lipasa, jaterní lipasa",
  task: "Lipoproteinová lipasa, LCAT, ACAT, pankreatická lipasa, jaterní lipasa (lokalizace, funkce, význam v metabolismu).",
  idea: R`Tři „stříhači“ tuku a dva „baliči“ cholesterolu. <b>Pankreatická lipáza</b> krájí tuk ve střevě, <b>LPL</b> vykládá tuk z chylomikronů a VLDL do tkání, <b>jaterní lipáza</b> dočišťuje IDL a HDL. <b>LCAT</b> balí cholesterol na HDL v krvi, <b>ACAT</b> uvnitř buněk.`,
  learn: [
    ["Příběh: stříhači a baliči", R`<ul><li><b>Pankreatická lipáza</b> je kuchař ve střevě – krájí tuk z potravy.</li>
<li><b>Lipoproteinová lipáza (LPL)</b> je výdejní okénko na stěně kapilár – z projíždějících „kamionů“ (chylomikrony, VLDL) odstřihává mastné kyseliny pro tkáně.</li>
<li><b>Jaterní lipáza</b> je úklidová četa – dočišťuje zbytky (IDL → LDL, HDL2 → HDL3).</li>
<li><b>LCAT</b> balí cholesterol v krvi: na HDL z něj udělá ester a schová ho do jádra částice.</li>
<li><b>ACAT</b> balí cholesterol uvnitř buňky do zásoby.</li></ul>
<p>Pro úplnost: tuk uložený v adipocytech štěpí <b>hormonsenzitivní lipáza</b> (zapíná ji adrenalin a glukagon, vypíná inzulin).</p>`],
    ["Tabulka enzymů", R`<table><tr><th>Enzym</th><th>Kde</th><th>Co dělá</th><th>Poznámka</th></tr>
<tr><td><b>pankreatická lipáza</b></td><td>lumen tenkého střeva</td><td>TAG potravy v poloze 1 a 3 → <b>2-monoacylglycerol + 2 MK</b></td><td>potřebuje žlučové soli a <b>kolipázu</b>, pH ~8; chybí → steatorea</td></tr>
<tr><td><b>lipoproteinová lipáza</b></td><td>endotel kapilár (heparansulfát): tuková tkáň, sval, srdce, mléčná žláza</td><td>TAG v <b>chylomikronech a VLDL</b> → MK do tkání; zbudou remnanty a IDL</td><td>aktivuje <b>apoC-II</b>; inzulin ji zvyšuje v tuku; heparin ji uvolní do plazmy</td></tr>
<tr><td><b>jaterní lipáza</b></td><td>sinusoidy jater</td><td>TAG a fosfolipidy z <b>IDL (→ LDL)</b> a HDL</td><td></td></tr>
<tr><td><b>LCAT</b> (lecitin-cholesterol-acyltransferáza)</td><td>plazma, na <b>HDL</b> (tvoří ji játra)</td><td>cholesterol + lecitin → <b>ester cholesterolu</b> + lysolecitin</td><td>aktivuje <b>apoA-I</b>; zpětný transport cholesterolu</td></tr>
<tr><td><b>ACAT</b> (acyl-CoA-cholesterol-acyltransferáza)</td><td><b>uvnitř buněk</b> (ER)</td><td>cholesterol + acyl-CoA → ester (zásoba)</td><td>enterocyt (do chylomikronů), játra (do VLDL), makrofág (pěnové buňky)</td></tr></table>`]
  ],
  quiz: [
    ["Co aktivuje lipoproteinovou lipázu?", ["apoC-II", "apoA-I", "apoB-100", "apoE"], "apoC-II dostanou chylomikrony a VLDL od HDL."],
    ["Kde působí LCAT?", ["v plazmě na HDL", "uvnitř enterocytů", "v lumen střeva", "v lysozomech"], "LCAT esterifikuje cholesterol na povrchu HDL; aktivuje ji apoA-I."],
    ["ACAT tvoří estery cholesterolu:", ["uvnitř buněk (ER)", "v plazmě", "ve střevním lumen", "v mitochondrii"], "Zásobní forma v buňce, také náplň chylomikronů a VLDL."],
    ["Co potřebuje pankreatická lipáza kromě žlučových solí?", ["kolipázu", "apoC-II", "heparin", "inzulin"], "Kolipáza ji ukotví na povrch tukové kapky pokryté žlučovými solemi."],
    ["Jaterní lipáza přeměňuje:", ["IDL na LDL", "VLDL na chylomikrony", "LDL na HDL", "TAG potravy na MK ve střevě"], "Dočišťuje IDL a HDL."]
  ],
  exam: R`<ol><li><b>Pankreatická lipáza:</b> střevo; TAG → 2-MAG + 2 MK; kolipáza, žlučové soli; deficit → steatorea.</li>
<li><b>LPL:</b> endotel kapilár (tuk, sval, srdce, mléčná žláza); hydrolýza TAG v chylomikronech a VLDL; aktivace apoC-II, inzulin; heparin ji uvolní.</li>
<li><b>Jaterní lipáza:</b> sinusoidy; IDL → LDL, HDL2 → HDL3.</li>
<li><b>LCAT:</b> plazma/HDL; cholesterol + lecitin → ester + lysolecitin; apoA-I; zpětný transport cholesterolu.</li>
<li><b>ACAT:</b> intracelulárně (ER); cholesterol + acyl-CoA → ester; enterocyt, játra, makrofágy (pěnové buňky).</li>
<li>(Hormonsenzitivní lipáza – adipocyty, adrenalin/glukagon +, inzulin −.)</li></ol>`,
  cards: [
    ["LCAT vs. ACAT", R`LCAT: plazma/HDL, cholesterol + lecitin, apoA-I. ACAT: uvnitř buněk, cholesterol + acyl-CoA.`, 1],
    ["Lipoproteinová lipáza", R`Endotel kapilár; štěpí TAG chylomikronů a VLDL; aktivuje apoC-II, inzulin; heparin uvolní.`, 1]
  ]
});

BQ(1, {
  n: 18, kind: "Lipidy", t: "β-oxidace mastných kyselin s lichým počtem uhlíků",
  task: "β-oxidace mastných kyselin s lichým počtem uhlíků (podrobně popište dráhu, výpočet energetického zisku).",
  idea: R`β-oxidace krájí mastnou kyselinu po dvou uhlících (acetyl-CoA). U lichého řetězce zbyde na konci <b>propionyl-CoA</b> (3 C), který se přes methylmalonyl-CoA (biotin) a <b>sukcinyl-CoA</b> (B12) dostane do Krebsova cyklu. Je to jediný kousek mastné kyseliny, ze kterého může vzniknout glukóza.`,
  learn: [
    ["Příběh: krájení salámu", R`<p>Mastná kyselina je salám a β-oxidace ho krájí vždy po <b>dvou plátcích</b> (acetyl-CoA). U lichého salámu (C15, C17) na konci zbyde kousek o <b>třech uhlících – propionyl-CoA</b>. Ten se nezahodí: s pomocí <b>biotinu</b> a <b>vitamínu B12</b> se z něj stane sukcinyl-CoA a vstoupí do Krebsova cyklu.</p>
<p><b>Kde:</b> matrix mitochondrie (játra, sval, srdce). Nejdřív se ale kyselina musí:</p>
<ol><li><b>aktivovat</b> v cytosolu: MK + CoA + ATP → acyl-CoA + AMP + PPi (acyl-CoA-syntetáza) = <b>−2 ATP</b>;</li>
<li><b>převézt</b> do mitochondrie <b>karnitinovým člunkem</b>: karnitinacyltransferáza I (vnější membrána; <b>brzdí ji malonyl-CoA</b>) → acylkarnitin přes translokázu → karnitinacyltransferáza II → acyl-CoA v matrix. Krátké kyseliny (≤ C12) karnitin nepotřebují.</li></ol>`],
    ["Čtyři reakce jedné otočky", R`${KR.cycle([["acyl-CoA (Cn)", "acyl-CoA-DH → FADH₂"], ["trans-Δ²-enoyl-CoA", "hydratáza +H₂O"], ["3-hydroxyacyl-CoA", "3-OH-acyl-CoA-DH → NADH"], ["3-ketoacyl-CoA", "thioláza + CoA"], ["acyl-CoA (Cn−2) + acetyl-CoA", ""]], "β-oxidace", "Jedna otočka β-oxidace (matrix mitochondrie)")}
<p>Poslední otočka u liché kyseliny (C5) dá <b>acetyl-CoA + propionyl-CoA</b>.</p>
${KR.chain([["propionyl-CoA (C3)", "propionyl-CoA-karboxyláza, biotin, ATP", 0], ["D-methylmalonyl-CoA", "racemáza"], ["L-methylmalonyl-CoA", "methylmalonyl-CoA-mutáza, vitamín B12", 0], ["sukcinyl-CoA → Krebsův cyklus", "", 1]], "Osud propionyl-CoA")}`],
    ["Výpočet: C15 (kyselina pentadekanová)", R`<p>Kyselina s n uhlíky (lichá): <b>(n − 3)/2 otoček</b> = stejný počet acetyl-CoA + 1 propionyl-CoA.</p>
<table><tr><th>C15: 6 otoček</th><th>ATP</th></tr>
<tr><td>6 acetyl-CoA × 12</td><td>72</td></tr>
<tr><td>6 NADH × 3</td><td>18</td></tr>
<tr><td>6 FADH₂ × 2</td><td>12</td></tr>
<tr><td>propionyl-CoA → sukcinyl-CoA → oxalacetát (GTP + FADH₂ + NADH = 6) − 1 ATP na karboxylaci</td><td>5</td></tr>
<tr><td>aktivace</td><td>−2</td></tr><tr><th>celkem</th><th>105</th></tr></table>
<p><b>Praxe:</b> u přežvýkavců je propionyl-CoA běžný (propionát z bachoru). Bez <b>kobaltu</b> není B12 → hromadí se methylmalonyl-CoA a vázne glukoneogeneze.</p>`]
  ],
  quiz: [
    ["Co zbyde na konci β-oxidace liché mastné kyseliny?", ["propionyl-CoA", "acetoacetyl-CoA", "malonyl-CoA", "butyryl-CoA"], "Tři uhlíky, které se převedou na sukcinyl-CoA."],
    ["Který vitamín potřebuje methylmalonyl-CoA-mutáza?", ["B12", "B6", "B1", "biotin"], "Biotin potřebuje předchozí karboxyláza."],
    ["Co brzdí karnitinacyltransferázu I?", ["malonyl-CoA", "acetyl-CoA", "citrát", "karnitin"], "Když se syntetizují MK, nemají se zároveň pálit."],
    ["Kolik FADH₂ vznikne v jedné otočce β-oxidace?", ["1", "2", "0", "3"], "Acyl-CoA-dehydrogenáza; druhá dehydrogenace dá NADH."],
    ["Kolik ATP stojí aktivace mastné kyseliny?", ["2 (ATP → AMP)", "1", "0", "3"], "ATP → AMP + PPi = dvě makroergní vazby."]
  ],
  exam: R`<ol><li><b>Aktivace</b> (cytosol): MK + CoA + ATP → acyl-CoA + AMP + PPi (−2 ATP).</li>
<li><b>Karnitinový člunek:</b> CAT I (brzdí malonyl-CoA) → translokáza → CAT II; matrix mitochondrie.</li>
<li><b>Otočka:</b> dehydrogenace (FADH₂) → hydratace → dehydrogenace (NADH) → thiolýza (acetyl-CoA + acyl-CoA −2 C).</li>
<li><b>Konec liché MK:</b> propionyl-CoA → methylmalonyl-CoA (karboxyláza, biotin, ATP) → sukcinyl-CoA (mutáza, B12) → Krebs.</li>
<li><b>Bilance C15:</b> 6 otoček: 6 × 12 + 6 × 3 + 6 × 2 + 5 (propionyl) − 2 = <b>105 ATP</b>.</li>
<li>Propionyl je glukogenní; deficit Co/B12 u přežvýkavců.</li></ol>`,
  cards: [
    ["Propionyl-CoA → sukcinyl-CoA", R`Propionyl-CoA-karboxyláza (biotin, ATP) → methylmalonyl-CoA → mutáza (B12) → sukcinyl-CoA.`, 1],
    ["Bilance β-oxidace C15", R`6 otoček: 72 + 18 + 12 + 5 (propionyl) − 2 = <b>105 ATP</b>.`, 2],
    ["4 reakce β-oxidace", R`Dehydrogenace (FAD) → hydratace → dehydrogenace (NAD⁺) → thiolýza.`, 1]
  ]
});

BQ(1, {
  n: 19, kind: "Lipidy", t: "β-oxidace kyseliny olejové (C18:1)",
  task: "β-oxidace kyseliny olejové (C18:1) (podrobně popište dráhu, výpočet energetického zisku).",
  idea: R`Kyselina olejová má jednu <b>cis-dvojnou vazbu na C9</b>. Po 3 normálních otočkách přijde <b>enoyl-CoA-izomeráza</b> a přetočí ji na trans – první dehydrogenace v té otočce odpadne, chybí 1 FADH₂. Celkem 8 otoček, 9 acetyl-CoA, <b>144 ATP</b> (stearová 146).`,
  learn: [
    ["Příběh: zlom v salámu", R`<p>Kyselina olejová (C18, ω-9) má uprostřed řetězce „zlom“ – <b>cis</b>-dvojnou vazbu mezi C9 a C10. Stroje β-oxidace ale umí zpracovat jen <b>trans</b>-dvojnou vazbu (tu si normálně udělají samy acyl-CoA-dehydrogenázou).</p>
<p>Aktivace a karnitinový člunek jsou stejné jako v otázce 18. Pak:</p>
<ol><li><b>3 normální otočky</b> → 3 acetyl-CoA; zbyde <b>cis-Δ³-dodecenoyl-CoA</b> (C12, dvojná vazba teď mezi C3 a C4).</li>
<li>Přijde mechanik <b>enoyl-CoA-izomeráza</b>: cis-Δ³ → <b>trans-Δ²</b>-enoyl-CoA, což už je substrát hydratázy.</li>
<li>Dvojná vazba je hotová, takže <b>krok s acyl-CoA-dehydrogenázou odpadne → chybí 1 FADH₂</b>.</li>
<li>Pak <b>5 dalších otoček</b> normálně.</li></ol>
${KR.chain([["oleoyl-CoA (C18, cis-Δ⁹)", "3 otočky → 3 acetyl-CoA"], ["cis-Δ³-dodecenoyl-CoA (C12)", "enoyl-CoA-izomeráza", 0], ["trans-Δ²-dodecenoyl-CoA", "hydratáza … (bez FADH₂)"], ["dál 5 otoček", "→ 6 acetyl-CoA", 1]], "Kyselina olejová v β-oxidaci")}`],
    ["Výpočet", R`<table><tr><th>Kyselina olejová: 8 otoček, 9 acetyl-CoA</th><th>ATP</th></tr>
<tr><td>9 acetyl-CoA × 12</td><td>108</td></tr><tr><td>8 NADH × 3</td><td>24</td></tr>
<tr><td>7 FADH₂ × 2 (jeden chybí kvůli izomeráze)</td><td>14</td></tr><tr><td>aktivace</td><td>−2</td></tr><tr><th>celkem</th><th>144</th></tr></table>
<p>Pro srovnání nasycená <b>stearová (C18:0) = 146 ATP</b>, palmitová (C16:0) = 129 ATP.</p>
<p>U vícenásobně nenasycených (linolová C18:2) je potřeba ještě <b>2,4-dienoyl-CoA-reduktáza</b> (spotřebuje NADPH).</p>`]
  ],
  quiz: [
    ["Který enzym navíc potřebuje β-oxidace kyseliny olejové?", ["enoyl-CoA-izomeráza", "2,4-dienoyl-CoA-reduktáza", "propionyl-CoA-karboxyláza", "methylmalonyl-CoA-mutáza"], "Přetočí cis-Δ³ na trans-Δ²."],
    ["Kolik ATP dá kyselina olejová (klasicky)?", ["144", "146", "129", "105"], "O 2 méně než stearová – chybí 1 FADH₂."],
    ["Kolik acetyl-CoA vznikne z kyseliny olejové?", ["9", "8", "18", "7"], "C18 / 2 = 9; otoček je 8."],
    ["Kde je dvojná vazba v kyselině olejové?", ["cis mezi C9 a C10", "trans mezi C2 a C3", "cis mezi C6 a C7", "dvě vazby C9 a C12"], "ω-9 mononenasycená kyselina."]
  ],
  exam: R`<ol><li>Kyselina olejová C18:1, cis-Δ⁹ (ω-9). Aktivace (−2 ATP), karnitinový člunek, matrix mitochondrie.</li>
<li>3 otočky → 3 acetyl-CoA; cis-Δ³-dodecenoyl-CoA → <b>enoyl-CoA-izomeráza</b> → trans-Δ²-enoyl-CoA (odpadá acyl-CoA-dehydrogenáza, −1 FADH₂); 5 dalších otoček.</li>
<li><b>Bilance:</b> 9 acetyl-CoA × 12 = 108; 8 NADH × 3 = 24; 7 FADH₂ × 2 = 14; −2 → <b>144 ATP</b> (stearová 146).</li>
<li>Polynenasycené: + 2,4-dienoyl-CoA-reduktáza (NADPH).</li></ol>`,
  cards: [
    ["Bilance kyseliny olejové", R`9 acetyl-CoA (108) + 8 NADH (24) + 7 FADH₂ (14) − 2 = <b>144 ATP</b>.`, 1],
    ["Enoyl-CoA-izomeráza", R`cis-Δ³ → trans-Δ²-enoyl-CoA; u nenasycených MK; ušetří krok s FAD (−1 FADH₂).`, 0]
  ]
});

BQ(1, {
  n: 20, kind: "Lipidy", t: "Biosyntéza mastných kyselin, acetyl-CoA-karboxyláza",
  task: "Biosyntéza mastných kyselin (lokalizace, substráty, popis dráhy, zdroje NADPH). Acetyl-CoA-karboxyláza (regulace).",
  idea: R`β-oxidace pozpátku, ale v jiné továrně: <b>cytosol</b>, nosič <b>ACP</b>, nářadí <b>NADPH</b>. Stavební díl je <b>malonyl-CoA</b> z acetyl-CoA-karboxylázy (biotin; regulační enzym). Syntáza mastných kyselin v 7 otočkách složí <b>palmitát</b> (C16).`,
  learn: [
    ["Příběh: montážní linka", R`<p>Po jídle je cukrů dost a inzulin velí: „ukládej“. Játra, tuková tkáň a laktující mléčná žláza staví z přebytku <b>mastné kyseliny</b>. Je to β-oxidace pozpátku, ale úplně oddělená, aby se stavba a bourání nepletly:</p>
<table><tr><th></th><th>β-oxidace</th><th>syntéza MK</th></tr>
<tr><td>kde</td><td>mitochondrie</td><td><b>cytosol</b></td></tr><tr><td>nosič</td><td>CoA</td><td><b>ACP</b></td></tr>
<tr><td>redukční činidlo</td><td>FAD, NAD⁺</td><td><b>NADPH</b></td></tr><tr><td>stavební / bourací díl</td><td>acetyl-CoA</td><td><b>malonyl-CoA</b></td></tr></table>
<p>Malonyl-CoA má 3 uhlíky: jeden hned odpadne jako CO₂ a právě to „táhne“ připojení dopředu.</p>
<p><b>Acetyl-CoA</b> musí z mitochondrie ven jako <b>citrát</b> (citrátový člunek) a v cytosolu ho rozštěpí <b>ATP-citrátlyáza</b>. U <b>přežvýkavců</b> je hlavní zdroj <b>acetát a β-hydroxybutyrát</b> z bachoru (glukózu šetří).</p>`],
    ["Dva enzymy", R`<h3>1. Acetyl-CoA-karboxyláza (ACC) – vrátný</h3>
<p class="mono">acetyl-CoA + HCO₃⁻ + ATP → malonyl-CoA (biotin)</p>
<ul><li><b>Aktivuje:</b> citrát (alostericky, polymerace enzymu), <b>inzulin</b> (defosforylace).</li>
<li><b>Brzdí:</b> palmitoyl-CoA (produkt), <b>glukagon, adrenalin</b> (fosforylace přes PKA a AMP-kinázu).</li>
<li>Malonyl-CoA zároveň <b>brzdí karnitinacyltransferázu I</b> → MK se nevyrábějí a nepálí naráz.</li></ul>
<h3>2. Syntáza mastných kyselin – montážní linka</h3>
${KR.cycle([["acyl-ACP + malonyl-ACP", "kondenzace −CO₂"], ["3-ketoacyl-ACP", "redukce NADPH"], ["3-hydroxyacyl-ACP", "dehydratace −H₂O"], ["enoyl-ACP", "redukce NADPH"], ["acyl-ACP o 2 C delší", ""]], "syntáza MK", "Jedna otočka syntázy mastných kyselin")}
<p>Po <b>7 otočkách</b> vznikne <b>palmitát</b> (C16), uvolní ho thioesteráza.</p>
<p class="mono">8 acetyl-CoA + 7 ATP + 14 NADPH → palmitát</p>`],
    ["NADPH a co se děje dál", R`<p><b>Zdroje NADPH:</b> <b>pentózový cyklus</b> (hlavní), <b>jablečný enzym</b> (malát → pyruvát + CO₂ + NADPH), cytosolová <b>isocitrátdehydrogenáza</b> (u přežvýkavců důležitá).</p>
<p><b>Úpravy v ER:</b> prodloužení (elongázy) a dvojné vazby (desaturázy). Savci neumějí dvojnou vazbu za C9 → <b>linolová a α-linolenová kyselina jsou esenciální</b>. <b>Kočky</b> mají slabou Δ6-desaturázu → potřebují i <b>arachidonovou</b>.</p>
<p>Mléčná žláza přežvýkavců staví hlavně krátké a střední MK (C4–C14), viz otázka 119.</p>`]
  ],
  quiz: [
    ["Kde probíhá syntéza mastných kyselin?", ["v cytosolu", "v matrix mitochondrie", "v peroxisomech", "v lysozomech"], "Úpravy (elongace, desaturace) pak v ER."],
    ["Který enzym je regulační v syntéze MK?", ["acetyl-CoA-karboxyláza", "thioesteráza", "ATP-citrátlyáza", "karnitinacyltransferáza I"], "Tvoří malonyl-CoA, kofaktor biotin."],
    ["Co aktivuje acetyl-CoA-karboxylázu?", ["citrát a inzulin", "glukagon a adrenalin", "palmitoyl-CoA", "AMP"], "Citrát alostericky, inzulin defosforylací."],
    ["Hlavní zdroj NADPH pro syntézu MK je:", ["pentózový cyklus", "glykolýza", "Krebsův cyklus", "β-oxidace"], "Dále jablečný enzym a cytosolová isocitrát-DH."],
    ["Proč je kyselina linolová esenciální?", ["savci neumějí dvojnou vazbu za C9", "nelze ji prodloužit", "neumí ji aktivovat", "rozkládá se v játrech"], "Desaturázy savců pracují jen do C9."],
    ["Co je produktem syntázy mastných kyselin?", ["palmitát (C16)", "stearát (C18)", "oleát (C18:1)", "butyrát (C4)"], "Delší a nenasycené vznikají v ER."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> cytosol jater, tukové tkáně, mléčné žlázy; po jídle (inzulin).</li>
<li><b>Substráty:</b> acetyl-CoA (citrátový člunek, ATP-citrátlyáza; přežvýkavci acetát, BHB), ATP, HCO₃⁻, NADPH.</li>
<li><b>ACC:</b> acetyl-CoA + HCO₃⁻ + ATP → malonyl-CoA (biotin); + citrát, inzulin; − palmitoyl-CoA, glukagon, adrenalin; malonyl-CoA brzdí CAT I.</li>
<li><b>Syntáza MK</b> (ACP): kondenzace (−CO₂) → redukce (NADPH) → dehydratace → redukce (NADPH); 7 otoček → palmitát. 8 acetyl-CoA + 7 ATP + 14 NADPH.</li>
<li><b>NADPH:</b> pentózový cyklus, jablečný enzym, cytosolová isocitrát-DH.</li>
<li><b>ER:</b> elongace, desaturace; esenciální linolová, α-linolenová (kočka i arachidonová).</li></ol>`,
  cards: [
    ["Regulace acetyl-CoA-karboxylázy", R`+ citrát, inzulin (defosforylace) · − palmitoyl-CoA, glukagon, adrenalin (fosforylace).`, 1],
    ["Syntéza MK vs. β-oxidace", R`Cytosol × mitochondrie; ACP × CoA; NADPH × FAD/NAD⁺; malonyl-CoA × acetyl-CoA.`, 0],
    ["Zdroje NADPH pro syntézu MK", R`Pentózový cyklus, jablečný enzym, cytosolová isocitrátdehydrogenáza.`, 2]
  ]
});

BQ(1, {
  n: 21, kind: "Lipidy", t: "Syntéza cholesterolu, HMG-CoA-reduktáza",
  task: "Syntéza cholesterolu (vznik a další využití, metabolické dráhy). HMG-CoA-reduktáza – regulace syntézy.",
  idea: R`Cholesterol se staví jako LEGO: 3 acetyl-CoA → <b>HMG-CoA</b> → <b>mevalonát</b> (HMG-CoA-reduktáza, regulační krok) → izopreny (C5) → skvalen (C30) → lanosterol → <b>cholesterol (C27)</b>. Využití: membrány, žlučové kyseliny, steroidní hormony, vitamín D.`,
  learn: [
    ["Příběh: LEGO z dvouuhlíkových kostek", R`${KR.chain([["3 acetyl-CoA", "thioláza, HMG-CoA-syntáza"], ["HMG-CoA (C6)", "HMG-CoA-reduktáza, 2 NADPH", 0], ["mevalonát", "3 ATP, −CO₂"], ["izopentenyl-PP (C5)", "5 + 5 + 5"], ["farnesyl-PP (C15)", "2 × farnesyl"], ["skvalen (C30)", "epoxidace, cyklizace"], ["lanosterol (C30)", "−3 methyly (ER)"], ["cholesterol (C27)", "", 1]], "Syntéza cholesterolu (cytosol + ER)")}
<p><b>HMG-CoA-reduktáza</b> je vrátný: rozhoduje, jestli se bude stavět. Je v membráně ER a je to <b>rychlost určující krok</b>.</p>
<p><b>Kde:</b> cytosol + ER všech jaderných buněk, nejvíc <b>játra</b>, střevo, kůže, kůra nadledvin, gonády. Býložravci si vyrobí veškerý cholesterol sami (rostliny ho nemají).</p>
<p><b>Spotřeba:</b> 18 acetyl-CoA, 36 ATP, 16 NADPH. Z farnesyl-PP odbočují <b>ubichinon</b>, <b>dolichol</b> a prenylace bílkovin.</p>`],
    ["Regulace a využití", R`<p><b>Regulace HMG-CoA-reduktázy:</b></p>
<ul><li><b>Zpětná vazba:</b> cholesterol (vlastní i z potravy, přes LDL), mevalonát a žlučové kyseliny → méně enzymu (transkripce přes SREBP) a rychlejší rozklad.</li>
<li><b>Hormony:</b> inzulin, tyroxin → defosforylace = <b>aktivní</b>; glukagon, glukokortikoidy → cAMP → fosforylace = <b>neaktivní</b>.</li>
<li><b>Léky:</b> <b>statiny</b> (kompetitivní inhibitory).</li></ul>
<p><b>Využití cholesterolu:</b></p>
<ul><li>membrány (tekutost), lipoproteiny</li><li><b>žlučové kyseliny</b> – hlavní cesta, jak se cholesterolu zbavit (otázka 22)</li>
<li><b>steroidní hormony</b>: kortizol, aldosteron, pohlavní hormony (přes pregnenolon)</li><li><b>vitamín D₃</b> ze 7-dehydrocholesterolu v kůži (UV)</li></ul>
<p><b>Pozor:</b> HMG-CoA v cytosolu jde na cholesterol, v mitochondrii jater na ketolátky.</p>`]
  ],
  quiz: [
    ["Který enzym je regulační v syntéze cholesterolu?", ["HMG-CoA-reduktáza", "HMG-CoA-syntáza", "HMG-CoA-lyáza", "skvalensyntáza"], "Mevalonát; cíl statinů."],
    ["Co je prvním cyklickým meziproduktem?", ["lanosterol", "skvalen", "mevalonát", "farnesyl-PP"], "Skvalen je lineární, cyklizací vznikne lanosterol."],
    ["Jak inzulin ovlivní HMG-CoA-reduktázu?", ["aktivuje ji defosforylací", "inhibuje ji fosforylací", "nemá vliv", "zvýší její rozklad"], "Glukagon a glukokortikoidy naopak fosforylací vypínají."],
    ["Který produkt NEvzniká z cholesterolu?", ["kyselina arachidonová", "kortizol", "vitamín D₃", "kyselina cholová"], "Arachidonová je mastná kyselina (z fosfolipidů)."],
    ["Kolik uhlíků má cholesterol?", ["27", "30", "15", "18"], "Lanosterol má 30, odstraní se 3 methyly."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> cytosol + ER; játra, střevo, kůže, nadledviny, gonády.</li>
<li><b>Dráha:</b> 2 acetyl-CoA → acetoacetyl-CoA → + acetyl-CoA → HMG-CoA → mevalonát (HMG-CoA-reduktáza, 2 NADPH) → izopentenyl-PP (C5) → geranyl-PP → farnesyl-PP → skvalen (C30) → lanosterol → cholesterol (C27).</li>
<li><b>Regulace reduktázy:</b> zpětná vazba cholesterolem, žlučovými kys.; inzulin, T4 aktivují (defosforylace); glukagon, glukokortikoidy inhibují (fosforylace); statiny.</li>
<li><b>Využití:</b> membrány, žlučové kyseliny, steroidní hormony, vitamín D₃; odbočky ubichinon, dolichol.</li></ol>`,
  cards: [
    ["Syntéza cholesterolu – klíčové meziprodukty", R`Acetyl-CoA → HMG-CoA → <b>mevalonát</b> → izopreny (C5) → skvalen (C30) → lanosterol → cholesterol (C27).`, 0],
    ["Regulace HMG-CoA-reduktázy", R`− cholesterol, žlučové kys. (zpětná vazba), glukagon, glukokortikoidy, statiny · + inzulin, tyroxin.`, 1]
  ]
});

BQ(1, {
  n: 22, kind: "Lipidy", t: "Přeměna cholesterolu na žlučové kyseliny",
  task: "Přeměna cholesterolu na žlučové kyseliny (primární, sekundární). Konjugace žlučových kyselin. Význam žlučových kyselin.",
  idea: R`Steroidní jádro tělo rozbít neumí, takže cholesterol se „převlékne“ na <b>žlučovou kyselinu</b> a odejde žlučí. Játra (7α-hydroxyláza) dělají <b>primární</b> (cholová, chenodeoxycholová), konjugují je s <b>glycinem nebo taurinem</b>; bakterie ve střevě z nich dělají <b>sekundární</b> (deoxycholová, lithocholová).`,
  learn: [
    ["Příběh: cholesterol jako prací prášek", R`<p>Cholesterol tělo neumí rozložit – jeho steroidní kruhy jsou nerozbitné. Jediná cesta ven: převléknout ho za <b>žlučovou kyselinu</b> a poslat žlučí do střeva. Tam funguje jako <b>prací prášek</b>: obalí tukové kapky a rozbije je na drobné (emulgace). Pak se většina vrátí do jater a jde znovu do práce (<b>enterohepatální oběh</b>).</p>
${KR.chain([["cholesterol", "7α-hydroxyláza (P450, regulační)", 0], ["7α-hydroxycholesterol", "další hydroxylace (12α)"], ["PRIMÁRNÍ: cholová, chenodeoxycholová", "konjugace s Gly / Tau", 1], ["žlučové soli (glyko-, tauro-)", "střevní bakterie: dekonjugace, −OH na C7"], ["SEKUNDÁRNÍ: deoxycholová, lithocholová", "", 2]], "Vznik žlučových kyselin")}`],
    ["Primární, konjugace, sekundární", R`<ul><li><b>Játra</b>, hydroxylace cytochromem P450 (O₂, NADPH, vitamín C). Regulační enzym <b>7α-hydroxyláza</b>; brzdí ji zpětně žlučové kyseliny vracející se z ilea.</li>
<li><b>Primární:</b> <b>cholová</b> (OH na C3, 7, 12) a <b>chenodeoxycholová</b> (OH na C3, 7).</li>
<li><b>Konjugace</b> (játra) s <b>glycinem</b> nebo <b>taurinem</b> → glykocholová, taurocholová… Při pH žluči jsou jako Na⁺/K⁺ soli = <b>žlučové soli</b>: lépe rozpustné, silnější emulgátory.</li>
<li><b>Sekundární</b> (střevo, bakterie): dekonjugace a odstranění OH na C7: cholová → <b>deoxycholová</b>, chenodeoxycholová → <b>lithocholová</b> (toxická, málo se vstřebává). Ursodeoxycholová (medvědi) se používá jako lék.</li>
<li><b>Enterohepatální oběh:</b> ~95 % se vstřebá v ileu → portální krev → játra; ~5 % odejde stolicí (to je ztráta cholesterolu).</li></ul>`],
    ["Význam a kočka", R`<p><b>Význam:</b> emulgace tuků; aktivace pankreatické lipázy; <b>směsné micely</b> (vstřebání tuků a vitamínů A, D, E, K); <b>vylučování cholesterolu</b>; brání vysrážení cholesterolu ve žluči (žlučové kameny); antibakteriální účinek.</p>
<p><b>Praxe:</b> <b>kočka konjuguje jen s taurinem</b> a sama si ho vyrobí málo → taurin musí být v krmivu. Deficit → <b>dilatační kardiomyopatie</b>, degenerace sítnice, poruchy reprodukce (otázka 129).</p>`]
  ],
  quiz: [
    ["Regulační enzym syntézy žlučových kyselin je:", ["7α-hydroxyláza", "HMG-CoA-reduktáza", "12α-hydroxyláza", "UDP-glukuronosyltransferáza"], "Cytochrom P450 v játrech; brzdí ho žlučové kyseliny."],
    ["Které žlučové kyseliny jsou primární?", ["cholová a chenodeoxycholová", "deoxycholová a lithocholová", "glykocholová a taurocholová", "ursodeoxycholová a lithocholová"], "Vznikají v játrech z cholesterolu."],
    ["S čím konjuguje žlučové kyseliny kočka?", ["jen s taurinem", "jen s glycinem", "s glycinem i taurinem", "s glukuronovou kyselinou"], "Proto je taurin pro kočky esenciální."],
    ["Kde se žlučové kyseliny vstřebávají zpět?", ["v ileu", "v duodenu", "v žaludku", "v tlustém střevě"], "~95 % – enterohepatální oběh."],
    ["Sekundární žlučové kyseliny vznikají:", ["činností střevních bakterií", "v hepatocytech", "ve žlučníku", "v pankreatu"], "Dekonjugace a 7α-dehydroxylace."]
  ],
  exam: R`<ol><li><b>Játra:</b> cholesterol → 7α-hydroxycholesterol (7α-hydroxyláza, P450, regulační; zpětná vazba).</li>
<li><b>Primární:</b> cholová (3,7,12-OH), chenodeoxycholová (3,7-OH).</li>
<li><b>Konjugace:</b> glycin / taurin → žlučové soli (Na⁺, K⁺); kočka jen taurin.</li>
<li><b>Sekundární:</b> bakterie – dekonjugace, −7-OH: deoxycholová, lithocholová.</li>
<li><b>Enterohepatální oběh:</b> 95 % reabsorpce v ileu.</li>
<li><b>Význam:</b> emulgace, aktivace lipázy, micely (tuky, ADEK), vylučování cholesterolu, prevence litiázy, antibakteriální.</li></ol>`,
  cards: [
    ["Primární vs. sekundární žlučové kyseliny", R`Primární (játra): cholová, chenodeoxycholová. Sekundární (bakterie): deoxycholová, lithocholová.`, 1],
    ["Kočka a taurin", R`Konjuguje žlučové kys. jen s taurinem, sama ho tvoří málo → deficit: dilatační kardiomyopatie, degenerace sítnice.`, 2]
  ]
});

BQ(1, {
  n: 23, kind: "Lipidy", t: "Syntéza glycerofosfolipidů",
  task: "Syntéza glycerofosfolipidů (rozdělení, biosyntéza, význam, zapojení do metabolismu).",
  idea: R`Fosfolipid je panáček s vodomilnou hlavou (fosfát + cholin/ethanolamin/serin/inositol) a dvěma vodoodpudivými ocásky. Výroba v ER začíná společným polotovarem <b>kyselinou fosfatidovou</b>; hlava se pak připojí buď aktivovaná (<b>CDP-cholin</b>), nebo se aktivuje tělo (<b>CDP-diacylglycerol</b>).`,
  learn: [
    ["Příběh: panáčci, kteří staví zdi", R`<p>Fosfolipid má <b>hlavu</b>, která miluje vodu, a <b>dva ocásky</b> z mastných kyselin, které vodu nesnášejí. Postaví se do dvou řad zády k sobě a vznikne <b>membrána</b>.</p>
<p><b>Stavba:</b> glycerol + 2 MK (C1, C2) + fosfát (C3) + polární skupina.</p>
<table><tr><th>Fosfolipid</th><th>Hlava</th><th>Kde se uplatní</th></tr>
<tr><td>fosfatidylcholin (<b>lecitin</b>)</td><td>cholin</td><td>membrány, žluč, lipoproteiny, <b>surfaktant</b></td></tr>
<tr><td>fosfatidylethanolamin (kefalin)</td><td>ethanolamin</td><td>membrány (vnitřní list)</td></tr>
<tr><td>fosfatidylserin</td><td>serin</td><td>vnitřní list; při apoptóze ven; srážení krve</td></tr>
<tr><td>fosfatidylinositol</td><td>inositol</td><td>signalizace (PIP₂), GPI kotvy</td></tr>
<tr><td><b>kardiolipin</b></td><td>2× kys. fosfatidová + glycerol</td><td>vnitřní membrána mitochondrií</td></tr>
<tr><td>plazmalogeny</td><td>éterová vazba na C1</td><td>myelin, srdce</td></tr></table>`],
    ["Biosyntéza v ER", R`${KR.chain([["glycerol-3-P (z glycerolu nebo DHAP)", "+ 2 acyl-CoA"], ["kyselina fosfatidová", "→ cesta A nebo B", 0], ["A: → DAG + CDP-cholin", "fosfatidylcholin, -ethanolamin, -serin", 1], ["B: + CTP → CDP-DAG", "+ inositol → PI; + glycerol-3-P → kardiolipin", 2]], "Syntéza glycerofosfolipidů")}
<ul><li><b>Cesta A (aktivovaná hlava):</b> cholin → fosfocholin → <b>CDP-cholin</b> (CTP); diacylglycerol + CDP-cholin → <b>fosfatidylcholin</b>. Stejně ethanolamin. Fosfatidylserin výměnou ethanolaminu za serin. V játrech jde i PE → PC methylací (3× SAM).</li>
<li><b>Cesta B (aktivované tělo):</b> kyselina fosfatidová + CTP → <b>CDP-diacylglycerol</b> → + inositol → <b>fosfatidylinositol</b>; + glycerol-3-P → fosfatidylglycerol → <b>kardiolipin</b>.</li>
<li><b>Zapojení:</b> diacylglycerol + acyl-CoA = <b>triacylglycerol</b> → fosfolipidy a tuk mají společný polotovar.</li></ul>
<p><b>Rozklad:</b> fosfolipázy A₁, <b>A₂</b> (uvolní kyselinu arachidonovou → eikosanoidy), C (→ IP₃ + DAG), D.</p>
<p><b>Význam:</b> membrány; <b>surfaktant</b> (dipalmitoylfosfatidylcholin; nedostatek u předčasně narozených mláďat); lecitin ve žluči a lipoproteinech; signalizace.</p>`]
  ],
  quiz: [
    ["Společný meziprodukt syntézy fosfolipidů a TAG je:", ["kyselina fosfatidová / diacylglycerol", "CDP-cholin", "fosfatidylinositol", "sfingosin"], "DAG + acyl-CoA = TAG."],
    ["Fosfatidylinositol vzniká z:", ["CDP-diacylglycerolu a inositolu", "DAG a CDP-inositolu", "fosfatidylserinu", "ceramidu"], "Cesta s aktivovaným tělem."],
    ["Hlavní složka surfaktantu je:", ["dipalmitoylfosfatidylcholin", "fosfatidylserin", "kardiolipin", "sfingomyelin"], "Snižuje povrchové napětí v alveolech."],
    ["Kardiolipin je typický pro:", ["vnitřní membránu mitochondrií", "myelin", "plazmatickou membránu erytrocytů", "žluč"], "Udržuje komplexy dýchacího řetězce."],
    ["Která fosfolipáza uvolňuje kyselinu arachidonovou?", ["A₂", "C", "D", "A₁"], "Arachidonová bývá na C2; → prostaglandiny, leukotrieny."]
  ],
  exam: R`<ol><li><b>Stavba, rozdělení:</b> glycerol + 2 MK + fosfát + hlava; PC (lecitin), PE, PS, PI, kardiolipin, plazmalogeny.</li>
<li><b>Syntéza (ER):</b> glycerol-3-P + 2 acyl-CoA → kys. fosfatidová. A: → DAG + CDP-cholin/ethanolamin → PC/PE (PS výměnou). B: + CTP → CDP-DAG + inositol → PI; → kardiolipin.</li>
<li><b>Zapojení:</b> DAG → TAG; PIP₂ → IP₃ + DAG; arachidonová → eikosanoidy.</li>
<li><b>Význam:</b> membrány, surfaktant (DPPC), žluč, lipoproteiny, signalizace, srážení. Fosfolipázy A₁, A₂, C, D.</li></ol>`,
  cards: [
    ["Dvě cesty syntézy fosfolipidů", R`A: aktivovaná hlava (CDP-cholin + DAG → PC). B: aktivované tělo (CDP-DAG + inositol → PI, kardiolipin).`, 1],
    ["Surfaktant", R`Dipalmitoylfosfatidylcholin; snižuje povrchové napětí v alveolech.`, 1]
  ]
});

BQ(1, {
  n: 24, kind: "Lipidy", t: "Metabolismus sfingolipidů",
  task: "Metabolismus sfingolipidů (rozdělení, biosyntéza, význam).",
  idea: R`Sfingolipidy mají místo glycerolu páteř ze <b>sfingosinu</b> (serin + palmitoyl-CoA). Základ je <b>ceramid</b>; s fosfocholinem z něj je <b>sfingomyelin</b> (myelin), s cukrem <b>cerebrosid</b>, s řetízkem cukrů a kyselinou sialovou <b>gangliosid</b>. Rozklad v lysozomech; defekty = sfingolipidózy.`,
  learn: [
    ["Příběh: elitní jednotka nervových membrán", R`<p>Sfingolipidy jsou „elitní jednotka“ membrán, hlavně v <b>nervovém systému</b>. Základní voják je <b>ceramid</b>; podle toho, co si nasadí na hlavu, je z něj:</p>
${KR.chain([["serin + palmitoyl-CoA", "serinpalmitoyltransferáza (PLP), −CO₂", 0], ["3-ketosfinganin", "redukce NADPH"], ["sfinganin", "+ acyl-CoA (amidová vazba)"], ["dihydroceramid → CERAMID", "+ hlava (Golgi)", 1], ["sfingomyelin · cerebrosid · sulfatid · gangliosid", ""]], "Biosyntéza sfingolipidů (ER → Golgi)")}
<ul><li>ceramid + fosfatidylcholin → <b>sfingomyelin</b> (sfingofosfolipid; izolace myelinu)</li>
<li>ceramid + UDP-glukóza / UDP-galaktóza → <b>cerebrosidy</b>; + sulfát (PAPS) → <b>sulfatidy</b></li>
<li>další cukry + <b>kyselina sialová</b> (CMP-NeuAc) → <b>gangliosidy</b> (GM1, GM2…)</li></ul>`],
    ["Význam a nemoci", R`<p><b>Význam:</b> myelinová pochva; membrány neuronů; rozpoznávání buněk a <b>antigeny krevních skupin</b>; receptory (GM1 váže choleratoxin); signalizace (<b>ceramid</b> spouští apoptózu, sfingosin-1-fosfát).</p>
<p><b>Degradace v lysozomech</b> postupným odštěpováním od konce. Chybí-li enzym, lipid se hromadí = <b>sfingolipidózy</b> (lysozomální střádavé choroby):</p>
<table><tr><th>Nemoc</th><th>Chybějící enzym</th><th>Zvířata</th></tr>
<tr><td>GM1 a GM2 gangliosidóza</td><td>β-galaktosidáza, hexosaminidáza</td><td>kočky, psi, skot</td></tr>
<tr><td>Gaucherova</td><td>glukocerebrosidáza</td><td>(pes)</td></tr>
<tr><td>Niemann-Pickova</td><td>sfingomyelináza</td><td>kočky, psi</td></tr>
<tr><td>Krabbeho</td><td>galaktocerebrosidáza</td><td>west highland a cairn teriéři</td></tr></table>`]
  ],
  quiz: [
    ["Ze kterých látek vzniká sfingosin?", ["serin + palmitoyl-CoA", "glycerol + 2 MK", "cholin + acetyl-CoA", "glycin + sukcinyl-CoA"], "Serinpalmitoyltransferáza, kofaktor PLP."],
    ["Co je společný základ všech sfingolipidů?", ["ceramid", "kyselina fosfatidová", "lanosterol", "diacylglycerol"], "Sfingosin + mastná kyselina amidovou vazbou."],
    ["Gangliosidy obsahují navíc:", ["kyselinu sialovou", "fosfocholin", "sulfát", "inositol"], "Řetízek cukrů s N-acetylneuraminovou kyselinou."],
    ["Kde se sfingolipidy rozkládají?", ["v lysozomech", "v mitochondriích", "v peroxisomech", "v cytosolu"], "Defekty enzymů = lysozomální střádavé choroby."]
  ],
  exam: R`<ol><li><b>Rozdělení:</b> ceramidy; sfingofosfolipidy (sfingomyelin); glykosfingolipidy (cerebrosidy, sulfatidy, globosidy, gangliosidy).</li>
<li><b>Biosyntéza:</b> serin + palmitoyl-CoA → 3-ketosfinganin (PLP, −CO₂) → sfinganin (NADPH) → + acyl-CoA → (dihydro)ceramid; ER. Golgi: + PC → sfingomyelin; + UDP-Glc/Gal → cerebrosidy; + PAPS → sulfatidy; + cukry, CMP-NeuAc → gangliosidy.</li>
<li><b>Význam:</b> myelin, neurony, antigeny, receptory, signalizace (ceramid – apoptóza).</li>
<li><b>Degradace:</b> lysozomy; sfingolipidózy (GM1/GM2, Gaucher, Niemann-Pick, Krabbe).</li></ol>`,
  cards: [
    ["Ceramid a jeho deriváty", R`Ceramid + fosfocholin = sfingomyelin; + cukr = cerebrosid; + sulfát = sulfatid; + oligosacharid se sialovou kys. = gangliosid.`, 0],
    ["Sfingolipidózy", R`Lysozomální defekty: GM1/GM2 gangliosidóza, Gaucher (glukocerebrosidáza), Niemann-Pick (sfingomyelináza), Krabbe (teriéři).`, 1]
  ]
});

BQ(1, {
  n: 25, kind: "Lipidy", t: "Komplexní lipidy, fosfatidylinositol, PIP kaskáda",
  task: "Komplexní lipidy (rozdělení, význam). Fosfatidylinositol (vznik, význam). PIP kaskáda.",
  idea: R`Komplexní lipidy mají kromě MK a alkoholu ještě fosfát, cukr nebo dusíkatou látku. <b>PIP₂</b> v membráně je zásoba druhých poslů: <b>fosfolipáza C</b> ho po signálu (Gq) rozštěpí na <b>IP₃</b> (uvolní Ca²⁺ z ER) a <b>DAG</b> (aktivuje proteinkinázu C).`,
  learn: [
    ["Komplexní lipidy a fosfatidylinositol", R`<p><b>Komplexní lipidy</b> = MK + alkohol + další složka:</p>
<ul><li><b>fosfolipidy:</b> glycerofosfolipidy (otázka 23) a sfingofosfolipidy (sfingomyelin)</li>
<li><b>glykolipidy:</b> ceramid + cukr (cerebrosidy, sulfatidy, gangliosidy)</li></ul>
<p>Význam: membrány, myelin, surfaktant, lipoproteiny, rozpoznávání buněk, signalizace.</p>
<p><b>Fosfatidylinositol (PI):</b> glycerol + 2 MK (na C2 často <b>arachidonová</b>) + fosfát + myo-inositol. Vzniká v ER: <b>CDP-diacylglycerol + inositol → PI + CMP</b>. Kinázy ho fosforylují na PI-4-P a <b>PI-4,5-bisfosfát (PIP₂)</b>.</p>
<p>Význam PI: zdroj druhých poslů; <b>GPI kotva</b> (tak drží v membráně např. alkalická fosfatáza); zdroj arachidonové kyseliny.</p>`],
    ["Příběh: PIP₂ se obětuje", R`<p>PIP₂ je hrdina, který čeká v membráně. Když přijde signál od hormonu, <b>obětuje se</b>: fosfolipáza C ho rozpůlí na dva posly. <b>IP₃</b> odběhne do cytosolu a odemkne ER – vyteče Ca²⁺. <b>DAG</b> zůstane v membráně a zavolá proteinkinázu C.</p>
${KR.chain([["hormon (adrenalin α₁, vazopresin V₁, angiotenzin II, ACh M₁/M₃)", "receptor"], ["Gq protein", "aktivuje"], ["fosfolipáza C", "štěpí PIP₂", 0], ["IP₃ (cytosol) + DAG (membrána)", ""], ["IP₃ → Ca²⁺ z ER · DAG + Ca²⁺ → proteinkináza C", "", 1], ["kontrakce, sekrece, fosforylace bílkovin", ""]], "PIP kaskáda (fosfoinositidová dráha)")}
<p><b>Konec signálu:</b> IP₃ se defosforyluje na inositol (lithium tento krok blokuje), DAG se recykluje zpět na PIP₂ nebo rozštěpí (→ arachidonová kyselina).</p>
<p><b>Druhá větev:</b> inzulin a růstové faktory → <b>PI3-kináza</b> → PIP₂ → <b>PIP₃</b> → proteinkináza B (Akt) → GLUT4 do membrány, syntéza glykogenu, růst a přežití buňky; vypíná fosfatáza PTEN.</p>`]
  ],
  quiz: [
    ["Co vznikne štěpením PIP₂ fosfolipázou C?", ["IP₃ + DAG", "cAMP + PPi", "PIP₃ + ADP", "kyselina arachidonová + lysolecitin"], "Dva druzí poslové."],
    ["Co způsobí IP₃?", ["uvolnění Ca²⁺ z ER", "aktivaci proteinkinázy A", "otevření Na⁺ kanálů", "syntézu cAMP"], "IP₃ receptor na ER je Ca²⁺ kanál."],
    ["Který G-protein aktivuje fosfolipázu C?", ["Gq", "Gs", "Gi", "transducin"], "Gs a Gi řídí adenylátcyklázu."],
    ["Co aktivuje DAG?", ["proteinkinázu C", "proteinkinázu A", "adenylátcyklázu", "fosfodiesterázu"], "Spolu s Ca²⁺ a fosfatidylserinem."],
    ["Které hormony používají PIP kaskádu?", ["adrenalin přes α₁, vazopresin přes V₁, angiotenzin II", "kortizol a aldosteron", "glukagon přes svůj receptor", "tyroxin"], "Steroidy a tyroxin působí na jaderné receptory."]
  ],
  exam: R`<ol><li><b>Komplexní lipidy:</b> fosfolipidy (glycero-, sfingo-), glykolipidy; membrány, myelin, surfaktant, signalizace.</li>
<li><b>PI:</b> glycerol + 2 MK (C2 arachidonová) + fosfát + inositol; ER: CDP-DAG + inositol; → PIP, PIP₂; GPI kotvy.</li>
<li><b>PIP kaskáda:</b> hormon → receptor → Gq → fosfolipáza C → PIP₂ → IP₃ + DAG; IP₃ → Ca²⁺ z ER; DAG + Ca²⁺ → PKC → fosforylace; konec: IP₃ → inositol, DAG recyklace.</li>
<li><b>PI3-K větev:</b> inzulin → PIP₃ → Akt → GLUT4, glykogen.</li></ol>`,
  cards: [
    ["PIP kaskáda", R`Gq → fosfolipáza C → PIP₂ → <b>IP₃</b> (Ca²⁺ z ER) + <b>DAG</b> (proteinkináza C).`, 1],
    ["PI3-kináza", R`Inzulin → PIP₂ → PIP₃ → Akt (PKB) → GLUT4, glykogensyntéza.`, 1]
  ]
});

})();
