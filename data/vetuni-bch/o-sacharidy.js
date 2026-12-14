/* I. část – obecná biochemie: sacharidy (otázky 1–12). */
(function () {
const R = String.raw;

BQ(1, {
  n: 1, kind: "Sacharidy", t: "Anaerobní a aerobní glykolýza, regulace, 2,3-bisfosfoglycerát",
  task: "Anaerobní a aerobní glykolýza (metabolická dráha včetně enzymů, lokalizace v buňce). Energetická bilance. Regulace glykolýzy. 2,3-bisfosfoglycerát (uveďte jeho význam).",
  idea: R`Glukóza dostane v cytosolu fosfátový „náramek“, rozpůlí se na dvě tříuhlíkaté poloviny a z každé vznikne <b>pyruvát</b>. Investují se 2 ATP, vydělají 4, čistý zisk <b>2 ATP</b>. S kyslíkem jde pyruvát do mitochondrie, bez kyslíku se z něj stane laktát.`,
  learn: [
    ["Příběh: glukóza jde do práce", R`<p>Představ si glukózu jako zaměstnance, který přijde ráno do buňky. Na vrátnici (<b>hexokináza</b>) dostane <b>fosfátový náramek</b> – z glukózy je glukóza-6-fosfát. S náramkem už nemůže z buňky odejít (přenašeč GLUT ji nepozná), takže je „zapsaná“.</p>
<p>Pak dostane druhý náramek (<b>fosfofruktokináza-1</b>, PFK-1) a v tu chvíli je rozhodnuto: tahle glukóza se spálí. PFK-1 je proto hlavní vrátný celé dráhy. <b>Aldoláza</b> ji rozpůlí na dvě tříuhlíkaté sestry (glyceraldehyd-3-P a dihydroxyacetonfosfát, které se umí navzájem převádět) a od té doby všechno běží <b>dvakrát</b>.</p>
<p>V druhé polovině se vydělává: každá sestra odevzdá vodíky na <b>NAD⁺</b> (vznikne NADH+H⁺) a dvakrát předá fosfát na ADP (vznikne ATP). Na konci zbyde <b>pyruvát</b>.</p>
<p><b>Účetnictví:</b> zaplatila jsem 2 ATP, vydělala 2 × 2 = 4 ATP → čistý zisk <b>2 ATP</b> a navíc 2 NADH+H⁺.</p>`],
    ["Krok za krokem", R`${KR.chain([
      ["glukóza", "hexokináza (játra: glukokináza), −ATP", 0],
      ["glukóza-6-P", "fosfoglukoizomeráza"],
      ["fruktóza-6-P", "fosfofruktokináza-1 (PFK-1), −ATP", 0],
      ["fruktóza-1,6-bisfosfát", "aldoláza → 2 triózy"],
      ["glyceraldehyd-3-P (2×)", "GAP-dehydrogenáza, +NADH+H⁺"],
      ["1,3-bisfosfoglycerát", "fosfoglycerátkináza, +ATP", 1],
      ["3-fosfoglycerát", "mutáza"],
      ["2-fosfoglycerát", "enoláza (−H₂O)"],
      ["fosfoenolpyruvát", "pyruvátkináza, +ATP", 1],
      ["pyruvát", "", 2]
    ], "Glykolýza v cytosolu. Modré kroky jsou nevratné (stojí ATP nebo ho dávají), od glyceraldehyd-3-P vše 2×.")}
<p><b>Tři nevratné kroky</b> (hexokináza, PFK-1, pyruvátkináza) jsou jednosměrky. Tam se dráha řídí a tam je musí glukoneogeneze objíždět jinými enzymy (otázka 3).</p>`],
    ["Anaerobně a aerobně: co s pyruvátem", R`<div class="cards">
<div class="card"><h4>Bez kyslíku (anaerobní glykolýza)</h4><p>Pyruvát + NADH+H⁺ → <b>laktát</b> + NAD⁺ (laktátdehydrogenáza, LDH). Laktát není odpad pro odpad: jen <b>vrací vypůjčené NAD⁺</b>, bez kterého by se glykolýza zastavila u GAP-dehydrogenázy. Zisk <b>2 ATP</b> na glukózu. Tak žijí erytrocyty (nemají mitochondrie) a sprintující sval.</p></div>
<div class="card"><h4>S kyslíkem (aerobní glykolýza)</h4><p>Pyruvát jde do mitochondrie → acetyl-CoA (otázka 2) → Krebsův cyklus → dýchací řetězec. NADH z glykolýzy se do mitochondrie dostane přes <b>člunky</b>. Do pyruvátu: 2 ATP + 2 NADH (≈ 6 ATP) = <b>8 ATP</b>. Celá glukóza až na CO₂ a H₂O: <b>38 ATP</b> (s glycerolfosfátovým člunkem 36).</p></div>
</div>
<table><tr><th>Úsek</th><th>ATP (klasicky 1 NADH = 3, 1 FADH₂ = 2)</th></tr>
<tr><td>glykolýza (2 ATP + 2 NADH)</td><td>8</td></tr>
<tr><td>oxidační dekarboxylace 2 pyruvátů (2 NADH)</td><td>6</td></tr>
<tr><td>Krebsův cyklus 2× (6 NADH, 2 FADH₂, 2 GTP)</td><td>24</td></tr>
<tr><th>celkem</th><th>38</th></tr></table>
<p>Novější učebnice počítají 1 NADH = 2,5 ATP a 1 FADH₂ = 1,5 ATP (pak vyjde ~30–32). U zkoušky napiš, kterou konvenci používáš.</p>`],
    ["Regulace a 2,3-BPG", R`<p>Regulace sedí na nevratných krocích:</p>
<ul><li><b>Hexokináza</b> – brzdí ji vlastní produkt glukóza-6-P. Jaterní <b>glukokináza</b> se nedá zabrzdit a má vysoké Km: zabírá až po jídle, když je glukózy hodně (játra si berou jen „přebytky“).</li>
<li><b>PFK-1 = hlavní regulační bod.</b> Zapíná ji <b>AMP</b> („mám hlad po energii“) a <b>fruktóza-2,6-bisfosfát</b> (signál inzulinu). Brzdí ji <b>ATP</b> a <b>citrát</b> („energie je dost“).</li>
<li><b>Pyruvátkináza</b> – brzdí ATP a alanin, aktivuje fruktóza-1,6-BP (dopředná aktivace). V játrech ji glukagon vypne fosforylací.</li>
<li>Hormony: <b>inzulin</b> glykolýzu pouští, <b>glukagon</b> brzdí (přes pokles fruktóza-2,6-BP).</li></ul>
<h3>2,3-bisfosfoglycerát (2,3-BPG) – vyhazovač kyslíku</h3>
<p>V erytrocytech je odbočka: 1,3-BPG se <b>bisfosfoglycerátmutázou</b> přemění na 2,3-BPG a pak fosfatázou na 3-fosfoglycerát (přitom se přeskočí krok, který dělá ATP – erytrocyt obětuje trochu energie).</p>
<p>2,3-BPG se zasune do „kapsy“ mezi β-řetězci <b>deoxyhemoglobinu</b> a <b>snižuje jeho afinitu ke kyslíku</b> → hemoglobin v tkáních snáz pustí O₂ (disociační křivka se posune doprava). Přibývá ve vysoké nadmořské výšce, při anémii a hypoxii. Fetální hemoglobin ho váže slaběji, proto plod „přetáhne“ kyslík od matky. Kočky a přežvýkavci mají 2,3-BPG v erytrocytech málo (jejich Hb je méně citlivý).</p>`]
  ],
  quiz: [
    ["Kde v buňce probíhá glykolýza?", ["v cytosolu", "v matrix mitochondrie", "v endoplazmatickém retikulu", "v jádře"], "Glykolýza je cytosolová ve všech buňkách; mitochondrie nepotřebuje, proto ji mají i erytrocyty."],
    ["Který enzym je hlavním regulačním bodem glykolýzy?", ["fosfofruktokináza-1", "hexokináza", "aldoláza", "enoláza"], "PFK-1 je první krok, který glukózu „odsoudí“ ke glykolýze. Aktivuje ji AMP a fruktóza-2,6-BP, brzdí ATP a citrát."],
    ["Čistý zisk anaerobní glykolýzy na 1 glukózu je:", ["2 ATP", "4 ATP", "8 ATP", "38 ATP"], "Investice 2 ATP, výdělek 4 ATP. NADH se spotřebuje na redukci pyruvátu na laktát, takže nic dalšího nedá."],
    ["Proč se pyruvát bez kyslíku redukuje na laktát?", ["aby se obnovilo NAD⁺ pro GAP-dehydrogenázu", "protože laktát dává víc ATP", "aby vznikl CO₂", "protože laktát je zásobní látka"], "Bez NAD⁺ by se glykolýza zastavila. Laktátdehydrogenáza NAD⁺ vrátí."],
    ["Co dělá 2,3-bisfosfoglycerát?", ["snižuje afinitu hemoglobinu ke kyslíku", "zvyšuje afinitu hemoglobinu ke kyslíku", "aktivuje pyruvátkinázu v játrech", "je hlavní zdroj ATP v erytrocytu"], "Váže se do deoxyhemoglobinu a pomáhá uvolnit O₂ v tkáních. Roste při hypoxii a ve výšce."],
    ["Které tři kroky glykolýzy jsou nevratné?", ["hexokináza, PFK-1, pyruvátkináza", "aldoláza, enoláza, mutáza", "hexokináza, aldoláza, LDH", "PFK-1, GAP-dehydrogenáza, enoláza"], "Právě ty musí glukoneogeneze obejít jinými enzymy."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> cytosol všech buněk; erytrocyty jen anaerobně (nemají mitochondrie).</li>
<li><b>Dráha:</b> glukóza → (hexokináza/glukokináza, −ATP) glukóza-6-P → fruktóza-6-P → (<b>PFK-1</b>, −ATP) fruktóza-1,6-BP → (aldoláza) GAP + DHAP → (GAP-DH, NADH) 1,3-BPG → (fosfoglycerátkináza, +ATP) 3-PG → 2-PG → (enoláza) PEP → (<b>pyruvátkináza</b>, +ATP) pyruvát.</li>
<li><b>Anaerobně:</b> pyruvát → laktát (LDH), obnova NAD⁺; zisk <b>2 ATP</b>.</li>
<li><b>Aerobně:</b> 2 ATP + 2 NADH = 8 ATP do pyruvátu; celá glukóza <b>38 ATP</b> (1 NADH = 3 ATP).</li>
<li><b>Regulace:</b> 3 nevratné kroky; PFK-1 hlavní (+ AMP, fruktóza-2,6-BP; − ATP, citrát); hexokinázu brzdí glukóza-6-P; pyruvátkinázu ATP, alanin, glukagon. Inzulin zapíná, glukagon vypíná.</li>
<li><b>2,3-BPG:</b> odbočka v erytrocytech (bisfosfoglycerátmutáza); snižuje afinitu Hb k O₂ → snazší uvolnění v tkáních; roste při hypoxii.</li></ol>`,
  cards: [
    ["Glykolýza – kde a kolik ATP?", R`Cytosol. Anaerobně <b>2 ATP</b> (+ laktát), aerobně do pyruvátu 8 ATP, celá glukóza 38 ATP.`, 2],
    ["3 nevratné enzymy glykolýzy", R`Hexokináza (glukokináza), <b>fosfofruktokináza-1</b> (hlavní regulace), pyruvátkináza.`, 1],
    ["Aktivátory a inhibitory PFK-1", R`+ AMP, fruktóza-2,6-bisfosfát (inzulin) · − ATP, citrát.`, 3],
    ["2,3-bisfosfoglycerát", R`Odbočka glykolýzy v erytrocytech; <b>snižuje afinitu Hb k O₂</b> → Hb pustí kyslík v tkáních. Roste při hypoxii, ve výšce, při anémii.`, 3],
    ["Proč vzniká laktát?", R`Aby se obnovilo NAD⁺ (LDH: pyruvát + NADH → laktát + NAD⁺) a glykolýza mohla běžet bez kyslíku.`, 2]
  ]
});

BQ(1, {
  n: 2, kind: "Sacharidy", t: "Oxidační dekarboxylace pyruvátu",
  task: "Oxidační dekarboxylace pyruvátu (kyseliny pyrohroznové) – buněčná lokalizace, význam, energetický zisk, podrobný popis komplexu.",
  idea: R`Pyruvát vstoupí do mitochondrie a <b>pyruvátdehydrogenázový komplex</b> (3 enzymy, 5 kofaktorů) mu utrhne jeden uhlík jako CO₂. Zbytek pověsí na CoA → <b>acetyl-CoA</b> + NADH. Reakce je nevratná: z acetyl-CoA už glukóza nebude.`,
  learn: [
    ["Příběh: celnice na hranici mitochondrie", R`<p>Pyruvát se z cytosolu dostane do <b>matrix mitochondrie</b> přenašečem (symport s H⁺). Hned za hranicí stojí celnice – <b>pyruvátdehydrogenázový komplex (PDH)</b>. Tři úředníci (E1, E2, E3) si předávají pyruvát jako balík a pět pomocníků (kofaktorů) jim drží nářadí.</p>
<p>Celník vybere clo: <b>jeden uhlík odejde jako CO₂</b> (dekarboxylace). Ze zbytku se odeberou vodíky (oxidace) a dvouuhlíkový acetyl se pověsí na ramínko <b>koenzymu A</b>. Vznikne <b>acetyl-CoA</b> – univerzální cihla, která jde do Krebsova cyklu.</p>
<p class="mono">pyruvát + CoA + NAD⁺ → acetyl-CoA + CO₂ + NADH+H⁺</p>
<p>Brána je <b>jednosměrná</b>. Proto živočich neumí z mastných kyselin (které dávají jen acetyl-CoA) udělat glukózu.</p>`],
    ["Tři enzymy a pět kofaktorů", R`<table><tr><th>Enzym</th><th>Kofaktor (vitamín)</th><th>Co dělá</th></tr>
<tr><td><b>E1</b> pyruvátdehydrogenáza</td><td>thiamindifosfát (B1)</td><td>odštěpí CO₂, na TDP zůstane hydroxyethyl</td></tr>
<tr><td><b>E2</b> dihydrolipoyltransacetyláza</td><td>lipoamid, koenzym A (B5)</td><td>převezme acetyl na lipoamid a předá ho na CoA</td></tr>
<tr><td><b>E3</b> dihydrolipoyldehydrogenáza</td><td>FAD (B2), NAD⁺ (B3)</td><td>znovu oxiduje lipoamid; vodíky přes FAD skončí na NADH</td></tr></table>
<p>Pomůcka na kofaktory: „<b>Tenká Lípa Cvičí Fakt Náročně</b>“ = TDP, lipoát, CoA, FAD, NAD⁺. Stejnou sestavu má i α-ketoglutarátdehydrogenáza v Krebsově cyklu.</p>
${KR.chain([["pyruvát (C3)", "E1 + TDP: −CO₂", 0], ["hydroxyethyl-TDP", "E2 + lipoamid", 0], ["acetyl-lipoamid", "E2 + CoA"], ["acetyl-CoA (C2)", "→ Krebsův cyklus", 2]], "Pyruvátdehydrogenázový komplex; E3 pak obnoví lipoamid a vytvoří NADH+H⁺")}`],
    ["Energie, regulace a praxe", R`<p><b>Energie:</b> 1 NADH+H⁺ = 3 ATP. Z jedné glukózy vzniknou 2 pyruváty → <b>6 ATP</b>.</p>
<p><b>Regulace</b> je jako vypínač s fosfátem:</p>
<ul><li><b>Vypnuto</b> = fosforylovaná PDH. PDH-kinázu zapínají produkty: <b>acetyl-CoA, NADH, ATP</b> („už mám dost“). Při hladovění je PDH utlumená, aby se šetřila glukóza.</li>
<li><b>Zapnuto</b> = defosforylace fosfatázou; tu podporuje <b>inzulin</b> a Ca²⁺ (sval při práci), dále ADP a pyruvát.</li></ul>
<p><b>Ve veterinární praxi:</b> nedostatek <b>thiaminu (B1)</b> zastaví E1 → hromadí se pyruvát a laktát, trpí hlavně mozek (žije z glukózy). Příklady: <b>polioencefalomalacie</b> přežvýkavců, deficit B1 u koček krmených syrovými rybami (obsahují thiaminázu), otrava kapradím u koní.</p>`]
  ],
  quiz: [
    ["Kde probíhá oxidační dekarboxylace pyruvátu?", ["v matrix mitochondrie", "v cytosolu", "na vnější membráně mitochondrie", "v peroxisomech"], "Pyruvát musí do mitochondrie; PDH komplex je v matrix."],
    ["Který kofaktor patří k E1 (pyruvátdehydrogenáze)?", ["thiamindifosfát (B1)", "biotin", "pyridoxalfosfát (B6)", "kobalamin (B12)"], "E1 dekarboxyluje pomocí TDP. Proto deficit B1 zastaví celý komplex."],
    ["Kolik ATP dá oxidační dekarboxylace na 1 glukózu?", ["6 ATP", "3 ATP", "2 ATP", "12 ATP"], "2 pyruváty × 1 NADH × 3 ATP = 6 ATP."],
    ["Proč živočichové neumějí glukózu z mastných kyselin se sudým počtem C?", ["reakce PDH je nevratná", "acetyl-CoA nemůže do Krebsova cyklu", "mastné kyseliny nedávají acetyl-CoA", "chybí jim hexokináza"], "Z acetyl-CoA se nedá vrátit na pyruvát, a v Krebsově cyklu se oba jeho uhlíky ztratí jako CO₂."],
    ["Co PDH komplex vypíná?", ["fosforylace PDH-kinázou (acetyl-CoA, NADH, ATP)", "defosforylace po inzulinu", "vysoký poměr ADP/ATP", "vysoká koncentrace pyruvátu"], "Hodně produktů = dost energie → kináza fosforyluje a vypne."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> matrix mitochondrie, aerobně, <b>nevratná</b>.</li>
<li><b>Rovnice:</b> pyruvát + CoA + NAD⁺ → acetyl-CoA + CO₂ + NADH+H⁺.</li>
<li><b>Význam:</b> spojka glykolýzy a Krebsova cyklu; nevratnost → z acetyl-CoA nevznikne glukóza.</li>
<li><b>Komplex:</b> E1 pyruvátdehydrogenáza (TDP/B1) – dekarboxylace; E2 dihydrolipoyltransacetyláza (lipoamid, CoA/B5) – přenos acetylu; E3 dihydrolipoyldehydrogenáza (FAD/B2, NAD⁺/B3) – obnova lipoamidu.</li>
<li><b>Energie:</b> 1 NADH = 3 ATP, na glukózu 6 ATP.</li>
<li><b>Regulace:</b> inhibice produkty (acetyl-CoA, NADH, ATP) → PDH-kináza fosforyluje = vypnuto; fosfatáza (inzulin, Ca²⁺) zapíná.</li>
<li><b>Praxe:</b> deficit B1 → laktát, polioencefalomalacie, kočky na syrových rybách.</li></ol>`,
  cards: [
    ["Rovnice oxidační dekarboxylace pyruvátu", R`pyruvát + CoA + NAD⁺ → acetyl-CoA + CO₂ + NADH+H⁺ (matrix mitochondrie, nevratná)`, 0],
    ["5 kofaktorů PDH komplexu", R`TDP (B1), lipoamid, CoA (B5), FAD (B2), NAD⁺ (B3) – „Tenká Lípa Cvičí Fakt Náročně“.`, 1],
    ["Regulace PDH", R`Vypíná fosforylace (PDH-kináza; ji zapíná acetyl-CoA, NADH, ATP). Zapíná defosforylace (inzulin, Ca²⁺).`, 2],
    ["Deficit thiaminu a PDH", R`E1 nefunguje → pyruvát a laktát rostou; polioencefalomalacie přežvýkavců, kočky na syrových rybách (thiamináza).`, 2]
  ]
});

BQ(1, {
  n: 3, kind: "Sacharidy", t: "Glukoneogeneze z propionátu, laktátu a glycerolu",
  task: "Glukoneogeneze z propionátu, laktátu a glycerolu (metabolická dráha včetně enzymů, označení klíčových míst glukoneogeneze, lokalizace v buňce).",
  idea: R`Játra (a ledviny) pečou glukózu ze zbytků: glykolýza pozpátku, ale tři nevratné kroky se objíždějí <b>čtyřmi vlastními enzymy</b>. Laktát vstupuje přes pyruvát, glycerol přes dihydroxyacetonfosfát a propionát (hlavní zdroj u přežvýkavců) přes sukcinyl-CoA.`,
  learn: [
    ["Příběh: pekárna při hladu", R`<p>Když dojde glykogen, mozek a erytrocyty pořád chtějí glukózu. Játra se promění v <b>pekárnu</b>, která peče glukózu ze „zbytků“: z laktátu ze svalů, z glycerolu z tuků, z některých aminokyselin a u přežvýkavců hlavně z <b>propionátu</b> z bachoru.</p>
<p>Recept je glykolýza pozpátku. Jenže v glykolýze jsou tři <b>jednosměrky</b> (hexokináza, PFK-1, pyruvátkináza). Ty se musí objet čtyřmi objížďkovými enzymy. Pečení stojí energii: na 1 glukózu ze 2 pyruvátů <b>4 ATP + 2 GTP + 2 NADH</b>. Energii pekárně dodává β-oxidace tuků.</p>
<p><b>Kde:</b> játra (~90 %), kůra ledvin (~10 %, víc při acidóze a hladovění). V buňce putuje mezi <b>mitochondrií, cytosolem a ER</b>.</p>`],
    ["Čtyři objížďky (klíčová místa)", R`<table><tr><th>Nevratný krok glykolýzy</th><th>Objížďka v glukoneogenezi</th><th>Kde, co potřebuje</th></tr>
<tr><td>pyruvátkináza</td><td>1. <b>pyruvátkarboxyláza</b>: pyruvát → oxalacetát</td><td>mitochondrie, <b>biotin</b>, ATP; aktivuje ji acetyl-CoA</td></tr>
<tr><td></td><td>2. <b>PEP-karboxykináza</b>: oxalacetát → fosfoenolpyruvát</td><td>GTP; oxalacetát se z mitochondrie převáží jako <b>malát</b></td></tr>
<tr><td>PFK-1</td><td>3. <b>fruktóza-1,6-bisfosfatáza</b></td><td>cytosol; brzdí ji AMP a fruktóza-2,6-BP</td></tr>
<tr><td>hexokináza</td><td>4. <b>glukóza-6-fosfatáza</b></td><td>ER jater a ledvin; <b>sval ji nemá</b>, proto svalový glykogen nedá glukózu do krve</td></tr></table>
${KR.chain([["laktát", "laktátdehydrogenáza"], ["pyruvát", "pyruvátkarboxyláza (biotin, ATP)", 0], ["oxalacetát", "PEP-karboxykináza (GTP)", 0], ["fosfoenolpyruvát", "glykolýza pozpátku"], ["glyceraldehyd-3-P ⇄ DHAP", "← sem vstupuje glycerol"], ["fruktóza-1,6-BP", "fruktóza-1,6-bisfosfatáza", 0], ["fruktóza-6-P → glukóza-6-P", "glukóza-6-fosfatáza (ER)", 0], ["glukóza do krve", "", 1]], "Glukoneogeneze: modré jsou čtyři objížďkové enzymy")}`],
    ["Tři suroviny: laktát, glycerol, propionát", R`<div class="cards">
<div class="card"><h4>Laktát</h4><p>Ze svalů a erytrocytů krví do jater → <b>LDH</b> → pyruvát → dál přes objížďky. Kolečko sval → játra → sval je <b>Coriho cyklus</b> (otázka 9).</p></div>
<div class="card"><h4>Glycerol</h4><p>Z rozkladu tuků (lipolýza). Glycerol → glycerol-3-P (<b>glycerolkináza</b>, ATP – jen v játrech a ledvinách, tuková tkáň ji nemá) → <b>dihydroxyacetonfosfát</b> (glycerol-3-P-dehydrogenáza, NAD⁺) → vstupuje u aldolázy.</p></div>
<div class="card"><h4>Propionát (přežvýkavci)</h4><p>Vzniká v bachoru, je to jejich <b>hlavní zdroj glukózy</b> (přežvýkavci skoro nevstřebávají glukózu ze střeva). Propionát → propionyl-CoA (ATP) → <b>methylmalonyl-CoA</b> (propionyl-CoA-karboxyláza, <b>biotin</b>) → <b>sukcinyl-CoA</b> (methylmalonyl-CoA-mutáza, <b>vitamín B12</b>) → Krebsův cyklus → oxalacetát → PEP.</p></div>
</div>
${KR.chain([["propionát (C3)", "+CoA, ATP"], ["propionyl-CoA", "karboxyláza + biotin, CO₂"], ["methylmalonyl-CoA", "mutáza + vitamín B12", 0], ["sukcinyl-CoA", "Krebsův cyklus"], ["oxalacetát", "PEP-karboxykináza"], ["PEP → … → glukóza", "", 1]], "Propionát vstupuje do glukoneogeneze přes sukcinyl-CoA")}
<p><b>Regulace:</b> zapíná <b>glukagon</b> a <b>kortizol</b> (a acetyl-CoA aktivuje pyruvátkarboxylázu), brzdí <b>inzulin</b>.</p>
<p><b>Pozor:</b> acetyl-CoA do glukózy nejde (PDH je nevratná). <b>Nedostatek kobaltu</b> u přežvýkavců = bachorové mikroby neudělají B12 → vázne přeměna propionátu → hypoglykémie, hubnutí.</p>`]
  ],
  quiz: [
    ["Který enzym glukoneogeneze potřebuje biotin?", ["pyruvátkarboxyláza", "PEP-karboxykináza", "glukóza-6-fosfatáza", "fruktóza-1,6-bisfosfatáza"], "Pyruvátkarboxyláza (mitochondrie) karboxyluje pyruvát na oxalacetát pomocí biotinu a ATP."],
    ["Proč sval neumí dodat glukózu do krve?", ["nemá glukóza-6-fosfatázu", "nemá glykogen", "nemá hexokinázu", "nemá GLUT4"], "Bez glukóza-6-fosfatázy zůstane glukóza-6-P v buňce a sval ji spotřebuje sám."],
    ["Přes který meziprodukt vstupuje propionát do glukoneogeneze?", ["sukcinyl-CoA", "acetyl-CoA", "glycerol-3-fosfát", "pyruvát"], "Propionyl-CoA → methylmalonyl-CoA → sukcinyl-CoA (B12) → Krebsův cyklus → oxalacetát."],
    ["Který vitamín potřebuje methylmalonyl-CoA-mutáza?", ["B12 (kobalamin)", "B1 (thiamin)", "B6 (pyridoxin)", "C"], "Proto nedostatek kobaltu (→ málo B12) u přežvýkavců brzdí glukoneogenezi z propionátu."],
    ["Kde se glycerol fosforyluje glycerolkinázou?", ["v játrech a ledvinách", "v tukové tkáni", "ve svalu", "v erytrocytech"], "Tuková tkáň glycerolkinázu nemá, glycerol z lipolýzy odchází krví do jater."],
    ["Který hormon glukoneogenezi brzdí?", ["inzulin", "glukagon", "kortizol", "adrenalin"], "Inzulin je hormon nasycení – glukózy je dost, výroba se vypne."]
  ],
  exam: R`<ol><li><b>Definice, význam:</b> syntéza glukózy z necukerných zdrojů při hladovění; udržení glykémie (mozek, erytrocyty). U přežvýkavců trvale – hlavní zdroj glukózy.</li>
<li><b>Lokalizace:</b> játra (90 %), ledviny (10 %); mitochondrie + cytosol + ER.</li>
<li><b>Klíčová místa:</b> pyruvátkarboxyláza (mitochondrie, biotin, ATP) → oxalacetát (převoz jako malát) → PEP-karboxykináza (GTP) → … → fruktóza-1,6-bisfosfatáza → glukóza-6-fosfatáza (ER, chybí ve svalu).</li>
<li><b>Laktát:</b> LDH → pyruvát → …; Coriho cyklus.</li>
<li><b>Glycerol:</b> glycerolkináza (játra, ledviny) → glycerol-3-P → DHAP.</li>
<li><b>Propionát:</b> propionyl-CoA → methylmalonyl-CoA (biotin) → sukcinyl-CoA (B12) → Krebsův cyklus → oxalacetát → PEP.</li>
<li><b>Energie a regulace:</b> 4 ATP + 2 GTP + 2 NADH na glukózu; glukagon, kortizol +, inzulin −. Z acetyl-CoA glukóza nevznikne.</li></ol>`,
  cards: [
    ["4 klíčové enzymy glukoneogeneze", R`Pyruvátkarboxyláza (biotin), PEP-karboxykináza (GTP), fruktóza-1,6-bisfosfatáza, glukóza-6-fosfatáza (ER, ne ve svalu).`, 1],
    ["Propionát → glukóza", R`propionyl-CoA → methylmalonyl-CoA (biotin) → <b>sukcinyl-CoA</b> (B12) → Krebs → oxalacetát → PEP → glukóza.`, 2],
    ["Glycerol → glukóza", R`Glycerolkináza (jen játra a ledviny) → glycerol-3-P → DHAP → glukoneogeneze.`, 2],
    ["Kobalt a přežvýkavci", R`Málo Co → mikroby neudělají B12 → vázne methylmalonyl-CoA-mutáza → propionát se nepřemění na glukózu.`, 2]
  ]
});

})();
