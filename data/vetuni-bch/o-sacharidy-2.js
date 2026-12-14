/* I. část – obecná biochemie: sacharidy (otázky 4–12). */
(function () {
const R = String.raw;

BQ(1, {
  n: 4, kind: "Sacharidy", t: "Pentózový cyklus",
  task: "Pentózový cyklus (podrobně popište, vysvětlete význam produktů a jejich další využití v metabolismu).",
  idea: R`Odbočka z glukóza-6-P, kde nejde o ATP: vyrábí <b>NADPH</b> (nářadí pro syntézy a ochranu před kyslíkovými radikály) a <b>ribóza-5-P</b> (cukr pro DNA a RNA). Oxidační fáze je nevratná továrna na NADPH, neoxidační fáze přestavuje cukry a zbytek vrací do glykolýzy.`,
  learn: [
    ["Příběh: železářství a cukrárna v jednom", R`<p>Glykolýza je elektrárna, pentózový cyklus je <b>železářství</b>. Nevydělává peníze (ATP), ale prodává nářadí: <b>NADPH+H⁺</b>. To je „stavbyvedoucí s nářadím“ – nosí vodíky tam, kde se staví (mastné kyseliny, cholesterol, steroidy) a kde se opravuje (obnova glutathionu proti oxidačnímu stresu).</p>
<p>Druhý produkt je <b>ribóza-5-fosfát</b> – pětiuhlíkatý cukr, ze kterého se dělají nukleotidy (DNA, RNA, ATP, NAD, FAD, CoA).</p>
<p>Běží v <b>cytosolu</b>, a hlavně tam, kde se hodně staví nebo chrání: <b>játra, tuková tkáň, kůra nadledvin, gonády, laktující mléčná žláza, erytrocyty</b>.</p>`],
    ["Dvě fáze", R`<div class="cards">
<div class="card"><h4>1. Oxidační fáze (nevratná) – továrna na NADPH</h4><ol>
<li>glukóza-6-P → 6-fosfoglukonolakton: <b>glukóza-6-P-dehydrogenáza</b> (G6PD), vzniká <b>NADPH</b>. Je to <b>regulační enzym</b>.</li>
<li>lakton → 6-fosfoglukonát (laktonáza, +H₂O)</li>
<li>6-fosfoglukonát → <b>ribulóza-5-P</b> + CO₂: 6-fosfoglukonátdehydrogenáza, druhé <b>NADPH</b></li></ol>
<p>Z 1 glukóza-6-P = <b>2 NADPH</b> + 1 CO₂.</p></div>
<div class="card"><h4>2. Neoxidační fáze (vratná) – přestavbová dílna</h4>
<p>ribulóza-5-P → <b>ribóza-5-P</b> (izomeráza) nebo xylulóza-5-P (epimeráza).</p>
<p><b>Transketoláza</b> (přenáší 2 C, kofaktor <b>thiamindifosfát</b>) a <b>transaldoláza</b> (přenáší 3 C) přeskládají cukry na fruktóza-6-P a glyceraldehyd-3-P → zpět do glykolýzy.</p>
<p>Když buňka potřebuje víc ribózy než NADPH, jde to i obráceně: z fruktóza-6-P a GAP se poskládá ribóza-5-P bez oxidační fáze.</p></div></div>
${KR.chain([["glukóza-6-P", "G6P-dehydrogenáza → NADPH", 0], ["6-fosfoglukonolakton", "laktonáza"], ["6-fosfoglukonát", "6-PG-dehydrogenáza → NADPH, CO₂", 0], ["ribulóza-5-P", "izomeráza / epimeráza"], ["ribóza-5-P → nukleotidy", "transketoláza, transaldoláza", 1], ["fruktóza-6-P + GAP → glykolýza", ""]], "Pentózový cyklus; modře kroky, které dávají NADPH")}`],
    ["K čemu jsou produkty (a co se stane bez nich)", R`<table><tr><th>NADPH+H⁺</th><th>Ribóza-5-P</th></tr>
<tr><td>syntéza mastných kyselin, cholesterolu, steroidních hormonů; obnova redukovaného <b>glutathionu</b> (glutathionreduktáza); cytochrom P450 (detoxikace); <b>NADPH-oxidáza</b> fagocytů (respirační vzplanutí)</td><td>→ PRPP → purinové a pyrimidinové nukleotidy → DNA, RNA; koenzymy NAD, FAD, CoA</td></tr></table>
<p><b>Regulace:</b> G6PD řídí poměr NADP⁺/NADPH (když se NADPH spotřebovává, cyklus jede); inzulin enzym indukuje (po jídle se staví tuky).</p>
<p><b>Praxe:</b> erytrocyt má pentózový cyklus jako jediný zdroj NADPH. Bez něj neobnoví glutathion a oxidanty mu poškodí hemoglobin → <b>Heinzova tělíska, hemolýza</b>. Typicky <b>cibule a česnek u psů a koček</b>, paracetamol u koček, deficit G6PD u lidí.</p>`]
  ],
  quiz: [
    ["Co jsou dva hlavní produkty pentózového cyklu?", ["NADPH a ribóza-5-P", "ATP a NADH", "laktát a CO₂", "acetyl-CoA a FADH₂"], "Pentózový cyklus nevyrábí ATP, ale nářadí pro syntézy (NADPH) a cukr pro nukleotidy."],
    ["Který enzym je regulační v pentózovém cyklu?", ["glukóza-6-P-dehydrogenáza", "transketoláza", "transaldoláza", "hexokináza"], "První krok oxidační fáze; řídí ho poměr NADP⁺/NADPH."],
    ["Kofaktorem transketolázy je:", ["thiamindifosfát", "biotin", "pyridoxalfosfát", "NADPH"], "Stejný kofaktor jako u PDH; měření aktivity transketolázy v erytrocytech je test na deficit B1."],
    ["Proč cibule škodí erytrocytům psů?", ["oxidační stres převýší kapacitu NADPH a glutathionu", "blokuje glykolýzu", "inhibuje syntézu hemu", "způsobuje deficit B12"], "Oxidanty z cibule poškodí Hb (Heinzova tělíska); erytrocyt nestíhá obnovovat glutathion pomocí NADPH."],
    ["Kde je pentózový cyklus zvlášť aktivní?", ["v játrech, tukové tkáni, nadledvinách a mléčné žláze", "v kosterním svalu", "v neuronech", "v enterocytech"], "Všude tam, kde se syntetizují tuky a steroidy (potřeba NADPH)."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> cytosol; játra, tuková tkáň, nadledviny, gonády, mléčná žláza, erytrocyty.</li>
<li><b>Oxidační fáze (nevratná):</b> glukóza-6-P → 6-fosfoglukonolakton (G6PD, NADPH, regulační) → 6-fosfoglukonát → ribulóza-5-P + CO₂ (NADPH). 2 NADPH na G6P.</li>
<li><b>Neoxidační fáze (vratná):</b> ribulóza-5-P → ribóza-5-P / xylulóza-5-P; transketoláza (TDP, 2 C), transaldoláza (3 C) → fruktóza-6-P + GAP → glykolýza.</li>
<li><b>NADPH:</b> syntéza MK, cholesterolu, steroidů; obnova glutathionu; P450; NADPH-oxidáza.</li>
<li><b>Ribóza-5-P:</b> PRPP → nukleotidy, nukleové kyseliny, koenzymy.</li>
<li><b>Praxe:</b> erytrocyty – oxidační hemolýza (cibule, Heinzova tělíska).</li></ol>`,
  cards: [
    ["Produkty pentózového cyklu a jejich využití", R`<b>NADPH</b> (syntéza MK, cholesterolu, steroidů, obnova glutathionu, P450) a <b>ribóza-5-P</b> (nukleotidy, DNA, RNA).`, 2],
    ["Oxidační fáze pentózového cyklu", R`G6P → (G6PD, NADPH) 6-fosfoglukonolakton → 6-fosfoglukonát → (NADPH, CO₂) ribulóza-5-P. Nevratná.`, 1],
    ["Transketoláza vs. transaldoláza", R`Transketoláza přenáší 2 C (thiamindifosfát), transaldoláza 3 C. Neoxidační, vratná fáze.`, 1]
  ]
});

BQ(1, {
  n: 5, kind: "Sacharidy", t: "Glukóza-6-P jako křižovatka metabolických drah",
  task: "Glukóza-6-P jako klíčová vstupní látka metabolických drah (uveďte alespoň 3 metabolické dráhy, 1 zakreslete).",
  idea: R`Glukóza-6-P je glukóza s „náramkem“: z buňky neodejde a stojí na kruhovém objezdu. Odbočit může do <b>glykolýzy</b>, <b>pentózového cyklu</b>, <b>glykogeneze</b>, k <b>volné glukóze</b> (játra) nebo přes UDP-glukózu ke kyselině glukuronové.`,
  learn: [
    ["Příběh: kruhový objezd", R`<p>Glukóza vjede do buňky a hexokináza jí nasadí fosfát. Tím se z ní stane <b>glukóza-6-fosfát</b> – záporně nabitá, přenašeče GLUT ji už nepustí ven. Stojí na kruhovém objezdu a výjezd vybírá podle toho, co buňka zrovna potřebuje:</p>
<ul><li>potřebuje <b>energii</b> → glykolýza</li><li>potřebuje <b>NADPH nebo ribózu</b> → pentózový cyklus</li><li>má <b>přebytek</b> → glykogen</li><li>tělo má <b>hlad</b> a jsme v játrech → glukóza-6-fosfatáza → volná glukóza do krve</li></ul>
<p><b>Odkud se na objezd přijíždí:</b> z glukózy (hexokináza, v játrech a β-buňkách <b>glukokináza</b>), z glykogenu (glukóza-1-P → glukóza-6-P, fosfoglukomutáza), z glukoneogeneze (fruktóza-6-P).</p>`],
    ["Výjezdy z objezdu", R`<table><tr><th>Dráha</th><th>První krok z glukóza-6-P</th><th>Výsledek</th></tr>
<tr><td><b>glykolýza</b></td><td>fosfoglukoizomeráza → fruktóza-6-P</td><td>pyruvát, ATP</td></tr>
<tr><td><b>pentózový cyklus</b></td><td>glukóza-6-P-dehydrogenáza</td><td>NADPH, ribóza-5-P</td></tr>
<tr><td><b>glykogeneze</b></td><td>fosfoglukomutáza → glukóza-1-P</td><td>glykogen (zásoba)</td></tr>
<tr><td><b>uvolnění glukózy</b></td><td>glukóza-6-fosfatáza (ER, jen játra a ledviny)</td><td>glukóza do krve</td></tr>
<tr><td><b>uronová dráha</b></td><td>→ glukóza-1-P → UDP-glukóza → UDP-glukuronát</td><td>konjugace, GAG, (vitamín C)</td></tr>
<tr><td><b>aminocukry</b></td><td>přes fruktóza-6-P + glutamin</td><td>glukosamin → GAG, glykoproteiny</td></tr></table>`],
    ["Jednu zakresli: glykogeneze", R`<p>U zkoušky stačí nakreslit jednu dráhu. Nejjednodušší je glykogeneze:</p>
${KR.chain([["glukóza", "hexokináza / glukokináza, ATP"], ["glukóza-6-P", "fosfoglukomutáza", 0], ["glukóza-1-P", "+ UTP → UDP-glukóza-pyrofosforyláza (−PPi)"], ["UDP-glukóza", "glykogensyntáza (α-1,4)"], ["glykogen", "větvicí enzym (α-1,6)", 1]], "Glykogeneze z glukóza-6-P")}
<p>Ke kresbě vždy připiš enzymy a lokalizaci (cytosol jater a svalu) – samotné šipky bez textu u zkoušky neprojdou.</p>`]
  ],
  quiz: [
    ["Který enzym převádí glukóza-6-P na volnou glukózu?", ["glukóza-6-fosfatáza", "hexokináza", "fosfoglukomutáza", "glukokináza"], "Je v ER jater a ledvin, sval ji nemá."],
    ["Glukóza-6-P → glukóza-1-P katalyzuje:", ["fosfoglukomutáza", "fosfoglukoizomeráza", "UDP-glukóza-pyrofosforyláza", "aldoláza"], "Mutáza přesouvá fosfát v rámci molekuly; začátek glykogeneze."],
    ["Proč glukóza-6-P nemůže z buňky ven?", ["je záporně nabitá a GLUT ji nepřenáší", "je příliš velká", "váže se na glykogen", "rozkládá se v membráně"], "Fosforylace = „uzamčení“ glukózy v buňce."],
    ["Do kterých drah glukóza-6-P vstupuje? (vyber celou správnou sadu)", ["glykolýza, pentózový cyklus, glykogeneze", "β-oxidace, ketogeneze, lipogeneze", "močovinový cyklus, Krebsův cyklus, glykolýza", "syntéza hemu, glykogenolýza, ketolýza"], "Plus uvolnění glukózy v játrech a uronová dráha."]
  ],
  exam: R`<ol><li><b>Vznik:</b> glukóza + ATP → glukóza-6-P (hexokináza; játra glukokináza); z glykogenu (fosfoglukomutáza); z glukoneogeneze.</li>
<li><b>Výjezdy (aspoň 3):</b> glykolýza (→ pyruvát, ATP); pentózový cyklus (G6PD → NADPH, ribóza-5-P); glykogeneze; glukóza-6-fosfatáza → glukóza do krve (játra, ledviny); UDP-glukóza → glukuronová kyselina; aminocukry.</li>
<li><b>Zakreslená dráha</b> (např. glykogeneze): G6P → G1P (fosfoglukomutáza) → UDP-glukóza (UTP, pyrofosforyláza) → glykogensyntáza (α-1,4) → větvicí enzym (α-1,6); cytosol jater a svalu.</li></ol>`,
  cards: [
    ["Kam vede glukóza-6-P?", R`Glykolýza, pentózový cyklus, glykogeneze, volná glukóza (G6-fosfatáza, játra), UDP-glukóza → glukuronát, aminocukry.`, 1],
    ["Glukóza-6-fosfatáza", R`ER jater a ledvin; uvolní glukózu do krve. Sval ji nemá → svalový glykogen slouží jen svalu.`, 1]
  ]
});

BQ(1, {
  n: 6, kind: "Sacharidy", t: "Zvláštnosti metabolismu fruktózy, hyperurikémie a lipogeneze",
  task: "Zvláštnosti metabolismu fruktózy (játra a extrahepatální tkáň). Vztah fruktózy k hyperurikémii a lipogenezi.",
  idea: R`Fruktóza je v játrech VIP host: <b>fruktokináza</b> ji fosforyluje bez brzdy a obejde hlavní kontrolu glykolýzy (PFK-1). Proud trióz končí jako <b>tuk</b> (lipogeneze) a rychlá spotřeba ATP vede přes AMP ke <b>kyselině močové</b>.`,
  learn: [
    ["Příběh: VIP vstup bez kontroly", R`<p>Glukóza musí v glykolýze projít přísným vrátným – <b>PFK-1</b>, který ji pustí, jen když je energie málo. Fruktóza v játrech jde <b>vchodem pro VIP</b>: fruktokináza ji fosforyluje na fruktóza-1-P a aldoláza B ji rozštěpí rovnou na triózy. PFK-1 se vůbec nezeptá.</p>
<p>Výsledek: při velkém přísunu fruktózy proudí triózy bez kontroly a játra je nemají kam dát – tak z nich dělají <b>tuk</b>. A protože fruktokináza nemá brzdu, „vysaje“ ATP a fosfát, z AMP se stane <b>kyselina močová</b>.</p>
<p><b>Odkud fruktóza:</b> sacharóza (sacharáza ve střevě), ovoce, med. Do enterocytu přes <b>GLUT5</b>, ven do krve přes <b>GLUT2</b>, <b>nezávisle na inzulinu</b>.</p>`],
    ["Játra vs. ostatní tkáně", R`<div class="cards">
<div class="card"><h4>Játra (hlavní cesta)</h4>
${KR.chain([["fruktóza", "fruktokináza, ATP", 0], ["fruktóza-1-P", "aldoláza B"], ["DHAP + glyceraldehyd", "triózokináza, ATP"], ["glyceraldehyd-3-P → glykolýza / tuk", "", 2]], "Fruktóza v játrech obchází PFK-1")}</div>
<div class="card"><h4>Mimo játra (sval, tuková tkáň)</h4><p>Fruktóza → fruktóza-6-P <b>hexokinázou</b> → glykolýza. Hexokináza má k fruktóze malou afinitu, proto je to vedlejší cesta.</p>
<p><b>Sorbitolová cesta:</b> glukóza → sorbitol (aldózareduktáza, NADPH) → fruktóza (sorbitoldehydrogenáza). V semenné plazmě je fruktóza hlavní palivo spermií; u diabetu se sorbitol hromadí v čočce (katarakta).</p></div></div>`],
    ["Lipogeneze a hyperurikémie", R`<p><b>Lipogeneze:</b> triózy → pyruvát → acetyl-CoA → <b>mastné kyseliny</b>; DHAP → glycerol-3-P → kostra pro <b>triacylglyceroly</b>. Výsledek: ztučnění jater, víc VLDL, vyšší TAG v krvi.</p>
<p><b>Hyperurikémie:</b></p>
${KR.chain([["fruktokináza spotřebuje ATP a Pi", "ATP → ADP → AMP"], ["AMP se hromadí", "AMP-deamináza"], ["IMP → inozin → hypoxantin", "xantinoxidáza"], ["xantin", "xantinoxidáza"], ["kyselina močová ↑", "", 3]], "Proč fruktóza zvyšuje kyselinu močovou")}
<p><b>Pozor:</b> většina savců má <b>urikázu</b>, takže kyselinu močovou rozloží na <b>alantoin</b>. Dna a hyperurikémie se týká hlavně <b>primátů, ptáků, plazů</b> a <b>dalmatinů</b> (porucha transportu urátu).</p>`]
  ],
  quiz: [
    ["Kterým přenašečem vstupuje fruktóza do enterocytu?", ["GLUT5", "SGLT1", "GLUT4", "GLUT1"], "GLUT5 do enterocytu, GLUT2 ven do krve; bez inzulinu."],
    ["Proč je fruktóza v játrech zpracována rychleji než glukóza?", ["obchází PFK-1", "má vyšší energii", "nepotřebuje ATP", "vstupuje rovnou do Krebsova cyklu"], "Fruktóza-1-P se štěpí aldolázou B na triózy, regulační PFK-1 se přeskočí."],
    ["Jak fruktóza zvyšuje kyselinu močovou?", ["vyčerpáním ATP a hromaděním AMP, které se odbourá na urát", "inhibicí urikázy", "tvorbou purinů z fruktózy", "blokádou vylučování ledvinami"], "AMP → IMP → hypoxantin → xantin → kyselina močová (xantinoxidáza)."],
    ["Které zvíře má problém s kyselinou močovou díky poruše transportu urátu?", ["dalmatin", "kůň", "skot", "králík"], "Ostatní psi urát přemění urikázou na alantoin, dalmatini ho hůř dostávají do jater."],
    ["Sorbitol vzniká z glukózy enzymem:", ["aldózareduktáza", "sorbitoldehydrogenáza", "fruktokináza", "hexokináza"], "Aldózareduktáza (NADPH); sorbitoldehydrogenáza pak dá fruktózu."]
  ],
  exam: R`<ol><li><b>Zdroj, vstřebání:</b> sacharóza, ovoce, med; GLUT5 do enterocytu, GLUT2 do krve, bez inzulinu.</li>
<li><b>Játra:</b> fruktóza → fruktóza-1-P (fruktokináza, ATP) → DHAP + glyceraldehyd (aldoláza B) → GAP (triózokináza); obchází PFK-1 → rychlé, neregulované.</li>
<li><b>Extrahepatálně:</b> hexokináza → fruktóza-6-P → glykolýza (malá afinita). Sorbitolová cesta (aldózareduktáza, sorbitol-DH); fruktóza v semenné plazmě.</li>
<li><b>Lipogeneze:</b> triózy → acetyl-CoA → MK; DHAP → glycerol-3-P → TAG; steatóza, ↑ VLDL, ↑ TAG.</li>
<li><b>Hyperurikémie:</b> vyčerpání ATP/Pi → AMP → IMP → hypoxantin → xantin → kys. močová (xantinoxidáza); dna. Savci s urikázou → alantoin; problém primáti, ptáci, plazi, dalmatini.</li></ol>`,
  cards: [
    ["Fruktóza v játrech", R`Fruktokináza → fruktóza-1-P → aldoláza B → DHAP + glyceraldehyd. Obchází PFK-1.`, 1],
    ["Fruktóza a kyselina močová", R`Rychlá fosforylace vyčerpá ATP → AMP → IMP → hypoxantin → xantin → <b>kys. močová</b>.`, 2],
    ["Kdo nemá urikázu?", R`Primáti, ptáci, plazi; dalmatini mají poruchu transportu urátu. Ostatní savci → alantoin.`, 2]
  ]
});

BQ(1, {
  n: 7, kind: "Sacharidy", t: "Glykogeneze",
  task: "Glykogeneze (průběh a regulace).",
  idea: R`Stavba „vánočního stromku“ z glukóz: startér <b>glykogenin</b>, prodlužování <b>glykogensyntázou</b> (α-1,4) z <b>UDP-glukózy</b> a větvení <b>větvicím enzymem</b> (α-1,6). Zapíná ji inzulin (defosforylace), vypíná glukagon a adrenalin (fosforylace).`,
  learn: [
    ["Příběh: zdobení stromku", R`<p>Po jídle je glukózy víc, než buňka spálí. Játra a sval si ji uloží jako <b>glykogen</b> – rozvětvený polysacharid, který vypadá jako vánoční stromek.</p>
<ul><li><b>Kmínek</b> je bílkovina <b>glykogenin</b>, která si sama přiváže prvních pár glukóz.</li>
<li><b>Glykogensyntáza</b> přidává ozdoby do délky vazbou <b>α-1,4</b>. Glukóza smí na stromek jen „v obleku“ – jako <b>UDP-glukóza</b> (energeticky nabitá).</li>
<li><b>Větvicí enzym</b> ustřihne kousek řetězce (6–7 glukóz) a přilepí ho bokem vazbou <b>α-1,6</b>. Víc větví = víc konců, ze kterých se dá rychle brát, a lepší rozpustnost.</li></ul>
<p><b>Kde:</b> cytosol, hlavně <b>játra</b> (zásoba pro celé tělo) a <b>kosterní sval</b> (zásoba jen pro sebe).</p>`],
    ["Kroky", R`${KR.chain([["glukóza", "hexokináza / glukokináza, ATP"], ["glukóza-6-P", "fosfoglukomutáza"], ["glukóza-1-P", "UDP-glukóza-pyrofosforyláza, +UTP, −PPi"], ["UDP-glukóza", "glykogensyntáza (α-1,4)", 0], ["prodloužený řetězec", "větvicí enzym (α-1,6)", 0], ["glykogen", "", 1]], "Glykogeneze v cytosolu jater a svalu")}
<p>Pyrofosfát (PPi) se hned rozštěpí pyrofosfatázou – to reakci „táhne“ dopředu. Cena: <b>2 makroergní vazby na glukózu</b> (ATP + UTP).</p>`],
    ["Regulace: vypínač s fosfátem", R`<p>Klíčový enzym je <b>glykogensyntáza</b>:</p>
<ul><li><b>defosforylovaná = aktivní</b>: inzulin → proteinfosfatáza-1 → zapnuto; glukóza-6-P ji navíc aktivuje alostericky.</li>
<li><b>fosforylovaná = neaktivní</b>: glukagon (játra) a adrenalin (sval i játra) → cAMP → proteinkináza A (a další kinázy) → vypnuto.</li></ul>
<p>Syntéza a rozklad glykogenu <b>nikdy neběží naráz</b>: stejný signál jeden enzym zapne a druhý vypne (reciproká regulace s fosforylázou, otázka 8).</p>
<p><b>Pravidlo:</b> v metabolismu cukrů <b>fosforylace = režim hladu</b> (syntézy vypnuté, rozklad zapnutý).</p>`]
  ],
  quiz: [
    ["Z jaké aktivované formy se glukóza přidává do glykogenu?", ["UDP-glukóza", "glukóza-6-P", "CDP-glukóza", "glukóza-1,6-bisfosfát"], "UDP-glukóza vzniká z glukóza-1-P a UTP."],
    ["Který enzym tvoří vazby α-1,6?", ["větvicí enzym", "glykogensyntáza", "glykogenin", "fosforyláza"], "Přenese úsek 6–7 glukóz bokem."],
    ["V jakém stavu je glykogensyntáza aktivní?", ["defosforylovaná", "fosforylovaná", "navázaná na cAMP", "acetylovaná"], "Inzulin přes proteinfosfatázu-1 ji defosforyluje a zapne."],
    ["Co je glykogenin?", ["bílkovinný startér, na kterém glykogen roste", "enzym štěpící glykogen", "hormon zapínající glykogenezi", "transportér glukózy"], "Glykogenin se autoglykosyluje a dává základ řetězci."],
    ["Kolik makroergních vazeb stojí zabudování 1 glukózy?", ["2 (ATP + UTP)", "1", "4", "0"], "ATP na hexokinázu, UTP na tvorbu UDP-glukózy."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> cytosol jater a kosterního svalu.</li>
<li><b>Průběh:</b> glukóza → G6P (hexokináza/glukokináza) → G1P (fosfoglukomutáza) → UDP-glukóza (UTP, UDP-glukóza-pyrofosforyláza, −PPi) → glykogensyntáza (α-1,4, na glykogenin/existující řetězec) → větvicí enzym (α-1,6).</li>
<li><b>Energie:</b> 2 makroergní vazby/glukóza.</li>
<li><b>Regulace:</b> glykogensyntáza – defosforylovaná aktivní (inzulin, PP-1; G6P alostericky); fosforylovaná neaktivní (glukagon, adrenalin → cAMP → PKA). Reciproční k fosforyláze.</li></ol>`,
  cards: [
    ["Enzymy glykogeneze", R`Fosfoglukomutáza, UDP-glukóza-pyrofosforyláza, <b>glykogensyntáza</b> (α-1,4), větvicí enzym (α-1,6); startér glykogenin.`, 1],
    ["Regulace glykogensyntázy", R`Defosforylovaná = aktivní (inzulin). Fosforylovaná = neaktivní (glukagon, adrenalin, cAMP, PKA).`, 2]
  ]
});

BQ(1, {
  n: 8, kind: "Sacharidy", t: "Glykogenolýza",
  task: "Glykogenolýza (klíčové enzymy, princip, průběh v játrech a ve svalu, regulace).",
  idea: R`Glykogen se rozebírá od konců větví: <b>fosforyláza</b> odštěpuje glukózy fosfátem (→ glukóza-1-P), <b>odvětvovací enzym</b> řeší větvení. Játra pustí glukózu do krve (mají glukóza-6-fosfatázu), sval si ji nechá. Zapíná glukagon a adrenalin.`,
  learn: [
    ["Příběh: sundávání ozdob", R`<p>Při hladu nebo poplachu se stromek odstrojuje. <b>Glykogenfosforyláza</b> je šikovná zlodějka: ozdobu neodstřihne vodou (hydrolýza), ale <b>fosfátem</b> (fosforolýza). Získá tak rovnou <b>glukóza-1-P</b> – ušetří ATP, které by jinak stála fosforylace. Kofaktor: <b>pyridoxalfosfát</b> (B6).</p>
<p>Fosforyláza se zastaví <b>4 glukózy před větvením</b>. Pak nastoupí <b>odvětvovací enzym</b> se dvěma rukama: jednou (transferáza) přesune 3 glukózy na sousední větev, druhou (α-1,6-glukosidáza) odstřihne poslední glukózu jako <b>volnou glukózu</b>.</p>
<p><b>Játra jsou dobrosrdečná</b> – glukózu pošlou do krve pro mozek. <b>Sval je sobec</b> – nemá glukóza-6-fosfatázu, takže glukóza-6-P jde do jeho vlastní glykolýzy.</p>`],
    ["Průběh v játrech a ve svalu", R`${KR.chain([["glykogen (n glukóz)", "glykogenfosforyláza + Pi (PLP)", 0], ["glukóza-1-P", "fosfoglukomutáza"], ["glukóza-6-P", "játra: glukóza-6-fosfatáza / sval: glykolýza"], ["játra: glukóza do krve · sval: ATP pro kontrakci", "", 1]], "Glykogenolýza")}
<table><tr><th></th><th>Játra</th><th>Sval</th></tr>
<tr><td>účel</td><td>udržet <b>glykémii</b> pro celé tělo</td><td>energie pro <b>vlastní</b> práci</td></tr>
<tr><td>glukóza-6-fosfatáza</td><td>ano</td><td>ne</td></tr>
<tr><td>hlavní signál</td><td>glukagon (cAMP)</td><td>adrenalin (cAMP), Ca²⁺ při kontrakci, AMP</td></tr></table>`],
    ["Regulace", R`<p>Tady <b>fosforylace zapíná</b> (opak glykogeneze):</p>
<ul><li>glukagon / adrenalin → receptor → G-protein → adenylátcykláza → <b>cAMP</b> → proteinkináza A → <b>fosforyláza-kináza</b> → fosforyláza b (neaktivní) → <b>fosforyláza a</b> (aktivní).</li>
<li>Sval: <b>Ca²⁺</b> při kontrakci aktivuje fosforyláza-kinázu (přes kalmodulin), <b>AMP</b> aktivuje fosforylázu b přímo – sval rozjede rozklad, když se mu tenčí energie.</li>
<li>Játra: <b>glukóza</b> fosforylázu brzdí (když je glukózy dost, netřeba ji uvolňovat).</li>
<li><b>Inzulin</b> → defosforylace → vypnuto.</li></ul>
<p><b>Praxe:</b> poruchy glykogenu u koní (PSSM – myopatie z ukládání polysacharidů, otázka 120).</p>`]
  ],
  quiz: [
    ["Jaký produkt dává glykogenfosforyláza?", ["glukóza-1-P", "volnou glukózu", "glukóza-6-P", "UDP-glukózu"], "Fosforolýza: fosfát se připojí rovnou na uvolněnou glukózu."],
    ["Kofaktor glykogenfosforylázy je:", ["pyridoxalfosfát (B6)", "biotin", "thiamindifosfát", "FAD"], "Většina tělesného B6 je navázaná právě na svalovou fosforylázu."],
    ["Proč svalový glykogen nezvýší glykémii?", ["sval nemá glukóza-6-fosfatázu", "sval nemá fosforylázu", "sval nemá glykogen", "glukóza-1-P nemůže na glukóza-6-P"], "Glukóza-6-P zůstává ve svalu a jde do glykolýzy."],
    ["Co aktivuje svalovou fosforylázu bez hormonu?", ["AMP a Ca²⁺", "glukóza", "inzulin", "ATP"], "AMP a Ca²⁺ při kontrakci = signál, že sval potřebuje energii."],
    ["Fosforylace glykogenfosforylázy ji:", ["aktivuje", "inhibuje", "neovlivní", "rozloží"], "U fosforylázy fosforylace zapíná (b → a)."]
  ],
  exam: R`<ol><li><b>Princip:</b> fosforolýza vazeb α-1,4 glykogenfosforylázou (PLP/B6) → glukóza-1-P; zastaví se 4 glukózy před větvením.</li>
<li><b>Odvětvovací enzym:</b> transferáza (přesun 3 glukóz) + α-1,6-glukosidáza (volná glukóza).</li>
<li>Glukóza-1-P → glukóza-6-P (fosfoglukomutáza).</li>
<li><b>Játra:</b> glukóza-6-fosfatáza (ER) → glukóza do krve → glykémie. <b>Sval:</b> nemá → glykolýza pro vlastní kontrakci.</li>
<li><b>Regulace:</b> glukagon (játra), adrenalin (oba) → cAMP → PKA → fosforyláza-kináza → fosforyláza a (fosforylace = aktivace); sval Ca²⁺, AMP; játra glukóza brzdí; inzulin vypíná.</li></ol>`,
  cards: [
    ["Enzymy glykogenolýzy", R`Glykogenfosforyláza (PLP, fosforolýza → G1P), odvětvovací enzym (transferáza + α-1,6-glukosidáza), fosfoglukomutáza, (játra) glukóza-6-fosfatáza.`, 0],
    ["Glykogenolýza: játra vs. sval", R`Játra → glukóza do krve (G6-fosfatáza, glukagon). Sval → glykolýza pro sebe (adrenalin, Ca²⁺, AMP).`, 1]
  ]
});

BQ(1, {
  n: 9, kind: "Sacharidy", t: "Coriho cyklus a glukózo-alaninový cyklus",
  task: "Coriho cyklus, glukózo-alaninový cyklus (uveďte jejich význam a popište dráhy).",
  idea: R`Dvě kyvadlové dopravy mezi svalem a játry: v <b>Coriho cyklu</b> sval pošle <b>laktát</b> a játra vrátí glukózu; v <b>glukózo-alaninovém cyklu</b> sval pošle <b>alanin</b> (uhlík + dusík) a játra vrátí glukózu a dusík předělají na močovinu.`,
  learn: [
    ["Příběh: recyklační služba", R`<p>Sval při sprintu nemá dost kyslíku a jede na anaerobní glykolýzu. Odpad je <b>laktát</b>. Kdyby se hromadil, okyselil by krev. Proto ho krev odveze do <b>jater</b>, která ho odkoupí, „přepečou“ na glukózu (glukoneogeneze) a pošlou zpět. Sval pracuje na úvěr, játra ho splácí.</p>
${KR.cycle([["glukóza (sval)", "glykolýza +2 ATP"], ["laktát (sval)", "krví do jater"], ["laktát (játra)", "glukoneogeneze −6 ATP"], ["glukóza (játra)", "krví do svalu"]], "Coriho cyklus", "Coriho cyklus: sval ↔ játra")}
<p><b>Bilance:</b> sval získá 2 ATP, játra zaplatí 6 (4 ATP + 2 GTP) → celkem <b>−4 ATP</b>. Cyklus je ztrátový, ale umožní svalu pracovat bez kyslíku a zabrání laktátové acidóze. Do Coriho cyklu přispívají i <b>erytrocyty</b>.</p>`],
    ["Glukózo-alaninový cyklus: krabice s dusíkem navíc", R`<p>Při hladovění sval rozkládá bílkoviny. Aminokyseliny mají dusík, který je toxický (amoniak). Sval ho „zabalí“ do <b>alaninu</b>:</p>
<ol><li>Sval: aminokyseliny předají –NH₂ na 2-oxoglutarát → glutamát.</li>
<li><b>ALT</b> (alaninaminotransferáza): glutamát + pyruvát → <b>alanin</b> + 2-oxoglutarát → alanin do krve.</li>
<li>Játra: ALT obráceně: alanin + 2-oxoglutarát → <b>pyruvát</b> + glutamát.</li>
<li>Pyruvát → glukoneogeneze → glukóza zpět do svalu.</li>
<li>Glutamát → oxidační deaminace (glutamátdehydrogenáza) → NH₃ → <b>močovinový cyklus</b>.</li></ol>
${KR.cycle([["sval: pyruvát + NH₂", "ALT"], ["alanin", "krví do jater"], ["játra: pyruvát + NH₂", "NH₃ → močovina"], ["glukóza", "krví do svalu"]], "Glu-Ala cyklus", "Glukózo-alaninový cyklus")}
<p><b>Význam:</b> netoxický převoz dusíku ze svalu do jater + materiál pro glukoneogenezi.</p>
<p><b>Praxe:</b> <b>ALT</b> je u psa a kočky hlavní jaterní enzym v diagnostice (únik z hepatocytů).</p>`]
  ],
  quiz: [
    ["Co převáží Coriho cyklus ze svalu do jater?", ["laktát", "alanin", "glutamin", "glycerol"], "Laktát z anaerobní glykolýzy; játra z něj udělají glukózu."],
    ["Energetická bilance Coriho cyklu je:", ["ztrátová (−4 ATP)", "zisková (+4 ATP)", "nulová", "+36 ATP"], "Sval +2 ATP, játra −6 ATP."],
    ["Který enzym tvoří ve svalu alanin z pyruvátu?", ["alaninaminotransferáza (ALT)", "AST", "glutamátdehydrogenáza", "laktátdehydrogenáza"], "ALT přenáší aminoskupinu z glutamátu na pyruvát."],
    ["Co se v játrech stane s dusíkem z alaninu?", ["skončí v močovině", "vyloučí se jako amoniak plícemi", "uloží se do glykogenu", "vrátí se do svalu jako alanin"], "Přes glutamát a glutamátdehydrogenázu na NH₃ → močovinový cyklus."]
  ],
  exam: R`<ol><li><b>Coriho cyklus:</b> sval (+ erytrocyty) anaerobně glukóza → pyruvát → laktát (LDH, obnova NAD⁺) → krev → játra: laktát → pyruvát → glukoneogeneze → glukóza → krev → sval. Bilance sval +2, játra −6 ATP. Význam: práce bez O₂, prevence laktátové acidózy.</li>
<li><b>Glukózo-alaninový cyklus:</b> sval: transaminace AK → glutamát; ALT: glutamát + pyruvát → alanin → krev → játra: ALT → pyruvát (glukoneogeneze) + glutamát → GDH → NH₃ → močovinový cyklus. Význam: převoz N ze svalu, substrát pro glukoneogenezi (hladovění).</li>
<li><b>Praxe:</b> ALT – jaterní enzym psa a kočky.</li></ol>`,
  cards: [
    ["Coriho cyklus", R`Sval: glukóza → laktát → krev → játra: glukoneogeneze → glukóza → sval. −4 ATP celkem.`, 0],
    ["Glukózo-alaninový cyklus", R`Sval: pyruvát + NH₂ (ALT) → alanin → játra → pyruvát (glukoneogeneze) + NH₃ (močovina).`, 1]
  ]
});

BQ(1, {
  n: 10, kind: "Sacharidy", t: "Metabolismus galaktózy, biosyntéza laktózy",
  task: "Metabolismus galaktózy a napojení na další metabolické dráhy. Biosyntéza laktózy.",
  idea: R`Galaktóza je glukóza s jinak natočeným OH na C4. V játrech se přes <b>UDP-galaktózu</b> a <b>epimerázu</b> převede na glukózu. V mléčné žláze to jde obráceně: <b>UDP-galaktóza + glukóza → laktóza</b> (laktózasyntáza = galaktosyltransferáza + α-laktalbumin).`,
  learn: [
    ["Příběh: převlékání galaktózy", R`<p>Z mléka přijde <b>laktóza</b>; střevní <b>laktáza</b> ji rozstřihne na glukózu a galaktózu. Glukózu buňka zná, ale galaktózu musí nejdřív „převléknout“ – je to <b>epimer</b> glukózy (liší se jen otočením OH na uhlíku C4).</p>
${KR.chain([["galaktóza", "galaktokináza, ATP"], ["galaktóza-1-P", "uridyltransferáza (+ UDP-glukóza)", 0], ["UDP-galaktóza", "UDP-galaktóza-4-epimeráza (NAD⁺)", 0], ["UDP-glukóza → glukóza-1-P", "fosfoglukomutáza"], ["glukóza-6-P → glykolýza, glykogen, krev", "", 1]], "Přeměna galaktózy na glukózu v játrech")}
<p><b>Galaktosémie:</b> chybí uridyltransferáza → galaktóza se hromadí a redukuje na <b>galaktitol</b> → zákal čočky (katarakta), poškození jater a mozku.</p>`],
    ["Biosyntéza laktózy v mléčné žláze", R`<p>V laktující mléčné žláze (<b>Golgiho aparát</b>) se jde opačně: část glukózy se převlékne na galaktózu a spojí s jinou glukózou.</p>
${KR.chain([["glukóza z krve", "hexokináza"], ["glukóza-6-P → glukóza-1-P", "+ UTP"], ["UDP-glukóza", "epimeráza"], ["UDP-galaktóza", "+ glukóza: laktózasyntáza", 0], ["laktóza", "", 1]], "Syntéza laktózy")}
<p><b>Laktózasyntáza</b> = galaktosyltransferáza + <b>α-laktalbumin</b>. Galaktosyltransferáza normálně lepí galaktózu na bílkoviny; α-laktalbumin je „dohazovač“, který jí přesvědčí, aby si za partnera vybrala volnou glukózu. Tvorbu α-laktalbuminu zvyšuje <b>prolaktin</b>.</p>
<p>Mléčná žláza glukózu sama nevyrobí – bere ji z krve (u přežvýkavců z jaterní glukoneogeneze z <b>propionátu</b>). Laktóza osmoticky táhne vodu, proto <b>určuje objem mléka</b> (otázka 117).</p>
<p><b>Napojení UDP-galaktózy:</b> laktóza, glykolipidy (cerebrosidy), glykoproteiny, glykosaminoglykany.</p>`]
  ],
  quiz: [
    ["Který enzym chybí u klasické galaktosémie?", ["galaktóza-1-P-uridyltransferáza", "galaktokináza", "laktáza", "epimeráza"], "Hromadí se galaktóza-1-P a galaktitol (katarakta)."],
    ["Co je α-laktalbumin?", ["regulační podjednotka laktózasyntázy", "hlavní kasein", "enzym štěpící laktózu", "hormon laktace"], "Mění specifitu galaktosyltransferázy na glukózu."],
    ["Galaktóza a glukóza jsou:", ["epimery na C4", "anomery", "enantiomery", "izomery na C1"], "Liší se orientací OH na C4."],
    ["Kde v buňce mléčné žlázy vzniká laktóza?", ["v Golgiho aparátu", "v mitochondrii", "v cytosolu", "v jádře"], "Laktóza vzniká v Golgiho aparátu a odchází s vezikuly."],
    ["Proč laktóza určuje objem mléka?", ["osmoticky přitahuje vodu", "váže vápník", "je hlavní energie mléka", "tvoří micely"], "Kolik laktózy, tolik vody → objem."]
  ],
  exam: R`<ol><li><b>Zdroj:</b> laktóza → laktáza → glukóza + galaktóza.</li>
<li><b>Přeměna na glukózu (játra):</b> galaktóza → galaktóza-1-P (galaktokináza, ATP) → + UDP-glukóza → UDP-galaktóza + G1P (uridyltransferáza) → UDP-galaktóza ⇄ UDP-glukóza (epimeráza, NAD⁺) → G1P → G6P → glykolýza/glykogen/glukóza.</li>
<li><b>Napojení:</b> UDP-galaktóza → laktóza, glykolipidy, glykoproteiny, GAG.</li>
<li><b>Galaktosémie:</b> deficit uridyltransferázy → galaktitol → katarakta.</li>
<li><b>Laktóza:</b> Golgi mléčné žlázy; UDP-galaktóza + glukóza → laktóza + UDP (laktózasyntáza = galaktosyltransferáza + α-laktalbumin, prolaktin); určuje objem mléka.</li></ol>`,
  cards: [
    ["Laktózasyntáza", R`Galaktosyltransferáza + <b>α-laktalbumin</b>; UDP-galaktóza + glukóza → laktóza. Golgi mléčné žlázy.`, 1],
    ["Galaktóza → glukóza", R`Galaktokináza → galaktóza-1-P → uridyltransferáza → UDP-galaktóza → epimeráza → UDP-glukóza.`, 0],
    ["Galaktosémie", R`Deficit uridyltransferázy → galaktitol v čočce → katarakta, poškození jater a mozku.`, 0]
  ]
});

BQ(1, {
  n: 11, kind: "Sacharidy", t: "UDP-deriváty monosacharidů",
  task: "UDP-deriváty monosacharidů (jejich využití v intermediárním metabolismu včetně derivátů aminocukrů).",
  idea: R`Samotný monosacharid se do ničeho nezapojí. <b>UDP</b> je jeho „vstupenka s nabitou energií“: cukr-1-P + UTP → UDP-cukr. Jako UDP-glukóza, UDP-galaktóza, UDP-glukuronát nebo UDP-N-acetylglukosamin staví glykogen, laktózu, GAG a glykoproteiny a konjuguje bilirubin.`,
  learn: [
    ["Příběh: vstupenka na stavbu", R`<p>Když chce buňka cukr někam připojit, musí ho nejdřív <b>aktivovat</b>. Udělá to tak, že mu dá vstupenku z <b>UTP</b>:</p>
<p class="mono">cukr-1-P + UTP → UDP-cukr + PPi (pyrofosforyláza)</p>
<p>Pyrofosfát se hned rozštěpí, takže reakce je prakticky nevratná. UDP-cukr je pak dárce cukru pro <b>glykosyltransferázy</b>.</p>
<p>Ne všechny cukry jezdí na UDP: <b>manóza a fukóza na GDP</b>, <b>kyselina sialová na CMP</b>.</p>`],
    ["Kdo je kdo a k čemu slouží", R`<table><tr><th>UDP-derivát</th><th>Využití</th></tr>
<tr><td><b>UDP-glukóza</b></td><td>glykogeneze; přeměna na UDP-galaktózu; oxidace na UDP-glukuronát</td></tr>
<tr><td><b>UDP-galaktóza</b></td><td>laktóza, cerebrosidy a gangliosidy, glykoproteiny, GAG</td></tr>
<tr><td><b>UDP-glukuronát</b></td><td><b>konjugace</b> bilirubinu, steroidů, léčiv (glukuronidace v ER jater); stavba GAG (hyaluronan, chondroitinsulfát); přes UDP-xylózu napojení GAG na protein</td></tr>
<tr><td><b>UDP-N-acetylglukosamin</b>, <b>UDP-N-acetylgalaktosamin</b></td><td>GAG, glykoproteiny, glykolipidy, kyselina sialová; chitin u hmyzu</td></tr></table>
${KR.chain([["fruktóza-6-P", "+ glutamin: amidotransferáza", 0], ["glukosamin-6-P", "+ acetyl-CoA: N-acetylace"], ["N-acetylglukosamin-6-P → -1-P", "+ UTP"], ["UDP-N-acetylglukosamin", "epimeráza / další"], ["UDP-GalNAc, kys. sialová → GAG, glykoproteiny", "", 1]], "Vznik aminocukrů (podrobně otázka 107)")}`]
  ],
  quiz: [
    ["Jak vzniká UDP-cukr?", ["cukr-1-P + UTP → UDP-cukr + PPi", "cukr + UDP → UDP-cukr", "cukr-6-P + UDP → UDP-cukr + Pi", "cukr + ATP → UDP-cukr"], "Pyrofosforyláza; štěpení PPi táhne reakci."],
    ["Který UDP-derivát slouží ke konjugaci bilirubinu?", ["UDP-glukuronát", "UDP-glukóza", "UDP-galaktóza", "UDP-xylóza"], "Glukuronidace v ER jater (UDP-glukuronosyltransferáza)."],
    ["Na jakém nukleotidu je aktivovaná kyselina sialová?", ["CMP", "UDP", "GDP", "ADP"], "CMP-sialová kyselina; manóza a fukóza jsou na GDP."],
    ["Glukosamin-6-P vzniká z fruktóza-6-P a:", ["glutaminu", "glutamátu", "amoniaku", "aspartátu"], "Amidotransferáza přenese amidový dusík glutaminu."]
  ],
  exam: R`<ol><li><b>Vznik:</b> cukr-1-P + UTP → UDP-cukr + PPi (pyrofosforyláza); aktivovaný dárce pro glykosyltransferázy.</li>
<li><b>UDP-glukóza:</b> glykogen; → UDP-galaktóza; → UDP-glukuronát (UDP-glukózadehydrogenáza, 2 NAD⁺).</li>
<li><b>UDP-galaktóza:</b> laktóza, glykolipidy, glykoproteiny, GAG.</li>
<li><b>UDP-glukuronát:</b> glukuronidace (bilirubin, steroidy, léčiva), GAG, UDP-xylóza.</li>
<li><b>Aminocukry:</b> F6P + glutamin → glukosamin-6-P → N-acetylace → UDP-GlcNAc → UDP-GalNAc, sialová kyselina → GAG, glykoproteiny.</li>
<li>Jiné nosiče: GDP-manóza/fukóza, CMP-sialová kyselina.</li></ol>`,
  cards: [
    ["Využití UDP-glukuronátu", R`Glukuronidace (bilirubin, steroidy, léčiva), stavba GAG, UDP-xylóza (napojení GAG na protein).`, 1],
    ["Aktivované formy cukrů mimo UDP", R`GDP-manóza, GDP-fukóza, CMP-kyselina sialová.`, 0]
  ]
});

BQ(1, {
  n: 12, kind: "Sacharidy", t: "Metabolismus uronových kyselin",
  task: "Metabolismus uronových kyselin (příklady a jejich vznik, zapojení do metabolických drah).",
  idea: R`Uronová kyselina je cukr se zoxidovaným ocáskem (C6 = –COOH). Vzniká jako <b>UDP-glukuronát</b> z UDP-glukózy a slouží jako lepicí štítek pro vylučování (<b>glukuronidace</b>), jako materiál pro <b>GAG</b> a u většiny zvířat jako cesta k <b>vitamínu C</b>.`,
  learn: [
    ["Příběh: záporně nabitý lepicí štítek", R`<p>Představ si štítek s nápisem „VYHODIT“. Glukuronová kyselina má díky –COOH <b>záporný náboj</b> a je dobře rozpustná ve vodě. Když se přilepí na špatně rozpustnou látku (bilirubin, steroid, lék, jed), celý balík se stane rozpustným a odejde <b>žlučí nebo močí</b>.</p>
<p><b>Příklady:</b> <b>glukuronová</b> (z glukózy), <b>iduronová</b> (epimerací glukuronové přímo v hotovém řetězci GAG – dermatansulfát, heparin), galakturonová (pektiny), mannuronová (algináty).</p>`],
    ["Uronová dráha", R`${KR.chain([["glukóza-6-P → glukóza-1-P", "+ UTP"], ["UDP-glukóza", "UDP-glukózadehydrogenáza, 2 NAD⁺", 0], ["UDP-glukuronát", "→ konjugace, GAG / volný glukuronát", 1], ["L-gulonát", "→ L-gulonolakton"], ["L-gulonolakton", "gulonolaktonoxidáza (chybí primátům a morčeti)", 3], ["vitamín C (askorbát)", ""]], "Uronová dráha v cytosolu jater (nevzniká ATP)")}
<ul><li><b>Glukuronidace</b> (UDP-glukuronosyltransferáza, ER jater): bilirubin → konjugovaný bilirubin; steroidy, léčiva, jedy → žluč a moč.</li>
<li><b>GAG:</b> kyselina hyaluronová, chondroitinsulfát, dermatansulfát, heparin (iduronová).</li>
<li><b>Vitamín C:</b> z volného glukuronátu přes L-gulonát. Primáti a morče nemají <b>gulonolaktonoxidázu</b> → vitamín C musí přijímat.</li>
<li>Zbytek: L-gulonát → L-xylulóza → xylitol → D-xylulóza → xylulóza-5-P → pentózový cyklus.</li></ul>
<p><b>Praxe:</b> <b>kočky mají slabou glukuronidaci</b> (málo UDP-glukuronosyltransferáz) → citlivé na paracetamol, kyselinu acetylsalicylovou, fenoly.</p>`]
  ],
  quiz: [
    ["Jak vzniká UDP-glukuronát?", ["oxidací UDP-glukózy UDP-glukózadehydrogenázou", "fosforylací glukuronové kyseliny", "z galaktózy epimerací", "z vitamínu C"], "2 NAD⁺, cytosol jater."],
    ["Proč jsou kočky citlivé na paracetamol?", ["mají slabou glukuronidaci", "nemají cytochrom P450", "nemají glutathion", "mají urikázu"], "Málo UDP-glukuronosyltransferáz → lék se nekonjuguje."],
    ["Které zvíře neumí syntetizovat vitamín C?", ["morče", "pes", "kůň", "skot"], "Chybí gulonolaktonoxidáza (i primátům)."],
    ["Kyselina iduronová vzniká:", ["epimerací glukuronové v řetězci GAG", "oxidací galaktózy", "z manózy", "z vitamínu C"], "Je v dermatansulfátu a heparinu."]
  ],
  exam: R`<ol><li><b>Definice:</b> cukr s –COOH na C6; příklady glukuronová, iduronová, galakturonová, mannuronová.</li>
<li><b>Vznik:</b> G6P → G1P → UDP-glukóza → UDP-glukuronát (UDP-glukózadehydrogenáza, 2 NAD⁺); cytosol jater; bez ATP.</li>
<li><b>Využití:</b> glukuronidace (UDP-glukuronosyltransferáza, ER) bilirubinu, steroidů, léčiv; GAG (hyaluronan, chondroitin; iduronová epimerací v řetězci); vitamín C (L-gulonát → gulonolakton → askorbát; chybí primátům, morčeti); xylulóza-5-P → pentózový cyklus.</li>
<li><b>Praxe:</b> slabá glukuronidace koček (paracetamol).</li></ol>`,
  cards: [
    ["Osud UDP-glukuronátu", R`Glukuronidace (bilirubin, léky), GAG, vitamín C (ne primáti, morče), xylulóza → pentózový cyklus.`, 1],
    ["Kočka a glukuronidace", R`Slabá → toxicita paracetamolu, aspirinu, fenolů.`, 1]
  ]
});

})();
