/* I. část – obecná biochemie: elektrárna buňky (otázky 13–16). */
(function () {
const R = String.raw;

BQ(1, {
  n: 13, kind: "Energie", t: "Krebsův cyklus a osud redukčních ekvivalentů",
  task: "Krebsův cyklus (cyklus kyseliny citronové) – metabolická dráha. Tvorba redukčních ekvivalentů v cyklu kyseliny citronové a jejich další osud.",
  idea: R`Kolotoč v matrix mitochondrie: <b>oxalacetát</b> (4 C) chytí <b>acetyl</b> (2 C) → citrát (6 C). Za jednu otáčku odejdou 2 CO₂ a vznikne <b>3 NADH + 1 FADH₂ + 1 GTP = 12 ATP</b>. Vodíky odvezou taxíky NADH a FADH₂ do dýchacího řetězce.`,
  learn: [
    ["Příběh: kolotoč v matrix", R`<p>Krebsův cyklus je <b>kolotoč</b> v matrix mitochondrie a je to společná konečná dráha cukrů, tuků i bílkovin – všechny nakonec dodají acetyl-CoA. Kolotočář je <b>oxalacetát</b> (4 C). Chytí pasažéra <b>acetyl</b> (2 C) a vznikne <b>citrát</b> (6 C).</p>
<p>Během jízdy kolotoč <b>odevzdá 2 CO₂</b> (to jsou ty dva uhlíky, co přinesl acetyl – i když ne doslova ty samé atomy), naloží <b>4 taxíky s vodíky</b> (3 NADH a 1 FADH₂) a vyplatí <b>1 GTP</b>. Na konci je z toho zase oxalacetát, který čeká na dalšího pasažéra.</p>
<p>Kolotoč sám kyslík nepotřebuje, ale bez kyslíku se taxíky nemají kde vyložit (dýchací řetězec stojí) a cyklus se zastaví – proto je <b>aerobní</b>. Erytrocyty ho nemají (nemají mitochondrie).</p>`],
    ["Kroky cyklu", R`${KR.cycle([["oxalacetát", "citrátsyntáza", 0], ["citrát", "akonitáza"], ["isocitrát", "isocitrát-DH: NADH, CO₂"], ["2-oxoglutarát", "2-OG-DH: NADH, CO₂"], ["sukcinyl-CoA", "→ GTP"], ["sukcinát", "SDH: FADH₂"], ["fumarát", "fumaráza +H₂O"], ["malát", "malát-DH: NADH"]], "+ acetyl-CoA", "Krebsův cyklus v matrix mitochondrie")}
<ol><li>acetyl-CoA + oxalacetát → <b>citrát</b> (citrátsyntáza; nevratná)</li>
<li>citrát ⇄ isocitrát (akonitáza, přes cis-akonitát)</li>
<li>isocitrát → <b>2-oxoglutarát</b> + CO₂ + NADH (<b>isocitrátdehydrogenáza</b>, hlavní regulační krok)</li>
<li>2-oxoglutarát → <b>sukcinyl-CoA</b> + CO₂ + NADH (2-oxoglutarátdehydrogenázový komplex – stejných 5 kofaktorů jako PDH)</li>
<li>sukcinyl-CoA → sukcinát + <b>GTP</b> (sukcinyl-CoA-syntetáza, substrátová fosforylace)</li>
<li>sukcinát → fumarát + <b>FADH₂</b> (sukcinátdehydrogenáza = komplex II, ve vnitřní membráně)</li>
<li>fumarát + H₂O → malát (fumaráza)</li>
<li>malát → oxalacetát + <b>NADH</b> (malátdehydrogenáza)</li></ol>
<p><b>Bilance na 1 acetyl-CoA:</b> 3 NADH (9 ATP) + 1 FADH₂ (2 ATP) + 1 GTP (1 ATP) = <b>12 ATP</b>, 2 CO₂.</p>`],
    ["Osud redukčních ekvivalentů, regulace, amfibolie", R`<p><b>Kam jdou taxíky:</b> NADH předá elektrony <b>komplexu I</b>, FADH₂ <b>komplexu II</b> → koenzym Q → komplex III → cytochrom c → komplex IV → <b>O₂ → H₂O</b>. Energie pádu elektronů pumpuje H⁺ a <b>ATP-syntáza</b> z jejich návratu vyrábí ATP (otázka 16). Taxíky se vrátí jako NAD⁺ a FAD a mohou jet znovu.</p>
<p><b>Regulace:</b> brzdí <b>ATP, NADH</b>, sukcinyl-CoA a citrát („energie dost“); zrychluje <b>ADP a Ca²⁺</b> (sval pracuje).</p>
<p><b>Amfibolická dráha</b> = katabolická i anabolická. Z cyklu se odebírá stavební materiál:</p>
<ul><li>oxalacetát → glukoneogeneze, aspartát</li><li>2-oxoglutarát → glutamát</li><li>sukcinyl-CoA → <b>hem</b></li><li>citrát → do cytosolu na syntézu mastných kyselin</li></ul>
<p>Co se odebere, doplní <b>anaplerotické reakce</b> (pyruvátkarboxyláza: pyruvát → oxalacetát; propionát → sukcinyl-CoA; transaminace).</p>
<p><b>Pozor:</b> <b>fluoroacetát</b> (jed na hlodavce) se změní na fluorocitrát a zablokuje akonitázu.</p>`]
  ],
  quiz: [
    ["Kolik ATP dá jedna otáčka Krebsova cyklu (klasicky)?", ["12", "38", "6", "24"], "3 NADH × 3 + 1 FADH₂ × 2 + 1 GTP = 12."],
    ["Který enzym je hlavní regulační bod Krebsova cyklu?", ["isocitrátdehydrogenáza", "fumaráza", "akonitáza", "malátdehydrogenáza"], "Brzdí ho ATP a NADH, aktivuje ADP a Ca²⁺."],
    ["Kde vzniká FADH₂ v Krebsově cyklu?", ["sukcinát → fumarát", "malát → oxalacetát", "isocitrát → 2-oxoglutarát", "citrát → isocitrát"], "Sukcinátdehydrogenáza je zároveň komplex II dýchacího řetězce."],
    ["Co blokuje fluoroacetát?", ["akonitázu (přes fluorocitrát)", "citrátsyntázu", "ATP-syntázu", "sukcinátdehydrogenázu"], "Fluorocitrát akonitázu zablokuje, citrát se hromadí."],
    ["Který meziprodukt cyklu slouží k syntéze hemu?", ["sukcinyl-CoA", "citrát", "fumarát", "malát"], "Sukcinyl-CoA + glycin → δ-aminolevulová kyselina."],
    ["Proč je Krebsův cyklus aerobní, i když kyslík přímo nepoužívá?", ["potřebuje NAD⁺ a FAD obnovené dýchacím řetězcem", "kyslík je substrátem citrátsyntázy", "běží jen v cytosolu", "kyslík aktivuje akonitázu"], "Bez O₂ stojí dýchací řetězec a NAD⁺ dojde."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> matrix mitochondrie (SDH ve vnitřní membráně); aerobní; společná konečná dráha živin.</li>
<li><b>Kroky:</b> acetyl-CoA + OAA → citrát (citrátsyntáza) → isocitrát (akonitáza) → 2-oxoglutarát + CO₂ + NADH (isocitrát-DH) → sukcinyl-CoA + CO₂ + NADH (2-OG-DH komplex) → sukcinát + GTP → fumarát + FADH₂ (SDH) → malát (fumaráza) → OAA + NADH (malát-DH).</li>
<li><b>Bilance:</b> 3 NADH + FADH₂ + GTP = 12 ATP, 2 CO₂.</li>
<li><b>Osud redukčních ekvivalentů:</b> NADH → komplex I, FADH₂ → komplex II → Q → III → cyt c → IV → O₂ → H₂O; gradient H⁺ → ATP-syntáza (oxidační fosforylace).</li>
<li><b>Regulace:</b> ATP, NADH, sukcinyl-CoA, citrát −; ADP, Ca²⁺ +.</li>
<li><b>Amfibolie, anaplerózy:</b> OAA → glukóza, Asp; 2-OG → Glu; sukcinyl-CoA → hem; citrát → MK. Doplnění pyruvátkarboxylázou, z propionátu.</li></ol>`,
  cards: [
    ["Bilance Krebsova cyklu", R`3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂ = <b>12 ATP</b> na acetyl-CoA.`, 1],
    ["Amfibolická povaha Krebsova cyklu", R`OAA → glukoneogeneze, Asp; 2-OG → Glu; sukcinyl-CoA → hem; citrát → syntéza MK. Anaplerózy: pyruvátkarboxyláza, propionát.`, 2],
    ["Kde vznikají NADH v Krebsově cyklu?", R`Isocitrát-DH, 2-oxoglutarát-DH, malát-DH (3×); FADH₂ u sukcinát-DH; GTP u sukcinyl-CoA-syntetázy.`, 1]
  ]
});

BQ(1, {
  n: 14, kind: "Energie", t: "Člunky a jejich úloha v intermediárním metabolismu",
  task: "Člunky a jejich úloha v intermediárním metabolismu (2 člunky – popis, funkce, význam).",
  idea: R`Vnitřní membrána mitochondrie nepustí NADH z cytosolu. Člunky převezou jen jeho vodíky: <b>malát-aspartátový</b> poctivě (NADH → NADH = 3 ATP), <b>glycerolfosfátový</b> rychle, ale s poplatkem (NADH → FADH₂ = 2 ATP).`,
  learn: [
    ["Příběh: převozníci přes hranici", R`<p>NADH z glykolýzy vzniká v cytosolu, ale dýchací řetězec je za <b>vnitřní membránou mitochondrie</b>. Ta je přísně hlídaná hranice a NADH nemá pas. Přes hranici se tedy pošlou jen jeho <b>vodíky</b> (elektrony), a to přes převozníka – <b>člunek</b>.</p>
<div class="cards">
<div class="card"><h4>Malát-aspartátový člunek – poctivý převozník</h4><p>Srdce, játra, ledviny. Vodíky naloží na <b>malát</b>, na druhé straně je vrátí zase jako <b>NADH</b> → nic se neztratí: <b>3 ATP</b>. Je vratný a pomalejší.</p></div>
<div class="card"><h4>Glycerolfosfátový člunek – rychlý taxík s poplatkem</h4><p>Kosterní sval, mozek. Vodíky skončí na <b>FAD</b> → FADH₂ vstoupí až za komplexem I: jen <b>2 ATP</b>. Je nevratný a rychlý.</p></div></div>
<p>Díky člunkům se využije NADH z glykolýzy – proto glukóza dá 38 ATP (malát-aspartátový) nebo 36 ATP (glycerolfosfátový).</p>`],
    ["Jak člunky fungují", R`<h3>Malát-aspartátový člunek</h3>
<ol><li>Cytosol: oxalacetát + NADH → <b>malát</b> + NAD⁺ (cytosolová malátdehydrogenáza)</li>
<li>Malát projde vnitřní membránou (výměnou za 2-oxoglutarát)</li>
<li>Matrix: malát → oxalacetát + <b>NADH</b> (mitochondriální malátdehydrogenáza) → komplex I</li>
<li>Oxalacetát membránou neprojde → <b>AST</b> (aspartátaminotransferáza) ho s glutamátem změní na <b>aspartát</b>, ten vyjde ven (výměnou za glutamát) a v cytosolu ho AST vrátí na oxalacetát.</li></ol>
${KR.cycle([["oxalacetát (cytosol)", "+NADH, MDH"], ["malát (cytosol)", "přes membránu"], ["malát (matrix)", "MDH → NADH"], ["oxalacetát (matrix)", "AST + Glu"], ["aspartát (matrix)", "přes membránu"], ["aspartát (cytosol)", "AST"]], "", "Malát-aspartátový člunek")}
<h3>Glycerolfosfátový člunek</h3>
<ol><li>Cytosol: dihydroxyacetonfosfát + NADH → <b>glycerol-3-P</b> (cytosolová glycerol-3-P-dehydrogenáza, NAD⁺)</li>
<li>Na vnější straně vnitřní membrány ho mitochondriální glycerol-3-P-dehydrogenáza (s <b>FAD</b>) oxiduje zpět na DHAP</li>
<li>Vznikne <b>FADH₂</b> → elektrony rovnou na koenzym Q</li></ol>`],
    ["Další člunky a význam", R`<table><tr><th>Člunek</th><th>Co převáží</th><th>Proč</th></tr>
<tr><td><b>citrátový</b></td><td>acetyl-CoA z matrix do cytosolu (jako citrát, ATP-citrátlyáza)</td><td>syntéza mastných kyselin a cholesterolu</td></tr>
<tr><td><b>karnitinový</b></td><td>mastné kyseliny do matrix (acylkarnitin)</td><td>β-oxidace</td></tr>
<tr><td><b>kreatinfosfátový</b></td><td>energie z mitochondrie k myofibrilám</td><td>sval, mozek (otázka 42)</td></tr>
<tr><td>malát (pro glukoneogenezi)</td><td>oxalacetát z mitochondrie do cytosolu</td><td>glukoneogeneze (otázka 3)</td></tr></table>`]
  ],
  quiz: [
    ["Proč jsou člunky potřeba?", ["NADH neprojde vnitřní membránou mitochondrie", "NADH je toxický v cytosolu", "dýchací řetězec je v cytosolu", "NADH se v mitochondrii nevyužije"], "Převáží se jen redukční ekvivalenty."],
    ["Kolik ATP dá cytosolové NADH přes glycerolfosfátový člunek?", ["2", "3", "1", "0"], "Vodíky skončí na FADH₂, který vstupuje až na koenzym Q."],
    ["Který enzym převádí oxalacetát na aspartát v malát-aspartátovém člunku?", ["AST", "ALT", "malátdehydrogenáza", "pyruvátkarboxyláza"], "Aspartátaminotransferáza s glutamátem."],
    ["Kde převažuje glycerolfosfátový člunek?", ["kosterní sval a mozek", "játra a srdce", "ledviny", "erytrocyty"], "Rychlý, i za cenu menšího zisku."],
    ["Který člunek vynáší acetyl-CoA do cytosolu?", ["citrátový", "karnitinový", "glycerolfosfátový", "kreatinfosfátový"], "Citrát se v cytosolu rozštěpí ATP-citrátlyázou."]
  ],
  exam: R`<ol><li><b>Proč:</b> NADH z glykolýzy (cytosol) neprojde vnitřní membránou; přenáší se jen redukční ekvivalenty.</li>
<li><b>Malát-aspartátový</b> (srdce, játra, ledviny): OAA + NADH → malát (MDH) → matrix → OAA + NADH → komplex I; OAA → Asp (AST) → ven → OAA. NADH → NADH = 3 ATP, vratný.</li>
<li><b>Glycerolfosfátový</b> (sval, mozek): DHAP + NADH → glycerol-3-P → mitochondriální G3P-DH (FAD) → FADH₂ → Q. 2 ATP, nevratný, rychlý.</li>
<li><b>Význam:</b> využití NADH z glykolýzy (38 vs. 36 ATP); malát vynáší OAA pro glukoneogenezi; další člunky: citrátový (acetyl-CoA → syntéza MK), karnitinový (MK → β-oxidace), kreatinfosfátový.</li></ol>`,
  cards: [
    ["Malát-aspartátový člunek", R`Srdce, játra, ledviny; malát nese vodíky, aspartát vrací OAA (AST); NADH → NADH = 3 ATP.`, 1],
    ["Glycerolfosfátový člunek", R`Sval, mozek; DHAP ⇄ glycerol-3-P; vodíky skončí na FADH₂ = 2 ATP.`, 1],
    ["Citrátový a karnitinový člunek", R`Citrát: acetyl-CoA ven na syntézu MK. Karnitin: MK dovnitř na β-oxidaci.`, 2]
  ]
});

BQ(1, {
  n: 15, kind: "Energie", t: "Acetyl-CoA: vznik a využití",
  task: "Acetyl-CoA (možnosti jeho vzniku a jeho další využití – rozeberte nejméně 2 metabolické dráhy).",
  idea: R`<b>Acetyl-CoA</b> je hlavní nádraží metabolismu: přijíždí z cukrů (PDH), tuků (β-oxidace) a aminokyselin, odjíždí do <b>Krebsova cyklu</b>, na <b>mastné kyseliny</b>, <b>cholesterol</b> a <b>ketolátky</b>. Glukóza z něj nikdy nevznikne.`,
  learn: [
    ["Příběh: hlavní nádraží", R`<p>Acetyl (2 uhlíky) visí na <b>koenzymu A</b> thioesterovou vazbou. Ta je jako <b>natažená pružina</b> – makroergní vazba, díky které acetyl ochotně reaguje. CoA obsahuje kyselinu <b>pantothenovou</b> (vitamín B5), cysteamin a ADP.</p>
<p>Na nádraží přijíždějí vlaky ze tří směrů a odjíždějí do čtyř:</p>
${KR.chain([["pyruvát (PDH) · mastné kyseliny (β-oxidace) · ketogenní AK · ketolátky", "", 2], ["ACETYL-CoA", "", 0], ["Krebsův cyklus · mastné kyseliny · cholesterol · ketolátky · acetylace", "", 1]], "Acetyl-CoA jako křižovatka")}`],
    ["Odkud se bere", R`<ul><li><b>Oxidační dekarboxylace pyruvátu</b> (PDH, mitochondrie) – z cukrů a glukogenních AK.</li>
<li><b>β-oxidace mastných kyselin</b> (mitochondrie).</li>
<li><b>Ketogenní aminokyseliny</b>: leucin, lysin (čistě ketogenní); částečně Ile, Phe, Tyr, Trp, Thr.</li>
<li><b>Ketolýza</b> v mimojaterních tkáních: acetacetyl-CoA → 2 acetyl-CoA.</li>
<li>V cytosolu: z <b>citrátu</b> (ATP-citrátlyáza) a z <b>acetátu</b> (acetyl-CoA-syntetáza). U <b>přežvýkavců</b> je acetát z bachoru hlavní zdroj acetyl-CoA pro syntézu tuku (mléčný tuk, otázka 119).</li></ul>`],
    ["Kam jede (rozepiš aspoň dvě)", R`<div class="cards">
<div class="card"><h4>Krebsův cyklus (mitochondrie)</h4><p>Acetyl-CoA + oxalacetát → citrát → … → 2 CO₂ + 3 NADH + FADH₂ + GTP = 12 ATP (otázka 13).</p></div>
<div class="card"><h4>Syntéza mastných kyselin (cytosol)</h4><p>Ven z mitochondrie jako <b>citrát</b> → ATP-citrátlyáza → acetyl-CoA → <b>acetyl-CoA-karboxyláza</b> (biotin) → malonyl-CoA → syntáza MK (NADPH) → palmitát (otázka 20).</p></div>
<div class="card"><h4>Syntéza cholesterolu (cytosol, ER)</h4><p>3 acetyl-CoA → HMG-CoA → <b>HMG-CoA-reduktáza</b> → mevalonát → … → cholesterol (otázka 21).</p></div>
<div class="card"><h4>Ketogeneze (mitochondrie jater)</h4><p>Při hladu: 2 acetyl-CoA → acetoacetyl-CoA → HMG-CoA → acetacetát → β-hydroxybutyrát, aceton (otázka 31).</p></div>
<div class="card"><h4>Acetylace</h4><p>Acetylcholin, N-acetylované aminocukry, konjugace xenobiotik (N-acetylace), acetylace histonů.</p></div></div>
<p><b>Regulační role:</b> acetyl-CoA <b>aktivuje pyruvátkarboxylázu</b> (glukoneogeneze) a <b>brzdí PDH</b>.</p>
<p><b>Pozor:</b> acetyl-CoA neprojde mitochondriální membránou (ven ho nese citrát), a <b>nikdy z něj nevznikne glukóza</b> (PDH je nevratná).</p>`]
  ],
  quiz: [
    ["Který vitamín je součástí koenzymu A?", ["kyselina pantothenová (B5)", "riboflavin (B2)", "niacin (B3)", "biotin"], "CoA = pantothenová kyselina + cysteamin + ADP."],
    ["Jak se acetyl-CoA dostane z mitochondrie do cytosolu?", ["jako citrát", "jako acetylkarnitin přímo", "volně difunduje", "jako malonyl-CoA"], "Citrátový člunek, v cytosolu ATP-citrátlyáza."],
    ["Které aminokyseliny jsou čistě ketogenní?", ["leucin a lysin", "alanin a glycin", "glutamát a aspartát", "serin a cystein"], "Dávají jen acetyl-CoA/acetoacetát."],
    ["Co aktivuje acetyl-CoA?", ["pyruvátkarboxylázu", "pyruvátdehydrogenázu", "fosfofruktokinázu", "HMG-CoA-reduktázu"], "Signál „acetyl-CoA je dost, vyrob oxalacetát/glukózu“."],
    ["Hlavní zdroj acetyl-CoA pro syntézu tuku u přežvýkavců je:", ["acetát z bachoru", "glukóza", "propionát", "laktát"], "Přežvýkavci mají málo ATP-citrátlyázy, staví tuk z acetátu."]
  ],
  exam: R`<ol><li><b>Struktura:</b> acetyl + CoA (B5, cysteamin, ADP), makroergní thioesterová vazba.</li>
<li><b>Vznik:</b> PDH z pyruvátu; β-oxidace MK; ketogenní AK (Leu, Lys…); ketolýza; cytosol: citrát (ATP-citrátlyáza), acetát (acetyl-CoA-syntetáza; přežvýkavci).</li>
<li><b>Využití (rozepsat 2):</b> Krebsův cyklus (12 ATP); syntéza MK (citrátový člunek, ACC → malonyl-CoA, NADPH); syntéza cholesterolu (HMG-CoA-reduktáza); ketogeneze (játra, hlad); acetylace.</li>
<li><b>Regulace:</b> + pyruvátkarboxyláza, − PDH. Nevznikne z něj glukóza; neprojde membránou.</li></ol>`,
  cards: [
    ["Zdroje acetyl-CoA", R`PDH (pyruvát), β-oxidace, ketogenní AK, ketolýza; v cytosolu citrát a acetát.`, 1],
    ["Využití acetyl-CoA", R`Krebsův cyklus, syntéza MK, cholesterolu, ketolátek; acetylace (acetylcholin, aminocukry).`, 2]
  ]
});

BQ(1, {
  n: 16, kind: "Energie", t: "Dýchací řetězec a aerobní fosforylace",
  task: "Dýchací řetězec a aerobní fosforylace (princip, komplexy, ATP-syntáza, energetický zisk).",
  idea: R`Vodní elektrárna na vnitřní membráně mitochondrie: elektrony z NADH a FADH₂ padají přes komplexy I–IV ke <b>kyslíku</b> (vznikne voda), energie pumpuje H⁺ ven a <b>ATP-syntáza</b> z jejich návratu točí ATP. NADH = 3 ATP, FADH₂ = 2 ATP.`,
  learn: [
    ["Příběh: přehrada a turbína", R`<p>NADH a FADH₂ přivezou elektrony. Elektrony „padají z kopce“ přes řadu přenašečů až ke <b>kyslíku</b>. Energie pádu pohání <b>pumpy</b> (komplexy I, III a IV), které čerpají <b>H⁺</b> z matrix do mezimembránového prostoru – napouští se přehrada.</p>
<p>Zpátky se H⁺ dostanou jen přes turbínu – <b>ATP-syntázu</b>. Ta se při průchodu protonů doslova <b>otáčí</b> a z ADP + Pi skládá ATP. Kyslík stojí na konci řetězce jako koš na elektrony: bez něj se všechno ucpe.</p>
<p>Princip se jmenuje <b>chemiosmotická teorie</b> (Mitchell): přenos elektronů → gradient H⁺ → syntéza ATP.</p>`],
    ["Komplexy", R`${KR.chain([["NADH → komplex I (NADH-DH; FMN, Fe-S)", "pumpuje 4 H⁺", 0], ["koenzym Q (ubichinon)", "← sem vstupuje i komplex II (FADH₂, nepumpuje)"], ["komplex III (cyt b, c₁)", "pumpuje 4 H⁺", 0], ["cytochrom c", ""], ["komplex IV (cyt a, a₃, Cu)", "pumpuje 2 H⁺; ½ O₂ + 2 H⁺ → H₂O", 0], ["H⁺ zpět přes ATP-syntázu (F₀ rotor, F₁ hlavička)", "ADP + Pi → ATP", 1]], "Dýchací řetězec ve vnitřní membráně mitochondrie")}
<p><b>Zisk:</b> NADH → 10 H⁺ → <b>3 ATP</b> (nově 2,5); FADH₂ → 6 H⁺ → <b>2 ATP</b> (1,5). FADH₂ dá méně, protože vstupuje až za komplexem I.</p>`],
    ["Regulace, jedy a odpřahovače", R`<p><b>Respirační kontrola:</b> řetězec běží jen tehdy, když je k dispozici <b>ADP</b>. Když buňka ATP nespotřebovává, přehrada je plná a pumpy stojí.</p>
<table><tr><th>Inhibitor</th><th>Kde</th></tr>
<tr><td>rotenon (jed na ryby)</td><td>komplex I</td></tr><tr><td>antimycin A</td><td>komplex III</td></tr>
<tr><td><b>kyanid, CO, H₂S</b>, azid</td><td>komplex IV</td></tr><tr><td>oligomycin</td><td>ATP-syntáza</td></tr></table>
<p><b>Odpřahovače</b> pustí H⁺ zpátky mimo turbínu → místo ATP vzniká <b>teplo</b>. Uměle 2,4-dinitrofenol; přirozeně <b>termogenin (UCP1) v hnědém tuku</b> – novorozená mláďata, hibernující zvířata (otázka 97).</p>`]
  ],
  quiz: [
    ["Kde je dýchací řetězec?", ["ve vnitřní membráně mitochondrie", "v matrix", "na vnější membráně mitochondrie", "v cytosolu"], "Kristy vnitřní membrány; ATP-syntáza hlavičkou do matrix."],
    ["Který komplex nepumpuje protony?", ["komplex II", "komplex I", "komplex III", "komplex IV"], "Sukcinátdehydrogenáza jen předá elektrony na Q."],
    ["Co blokuje kyanid?", ["cytochrom-c-oxidázu (komplex IV)", "ATP-syntázu", "komplex I", "koenzym Q"], "Stejně CO a H₂S – buňka se dusí i při dostatku O₂."],
    ["Proč FADH₂ dává méně ATP než NADH?", ["vstupuje až za komplexem I", "má méně elektronů", "nepředává elektrony kyslíku", "vzniká v cytosolu"], "Méně pumpovaných H⁺ (6 vs. 10)."],
    ["Co dělá termogenin (UCP1)?", ["vrací H⁺ do matrix mimo ATP-syntázu → teplo", "inhibuje komplex IV", "zvyšuje tvorbu ATP", "přenáší elektrony na kyslík"], "Přirozený odpřahovač hnědého tuku."]
  ],
  exam: R`<ol><li><b>Lokalizace a princip:</b> vnitřní membrána mitochondrie; chemiosmotická teorie – přenos e⁻ → gradient H⁺ → ATP.</li>
<li><b>Komplexy:</b> I NADH-DH (FMN, Fe-S, 4 H⁺); II SDH (FAD, nepumpuje); koenzym Q; III cyt b, c₁ (4 H⁺); cyt c; IV cyt a, a₃, Cu (½ O₂ → H₂O, 2 H⁺).</li>
<li><b>ATP-syntáza:</b> F₀ protonový kanál/rotor, F₁ katalytická hlavička; ADP + Pi → ATP.</li>
<li><b>Zisk:</b> NADH 3 ATP (2,5), FADH₂ 2 ATP (1,5).</li>
<li><b>Regulace:</b> respirační kontrola (ADP).</li>
<li><b>Inhibitory:</b> rotenon (I), antimycin A (III), CN⁻, CO, H₂S (IV), oligomycin (V). <b>Odpřahovače:</b> DNP, UCP1 v hnědém tuku → teplo.</li></ol>`,
  cards: [
    ["Komplexy dýchacího řetězce", R`I NADH-DH, II SDH, Q, III cyt bc₁, cyt c, IV cyt-c-oxidáza, V ATP-syntáza. Pumpují I, III, IV.`, 1],
    ["Inhibitory dýchacího řetězce", R`Rotenon (I), antimycin A (III), kyanid, CO, H₂S (IV), oligomycin (ATP-syntáza).`, 2],
    ["Chemiosmotická teorie", R`Přenos elektronů pumpuje H⁺ do mezimembránového prostoru; návrat H⁺ přes ATP-syntázu pohání syntézu ATP.`, 0]
  ]
});

})();
