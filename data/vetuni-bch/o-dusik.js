/* I. část – obecná biochemie: xenobiotika, kofaktory a aminokyseliny (otázky 33–45). */
(function () {
const R = String.raw;

BQ(1, {
  n: 33, kind: "Xenobiotika", t: "Metabolismus xenobiotik, konjugační reakce",
  task: "Metabolismus xenobiotik (fáze, lokalizace, význam). Konjugační reakce.",
  idea: R`Xenobiotika jsou cizí látky rozpustné v tucích. Játra je zpracují ve dvou krocích: <b>fáze I</b> (hlavně <b>cytochrom P450</b>) připíchne „madlo“ (–OH), <b>fáze II</b> (konjugace) k madlu přiváže velký ve vodě rozpustný „kufr“ (glukuronát, sulfát, glutathion…). Pak odejdou žlučí nebo močí.`,
  learn: [
    ["Příběh: celnice s madlem a kufrem", R`<p>Xenobiotikum (lék, pesticid, toxin, polutant) je nezvaný host rozpustný v tucích. Samo by se usadilo v membránách a nikdy neodešlo. Játra mají dvoustupňovou celnici, jejímž cílem je <b>zvýšit polaritu</b> a umožnit vyloučení:</p>
${KR.chain([["lipofilní xenobiotikum", "FÁZE I: P450 (oxidace), redukce, hydrolýza", 0], ["metabolit s –OH, –NH₂, –COOH", "FÁZE II: transferáza + aktivovaný dárce", 0], ["polární konjugát", "FÁZE III: ABC transportéry (P-gp, MRP)"], ["žluč / moč", "", 1]], "Biotransformace xenobiotik")}
<p><b>Kde:</b> hlavně <b>játra</b> (hladké ER, cytosol), dále ledviny, plíce, střevo, kůže.</p>
<p><b>Fáze I</b> – cytochrom P450 (monooxygenáza): <span class="mono">RH + O₂ + NADPH+H⁺ → ROH + H₂O + NADP⁺</span>. P450 se dá <b>indukovat</b> (fenobarbital) i <b>inhibovat</b> → lékové interakce.</p>`],
    ["Konjugační reakce (fáze II)", R`<table><tr><th>Konjugace</th><th>Aktivovaný dárce</th><th>Enzym</th><th>Příklad</th></tr>
<tr><td><b>glukuronidace</b> (nejčastější)</td><td>UDP-glukuronát</td><td>UDP-glukuronosyltransferáza</td><td>bilirubin, steroidy, léky</td></tr>
<tr><td><b>sulfatace</b></td><td>PAPS</td><td>sulfotransferáza</td><td>fenoly, steroidy</td></tr>
<tr><td><b>glutathion</b></td><td>glutathion (GSH)</td><td>glutathion-S-transferáza</td><td>reaktivní elektrofily → merkapturové kyseliny</td></tr>
<tr><td><b>acetylace</b></td><td>acetyl-CoA</td><td>N-acetyltransferáza</td><td>sulfonamidy, aromatické aminy</td></tr>
<tr><td><b>methylace</b></td><td>S-adenosylmethionin</td><td>methyltransferázy</td><td>katecholaminy</td></tr>
<tr><td><b>aminokyseliny</b></td><td>glycin, taurin</td><td>acyltransferázy</td><td>benzoová + glycin → hippurová</td></tr></table>
<p><b>Výsledek</b> bývá inaktivace, ale může to být i <b>aktivace</b> (proléčivo) nebo vznik <b>toxického metabolitu</b> (paracetamol → NAPQI, když dojde glutathion).</p>
<p><b>Druhové rozdíly:</b> <b>kočka</b> – slabá glukuronidace (paracetamol, aspirin, fenoly); <b>pes</b> – neacetyluje; <b>prase</b> – slabá sulfatace. <b>Kolie s mutací MDR1</b> mají nefunkční P-glykoprotein → citlivé na ivermektin.</p>`]
  ],
  quiz: [
    ["Hlavní enzym fáze I biotransformace je:", ["cytochrom P450", "glutathion-S-transferáza", "UDP-glukuronosyltransferáza", "sulfotransferáza"], "Monooxygenáza v hladkém ER jater."],
    ["Aktivovaný sulfát pro sulfataci je:", ["PAPS", "SAM", "UDP-sulfát", "acetyl-CoA"], "3'-fosfoadenosin-5'-fosfosulfát."],
    ["Která konjugace je u koček slabá?", ["glukuronidace", "sulfatace", "acetylace", "konjugace s glutathionem"], "Proto toxicita paracetamolu."],
    ["Proč jsou kolie s mutací MDR1 citlivé na ivermektin?", ["nefunkční P-glykoprotein nevypumpuje lék z mozku", "nemají P450", "chybí jim glukuronidace", "mají nadbytek GABA receptorů"], "P-gp je součást fáze III a hematoencefalické bariéry."],
    ["Cílem biotransformace je:", ["zvýšit polaritu a umožnit vyloučení", "zvýšit lipofilitu", "uložit látku do tuku", "vždy aktivovat látku"], "Někdy ale vznikne toxický metabolit."]
  ],
  exam: R`<ol><li><b>Xenobiotika:</b> cizorodé, většinou lipofilní látky (léky, pesticidy, toxiny).</li>
<li><b>Lokalizace:</b> játra (hladké ER, cytosol), ledviny, plíce, střevo.</li>
<li><b>Fáze I:</b> oxidace (P450: RH + O₂ + NADPH → ROH), redukce, hydrolýza → funkční skupina; indukce/inhibice P450.</li>
<li><b>Fáze II (konjugace):</b> glukuronidace (UDP-GlcA), sulfatace (PAPS), glutathion (GST → merkapturové kys.), acetylace (acetyl-CoA), methylace (SAM), Gly/Tau (hippurová kys.).</li>
<li><b>Fáze III:</b> ABC transportéry (P-gp, MRP) → žluč, moč.</li>
<li><b>Význam a druhové rozdíly:</b> detoxikace/aktivace; kočka glukuronidace, pes acetylace, prase sulfatace; MDR1 kolie.</li></ol>`,
  cards: [
    ["Konjugační reakce a dárci", R`Glukuronidace (UDP-GlcA), sulfatace (PAPS), glutathion, acetylace (acetyl-CoA), methylace (SAM), Gly/Tau.`, 1],
    ["Druhové rozdíly v biotransformaci", R`Kočka – slabá glukuronidace; pes – neacetyluje; prase – slabá sulfatace; kolie MDR1 – ivermektin.`, 1]
  ]
});

BQ(1, {
  n: 34, kind: "Xenobiotika", t: "Cytochromy",
  task: "Cytochromy (typy, lokalizace, funkce, zapojení do metabolických drah).",
  idea: R`Cytochromy jsou <b>hemoproteiny, které přenášejí elektrony</b> změnou Fe³⁺ ⇄ Fe²⁺ (po jednom). <b>b, c₁, c, a+a₃</b> běží štafetu dýchacího řetězce; <b>b₅</b> pomáhá v ER a v erytrocytech (methemoglobinreduktáza); <b>P450</b> hydroxyluje léky, steroidy, žlučové kyseliny a vitamín D.`,
  learn: [
    ["Příběh: horký brambor", R`<p>Hemoglobin kyslík jen <b>nese</b> a jeho železo musí zůstat Fe²⁺. Cytochromy si naopak elektron <b>přehazují jako horký brambor</b>: Fe³⁺ + e⁻ ⇄ Fe²⁺. Typy se liší hemem: <b>a, b, c</b> a <b>P450</b>.</p>
<table><tr><th>Cytochrom</th><th>Kde</th><th>Funkce</th></tr>
<tr><td><b>b + c₁</b></td><td>komplex III, vnitřní membrána mitochondrie</td><td>dýchací řetězec</td></tr>
<tr><td><b>c</b></td><td>mezimembránový prostor (malý, rozpustný)</td><td>nese e⁻ z komplexu III na IV; v cytosolu <b>spustí apoptózu</b></td></tr>
<tr><td><b>a + a₃</b> (+ Cu)</td><td>komplex IV – cytochrom-c-oxidáza</td><td>e⁻ na O₂ → H₂O; blokuje <b>kyanid, CO, H₂S</b></td></tr>
<tr><td><b>b₅</b></td><td>ER; erytrocyty</td><td>desaturace MK, pomocník P450; <b>methemoglobinreduktáza</b> (Fe³⁺ → Fe²⁺ v Hb)</td></tr>
<tr><td><b>P450</b> (CYP)</td><td>hladké ER jater, mitochondrie nadledvin</td><td>monooxygenázy (viz dál)</td></tr></table>`],
    ["Cytochrom P450", R`<p class="mono">RH + O₂ + NADPH+H⁺ → ROH + H₂O + NADP⁺</p>
<p>Jméno podle absorpčního maxima <b>450 nm</b> v komplexu s CO. Zapojení:</p>
<ul><li><b>fáze I</b> detoxikace xenobiotik (otázka 33)</li>
<li><b>steroidní hormony</b>: odštěpení postranního řetězce cholesterolu (→ pregnenolon), hydroxylace v nadledvinách</li>
<li><b>žlučové kyseliny</b>: 7α-hydroxyláza</li>
<li><b>vitamín D</b>: 25-hydroxyláza (játra), 1α-hydroxyláza (ledviny)</li></ul>
<p>Hem cytochromů se rozkládá stejně jako hem hemoglobinu (→ biliverdin → bilirubin).</p>`]
  ],
  quiz: [
    ["Co mají cytochromy společné?", ["hem, ve kterém se železo střídá Fe³⁺ ⇄ Fe²⁺", "měď jako jediný kov", "flavin", "Fe-S klastry bez hemu"], "Přenášejí po jednom elektronu."],
    ["Který cytochrom spouští apoptózu, když se dostane do cytosolu?", ["cytochrom c", "cytochrom P450", "cytochrom b₅", "cytochrom a₃"], "Váže se na Apaf-1 → kaspázy."],
    ["Který cytochrom je součástí methemoglobinreduktázy?", ["b₅", "c", "P450", "a₃"], "Vrací Fe³⁺ methemoglobinu na Fe²⁺."],
    ["P450 NEkatalyzuje:", ["přenos elektronů na kyslík za vzniku vody v komplexu IV", "hydroxylaci léků", "7α-hydroxylaci cholesterolu", "25-hydroxylaci vitamínu D"], "To dělá cytochrom-c-oxidáza (a + a₃)."]
  ],
  exam: R`<ol><li><b>Definice:</b> hemoproteiny přenášející e⁻ (Fe³⁺ ⇄ Fe²⁺); typy a, b, c, P450.</li>
<li><b>Mitochondriální:</b> b + c₁ (komplex III), c (mezimembránový prostor; apoptóza), a + a₃ (komplex IV, O₂ → H₂O; CN⁻, CO, H₂S).</li>
<li><b>b₅:</b> ER (desaturace MK), erytrocyty (methemoglobinreduktáza).</li>
<li><b>P450:</b> ER jater, mitochondrie nadledvin; RH + O₂ + NADPH → ROH; xenobiotika, steroidy, žlučové kys., vitamín D.</li>
<li>Rozklad hemu → bilirubin.</li></ol>`,
  cards: [
    ["Funkce cytochromu P450", R`Fáze I xenobiotik, syntéza steroidů, 7α-hydroxyláza (žlučové kys.), hydroxylace vitamínu D.`, 1],
    ["Cytochromy dýchacího řetězce", R`b + c₁ (III), c (mezi III a IV), a + a₃ s Cu (IV, cytochrom-c-oxidáza).`, 0]
  ]
});

BQ(1, {
  n: 35, kind: "Xenobiotika", t: "Tetrahydrofolát (THF) a tetrahydrobiopterin (BH4)",
  task: "Tetrahydrofolát (THF), tetrahydrobiopterin (BH4) – vznik, funkce, zapojení do metabolismu.",
  idea: R`<b>THF</b> (z kyseliny listové) je kurýr <b>jednouhlíkatých</b> zbytků pro puriny, thymidylát a methionin – bez něj se zastaví výroba DNA (megaloblastická anémie). <b>BH4</b> (z GTP) je kofaktor <b>hydroxyláz aromatických aminokyselin</b> (Phe → Tyr, Tyr → DOPA, Trp → 5-OH-Trp) a NO-syntázy.`,
  learn: [
    ["THF: kurýr jednouhlíkatých balíčků", R`<p><b>THF</b> je aktivní forma <b>kyseliny listové</b> (folát, B9) = pteridin + p-aminobenzoová kyselina + glutamát. Savci si folát vyrobit neumí. Folát → DHF → THF (<b>dihydrofolátreduktáza</b>, NADPH).</p>
<p>THF nosí na dusících N5 a N10 jednouhlíkaté balíčky (methyl, methylen, formyl…) tam, kde se staví DNA:</p>
<ul><li>serin + THF → glycin + <b>N⁵,N¹⁰-methylen-THF</b> (hlavní zdroj balíčků)</li>
<li><b>thymidylát:</b> dUMP + methylen-THF → dTMP (thymidylátsyntáza) → DNA</li>
<li><b>puriny:</b> formyl-THF dodá uhlíky C2 a C8</li>
<li><b>methionin:</b> homocystein + N⁵-methyl-THF → methionin (methioninsyntáza, <b>B12</b>) → SAM</li>
<li>rozklad histidinu (FIGLU) a tryptofanu</li></ul>
<p><b>Deficit:</b> <b>megaloblastická anémie</b> (krvetvorba se dělí nejrychleji), vývojové vady plodu. <b>Léky:</b> sulfonamidy brání bakteriím vyrobit folát; trimethoprim a methotrexát blokují dihydrofolátreduktázu.</p>`],
    ["BH4: pomocník hydroxyláz", R`<p><b>BH4</b> vzniká v těle z <b>GTP</b> (není to vitamín). Je kofaktor monooxygenáz, které s O₂ hydroxylují aromatický kruh:</p>
${KR.chain([["fenylalanin", "fenylalaninhydroxyláza + BH4 (játra)", 0], ["tyrosin", "tyrosinhydroxyláza + BH4", 0], ["DOPA → dopamin → noradrenalin → adrenalin", "", 1]], "BH4 v syntéze katecholaminů")}
<ul><li>tryptofan → 5-hydroxytryptofan (tryptofanhydroxyláza + BH4) → <b>serotonin</b>, melatonin</li>
<li><b>NO-syntáza:</b> arginin → NO + citrulin</li></ul>
<p>Po reakci vznikne dihydrobiopterin; zpět ho dobije <b>dihydropteridinreduktáza</b> (NADH).</p>
<p><b>Porucha:</b> <b>fenylketonurie</b> (chybí fenylalaninhydroxyláza nebo BH4) → hromadí se fenylalanin → poškození mozku.</p>`]
  ],
  quiz: [
    ["Z čeho vzniká THF?", ["z kyseliny listové (folátu)", "z GTP", "z kobalaminu", "z riboflavinu"], "Dihydrofolátreduktáza, NADPH."],
    ["Co přenáší THF?", ["jednouhlíkaté zbytky", "aminoskupiny", "acylové zbytky", "elektrony v dýchacím řetězci"], "Methyl, methylen, formyl, formimino."],
    ["Který enzym blokuje trimethoprim?", ["dihydrofolátreduktázu", "thymidylátsyntázu", "fenylalaninhydroxylázu", "methioninsyntázu"], "Bakteriální DHFR."],
    ["Kofaktorem které reakce je BH4?", ["fenylalanin → tyrosin", "homocystein → methionin", "dUMP → dTMP", "serin → glycin"], "Hydroxylázy aromatických AK a NO-syntáza."],
    ["Z čeho se v těle tvoří BH4?", ["z GTP", "z folátu", "z tryptofanu", "z cholesterolu"], "Není to vitamín."]
  ],
  exam: R`<ol><li><b>THF:</b> z folátu (B9; pteridin + PABA + Glu) dihydrofolátreduktázou (NADPH); savci folát nesyntetizují.</li>
<li><b>Funkce THF:</b> přenos C1 na N5/N10; Ser → Gly + methylen-THF; dTMP (thymidylátsyntáza); puriny (C2, C8); methionin (methyl-THF + B12); rozklad His.</li>
<li>Deficit → megaloblastická anémie; sulfonamidy, trimethoprim, methotrexát.</li>
<li><b>BH4:</b> z GTP; kofaktor fenylalanin-, tyrosin-, tryptofanhydroxylázy a NO-syntázy; regenerace dihydropteridinreduktázou (NADH).</li>
<li>Porucha → fenylketonurie.</li></ol>`,
  cards: [
    ["THF – kde je potřeba", R`Thymidylát (DNA), puriny, methionin (s B12), Ser ⇄ Gly. Deficit → megaloblastická anémie.`, 0],
    ["BH4 – kde je potřeba", R`Phe → Tyr, Tyr → DOPA, Trp → 5-OH-Trp, NO-syntáza. Vzniká z GTP.`, 1]
  ]
});

BQ(1, {
  n: 36, kind: "Aminokyseliny", t: "Obecné reakce aminokyselin",
  task: "Obecné reakce aminokyselin (transaminace, deaminace, dekarboxylace – princip, enzymy, příklady).",
  idea: R`Aminokyselina má „klobouk“ (NH₂) a „batoh“ (COOH). Klobouk se dá <b>předat</b> jiné kyselině (<b>transaminace</b>, PLP) nebo <b>zahodit jako NH₃</b> (<b>deaminace</b>); batoh se dá zahodit jako CO₂ (<b>dekarboxylace</b>) → vznikne <b>biogenní amin</b>.`,
  learn: [
    ["Transaminace a deaminace", R`<p><b>1. Transaminace</b> – přenos NH₂ z aminokyseliny na 2-oxokyselinu, nejčastěji na <b>2-oxoglutarát → glutamát</b>. Enzymy aminotransferázy, koenzym <b>pyridoxalfosfát (B6)</b>, vratné.</p>
<ul><li><b>ALT:</b> alanin + 2-oxoglutarát ⇄ pyruvát + glutamát</li><li><b>AST:</b> aspartát + 2-oxoglutarát ⇄ oxalacetát + glutamát</li></ul>
<p><b>2. Deaminace</b> – uvolní se NH₃:</p>
<ul><li><b>oxidativní:</b> glutamát + NAD⁺ → 2-oxoglutarát + NH₃ + NADH (<b>glutamátdehydrogenáza</b>, mitochondrie jater)</li>
<li><b>hydrolytická</b> (amidy): glutamin → glutamát + NH₃ (glutamináza); asparagin → aspartát (asparagináza)</li>
<li><b>dehydratační</b> (PLP): serin → pyruvát + NH₃; threonin → 2-oxobutyrát</li>
<li><b>desaturační:</b> histidin → urokanát + NH₃ (histidáza)</li></ul>
${KR.chain([["aminokyselina + 2-oxoglutarát", "aminotransferáza (PLP)", 0], ["2-oxokyselina + GLUTAMÁT", "glutamátdehydrogenáza, NAD⁺", 0], ["2-oxoglutarát + NH₃", "→ močovinový cyklus", 1]], "Transdeaminace = hlavní cesta dusíku do močoviny")}`],
    ["Dekarboxylace", R`<p><b>3. Dekarboxylace</b> – odstranění CO₂ (dekarboxylázy = lyázy, koenzym <b>PLP</b>) → <b>biogenní amin</b>, malý poslíček s velkou mocí:</p>
<table><tr><th>Aminokyselina</th><th>Amin</th></tr>
<tr><td>histidin</td><td>histamin</td></tr><tr><td>glutamát</td><td>GABA</td></tr><tr><td>DOPA</td><td>dopamin</td></tr>
<tr><td>5-hydroxytryptofan</td><td>serotonin</td></tr><tr><td>serin</td><td>ethanolamin</td></tr>
<tr><td>ornitin / lysin</td><td>putrescin / kadaverin</td></tr></table>
<p><b>Praxe:</b> ALT a AST v séru = únik z poškozených buněk (játra, sval) – otázka 91.</p>`]
  ],
  quiz: [
    ["Koenzym aminotransferáz je:", ["pyridoxalfosfát (B6)", "thiamindifosfát", "biotin", "NAD⁺"], "PLP je i u dekarboxyláz."],
    ["Transdeaminace je kombinace:", ["transaminace a oxidativní deaminace glutamátu", "dekarboxylace a deaminace", "hydrolytické a dehydratační deaminace", "transaminace a dekarboxylace"], "Hlavní cesta dusíku do močoviny."],
    ["Co katalyzuje AST?", ["aspartát + 2-oxoglutarát ⇄ oxalacetát + glutamát", "alanin + 2-oxoglutarát ⇄ pyruvát + glutamát", "glutamát → GABA", "glutamin → glutamát + NH₃"], "Aspartátaminotransferáza."],
    ["Dekarboxylací histidinu vzniká:", ["histamin", "urokanát", "GABA", "histidinol"], "Biogenní amin."]
  ],
  exam: R`<ol><li><b>Transaminace:</b> AK + 2-oxoglutarát ⇄ 2-oxokyselina + Glu; aminotransferázy (ALT, AST), PLP, vratné.</li>
<li><b>Deaminace:</b> oxidativní (GDH: Glu → 2-OG + NH₃ + NADH), hydrolytická (glutamináza, asparagináza), dehydratační (Ser → pyruvát), desaturační (His → urokanát). Transdeaminace → močovina.</li>
<li><b>Dekarboxylace:</b> dekarboxylázy (PLP) → biogenní aminy: His → histamin, Glu → GABA, DOPA → dopamin, 5-OH-Trp → serotonin.</li></ol>`,
  cards: [
    ["Typy deaminace", R`Oxidativní (GDH), hydrolytická (glutamináza), dehydratační (Ser, Thr), desaturační (His → urokanát).`, 0],
    ["ALT a AST – reakce", R`ALT: Ala + 2-OG ⇄ pyruvát + Glu. AST: Asp + 2-OG ⇄ OAA + Glu. Obě PLP.`, 0]
  ]
});

BQ(1, {
  n: 37, kind: "Aminokyseliny", t: "Vznik amoniaku v buňce, transport a eliminace",
  task: "Vznik amoniaku v buňce (uveďte alespoň 5 reakcí), transport a eliminace amoniaku z organismu.",
  idea: R`NH₃ je toxický odpad (nejvíc vadí mozku), takže se nesmí vozit volně – jen v „zavazadlech“: <b>glutamin</b> z tkání a <b>alanin</b> ze svalu. Likvidace: savci <b>močovina</b> (ureotelní), ptáci a plazi <b>kyselina močová</b> (urikotelní), ryby přímo <b>NH₃</b> žábrami (amonotelní).`,
  learn: [
    ["Odkud se NH₃ bere (napiš aspoň 5)", R`<ol><li><b>oxidativní deaminace glutamátu</b> (glutamátdehydrogenáza) – hlavní zdroj</li>
<li>glutamin → glutamát + NH₃ (<b>glutamináza</b>; ledviny, játra, střevo)</li>
<li>asparagin → aspartát + NH₃ (asparagináza)</li>
<li>serin, threonin (dehydratázy), histidin (histidáza)</li>
<li>rozklad <b>biogenních aminů</b> monoaminooxidázou (amin → aldehyd + NH₃)</li>
<li>rozklad <b>purinů</b> (AMP-deamináza, adenosindeamináza) a pyrimidinů</li>
<li>glukosamin-6-P → fruktóza-6-P + NH₃</li>
<li><b>bakterie</b> ve střevě a v bachoru (ureáza, rozklad AK) → portální krví do jater</li></ol>
<p><b>Proč je NH₃ toxický:</b> v mozku se váže na 2-oxoglutarát (→ glutamát → glutamin) → vysává Krebsův cyklus; astrocyty plné glutaminu osmoticky otékají; mění se neurotransmise (glutamát, GABA). Viz otázka 92.</p>`],
    ["Transport a eliminace", R`<p><b>Transport</b> (volný NH₃ je v krvi jen ve stopách, většina jako NH₄⁺):</p>
<ul><li><b>glutamin:</b> glutamát + NH₃ + ATP → glutamin (<b>glutaminsyntetáza</b>); netoxický, hlavní přenašeč z tkání (mozek) do jater a ledvin</li>
<li><b>alanin:</b> ze svalu do jater (glukózo-alaninový cyklus, otázka 9)</li></ul>
<table><tr><th>Typ</th><th>Kdo</th><th>Konečný produkt</th></tr>
<tr><td><b>ureotelní</b></td><td>savci (obojživelníci)</td><td>močovina (játra, močovinový cyklus) → moč</td></tr>
<tr><td><b>urikotelní</b></td><td>ptáci, plazi</td><td>kyselina močová (šetří vodu)</td></tr>
<tr><td><b>amonotelní</b></td><td>ryby, vodní bezobratlí</td><td>NH₃ přímo žábrami</td></tr></table>
<p>Ledviny navíc pouštějí <b>NH₄⁺ do moči</b> (glutamináza) – při acidóze víc, je to součást acidobazické regulace.</p>
<p><b>Praxe:</b> hyperamonémie při selhání jater nebo <b>portosystémovém zkratu</b> u psů → jaterní encefalopatie.</p>`]
  ],
  quiz: [
    ["Hlavní zdroj NH₃ v buňce je:", ["oxidativní deaminace glutamátu", "rozklad purinů", "monoaminooxidáza", "glukosamin-6-P"], "Glutamátdehydrogenáza v mitochondrii."],
    ["Hlavní netoxický přenašeč NH₃ z mozku je:", ["glutamin", "močovina", "kyselina močová", "glycin"], "Glutaminsyntetáza v astrocytech."],
    ["Ptáci vylučují dusík hlavně jako:", ["kyselinu močovou", "močovinu", "amoniak", "kreatinin"], "Urikotelní – šetří vodu."],
    ["Ryby vylučují dusík hlavně jako:", ["amoniak žábrami", "močovinu ledvinami", "kyselinu močovou", "alantoin"], "Amonotelní."],
    ["Co u psa způsobí jaterní encefalopatii?", ["hyperamonémie při portosystémovém zkratu", "hyperglykémie", "hyperkalémie", "nadbytek močoviny"], "Krev z portální žíly obejde játra."]
  ],
  exam: R`<ol><li><b>Vznik (5+):</b> oxidativní deaminace Glu (GDH); glutamináza; asparagináza; dehydratace Ser/Thr; histidáza; MAO (aminy); rozklad purinů/pyrimidinů; bakterie GIT (ureáza).</li>
<li><b>Toxicita:</b> mozek – spotřeba 2-OG, edém astrocytů (glutamin).</li>
<li><b>Transport:</b> glutamin (glutaminsyntetáza), alanin (glukózo-alaninový cyklus); NH₄⁺.</li>
<li><b>Eliminace:</b> ureotelní (močovina, játra), urikotelní (kys. močová, ptáci, plazi), amonotelní (NH₃, ryby); ledviny NH₄⁺ (ABR).</li>
<li><b>Praxe:</b> portosystémový zkrat, selhání jater → hyperamonémie.</li></ol>`,
  cards: [
    ["Transport NH₃ v krvi", R`Glutamin (z tkání, mozku) a alanin (ze svalu); volný NH₃ jen stopově (NH₄⁺).`, 1],
    ["Ureo-, uriko-, amonotelní", R`Savci – močovina; ptáci, plazi – kyselina močová; ryby – NH₃ žábrami.`, 1]
  ]
});

BQ(1, {
  n: 38, kind: "Aminokyseliny", t: "Biogenní aminy",
  task: "Biogenní aminy (vznik, příklady, význam, degradace).",
  idea: R`Biogenní amin je aminokyselina, která odhodila batoh (<b>dekarboxylace</b>, PLP), a stal se z ní mocný poslíček – hormon nebo neurotransmiter: <b>histamin, dopamin, noradrenalin, adrenalin, serotonin, GABA</b>. Mocné je třeba hlídat, proto je rychle odklidí <b>MAO a COMT</b>.`,
  learn: [
    ["Přehled", R`<table><tr><th>Aminokyselina</th><th>Amin</th><th>Význam</th></tr>
<tr><td>histidin</td><td><b>histamin</b></td><td>zánět, alergie (vazodilatace, propustnost cév), HCl v žaludku, neurotransmiter</td></tr>
<tr><td>tyrosin (přes DOPA)</td><td><b>dopamin → noradrenalin → adrenalin</b></td><td>katecholaminy: neurotransmitery, hormony dřeně nadledvin</td></tr>
<tr><td>tryptofan (přes 5-OH-Trp)</td><td><b>serotonin → melatonin</b></td><td>nálada, motilita střeva, vazokonstrikce; melatonin – denní rytmus</td></tr>
<tr><td>glutamát</td><td><b>GABA</b></td><td>hlavní inhibiční neurotransmiter mozku</td></tr>
<tr><td>serin</td><td>ethanolamin (→ cholin)</td><td>fosfolipidy, acetylcholin</td></tr>
<tr><td>aspartát</td><td>β-alanin</td><td>koenzym A, karnosin</td></tr>
<tr><td>cystein</td><td>cysteamin; taurin</td><td>koenzym A; konjugace žlučových kyselin</td></tr>
<tr><td>ornitin, lysin</td><td>putrescin (→ spermidin, spermin), kadaverin</td><td>polyaminy pro růst buněk; zápach hnijícího masa</td></tr></table>`],
    ["Degradace", R`<ul><li><b>MAO</b> (monoaminooxidáza, FAD, vnější membrána mitochondrií): amin + O₂ → aldehyd + NH₃ + H₂O₂ → kyselina.</li>
<li>U katecholaminů i <b>COMT</b> (katechol-O-methyltransferáza, SAM).</li>
<li>Histamin: diaminooxidáza, methylace (SAM).</li></ul>
<p><b>Produkty v moči:</b> kyselina vanilmandlová (adrenalin, noradrenalin), homovanilová (dopamin), 5-hydroxyindoloctová (serotonin) – měří se např. u feochromocytomu.</p>
<p><b>Praxe:</b> biogenní aminy (histamin, kadaverin) v rybách a mase jsou ukazatel kažení; histaminová otrava z tuňáků.</p>`]
  ],
  quiz: [
    ["Biogenní aminy vznikají:", ["dekarboxylací aminokyselin", "transaminací", "oxidativní deaminací", "methylací"], "Dekarboxylázy s PLP."],
    ["GABA vzniká z:", ["glutamátu", "glycinu", "glutaminu", "aspartátu"], "Glutamátdekarboxyláza (PLP)."],
    ["Který enzym odbourává katecholaminy kromě MAO?", ["COMT", "diaminooxidáza", "acetylcholinesteráza", "argináza"], "Methylace pomocí SAM."],
    ["Kyselina vanilmandlová v moči je metabolit:", ["adrenalinu a noradrenalinu", "serotoninu", "histaminu", "dopaminu"], "Dopamin → kyselina homovanilová."]
  ],
  exam: R`<ol><li><b>Vznik:</b> dekarboxylace AK (dekarboxylázy, PLP).</li>
<li><b>Příklady:</b> His → histamin; Tyr → DOPA → dopamin → noradrenalin → adrenalin; Trp → 5-OH-Trp → serotonin → melatonin; Glu → GABA; Ser → ethanolamin; Cys → taurin, cysteamin; ornitin → putrescin; Lys → kadaverin.</li>
<li><b>Význam:</b> neurotransmitery, hormony, zánět, polyaminy.</li>
<li><b>Degradace:</b> MAO (FAD), COMT (SAM), diaminooxidáza; v moči VMA, HVA, 5-HIAA.</li></ol>`,
  cards: [
    ["Odbourání biogenních aminů", R`MAO (FAD), COMT (SAM, katecholaminy), diaminooxidáza (histamin). V moči VMA, HVA, 5-HIAA.`, 1],
    ["Aminy z aromatických AK", R`Tyr → dopamin, noradrenalin, adrenalin; Trp → serotonin, melatonin; His → histamin.`, 0]
  ]
});

BQ(1, {
  n: 39, kind: "Aminokyseliny", t: "Ureosyntetický (močovinový) cyklus",
  task: "Ureosyntetický (močovinový) cyklus (lokalizace, popis dráhy, význam, regulace).",
  idea: R`Továrna na likvidaci NH₃ v játrech: dva dusíky (z <b>NH₃</b> a z <b>aspartátu</b>) a uhlík z CO₂ se zabalí do neškodné <b>močoviny</b>. <b>Ornitin</b> je vratný vozík. Začátek v mitochondrii (karbamoylfosfátsyntetáza I, aktivuje <b>N-acetylglutamát</b>), konec v cytosolu (<b>argináza</b>).`,
  learn: [
    ["Příběh: továrna na odpad", R`<p>Játra mají továrnu, kde se jedovatý NH₃ zabalí do <b>močoviny</b> – netoxické, ve vodě rozpustné, odchází ledvinami. Vratný vozík <b>ornitin</b> jezdí dokola: naloží se, cestou nabere náklad a na konci vyklopí močovinu.</p>
${KR.cycle([["ornitin", "+ karbamoylfosfát (OTC)", 2], ["citrulin", "do cytosolu; + aspartát, ATP"], ["argininosukcinát", "lyáza → fumarát"], ["arginin", "argináza → MOČOVINA"]], "játra", "Močovinový cyklus")}
<ol><li>NH₃ + CO₂ + 2 ATP → <b>karbamoylfosfát</b> (<b>karbamoylfosfátsyntetáza I</b>, mitochondrie; aktivuje ji <b>N-acetylglutamát</b>; regulační krok)</li>
<li>karbamoylfosfát + ornitin → <b>citrulin</b> (ornitintranskarbamoyláza, mitochondrie); citrulin do cytosolu</li>
<li>citrulin + <b>aspartát</b> + ATP → argininosukcinát + AMP + PPi (argininosukcinátsyntetáza)</li>
<li>argininosukcinát → <b>arginin + fumarát</b> (argininosukcinátlyáza)</li>
<li>arginin + H₂O → <b>močovina + ornitin</b> (<b>argináza</b>); ornitin zpět do mitochondrie</li></ol>`],
    ["Bilance, propojení, praxe", R`<p><b>Bilance:</b> NH₃ + CO₂ + aspartát + 3 ATP → močovina + fumarát (4 makroergní vazby).</p>
<p><b>Propojení s Krebsovým cyklem</b> („Krebsovo kolo na kole“): fumarát → malát → oxalacetát → (transaminace) zpět aspartát.</p>
<p><b>Regulace:</b> N-acetylglutamát (vzniká z glutamátu a acetyl-CoA, víc po bílkovinném jídle); množství enzymů roste při vysokobílkovinné stravě a při hladovění (rozklad svalových bílkovin).</p>
<p><b>Praxe:</b></p>
<ul><li><b>Kočka</b> si neumí vyrobit dost argininu → po jídle bez argininu se cyklus zastaví a během hodin má <b>hyperamonémii</b>.</li>
<li>Močovina v séru: <b>vysoká</b> při selhání ledvin (azotémie), <b>nízká</b> při selhání jater nebo portosystémovém zkratu.</li>
<li>U <b>přežvýkavců</b> se část močoviny vrací slinami do bachoru jako zdroj dusíku pro mikroby (otázka 114).</li></ul>`]
  ],
  quiz: [
    ["Který enzym je regulační v močovinovém cyklu?", ["karbamoylfosfátsyntetáza I", "argináza", "ornitintranskarbamoyláza", "argininosukcinátlyáza"], "Aktivuje ji N-acetylglutamát."],
    ["Odkud pochází druhý dusík močoviny?", ["z aspartátu", "z glutaminu", "z ornitinu", "z argininu přímo z potravy"], "Přes argininosukcinát."],
    ["Které kroky probíhají v mitochondrii?", ["tvorba karbamoylfosfátu a citrulinu", "tvorba argininosukcinátu", "štěpení argininu", "všechny"], "Zbytek je v cytosolu."],
    ["Proč kočka na krmivu bez argininu rychle dostane hyperamonémii?", ["nemá dost ornitinu/argininu pro běh cyklu", "nemá argináznu", "nemá karbamoylfosfátsyntetázu", "vylučuje kyselinu močovou"], "Arginin je pro kočku esenciální."],
    ["Co propojuje močovinový cyklus s Krebsovým?", ["fumarát a aspartát", "citrát", "acetyl-CoA", "sukcinyl-CoA"], "Fumarát → malát → OAA → aspartát."]
  ],
  exam: R`<ol><li><b>Lokalizace:</b> játra; kroky 1–2 mitochondrie, 3–5 cytosol.</li>
<li><b>Kroky:</b> NH₃ + CO₂ + 2 ATP → karbamoylfosfát (CPS I, N-acetylglutamát) → + ornitin → citrulin (OTC) → + aspartát + ATP → argininosukcinát → arginin + fumarát → argináza → močovina + ornitin.</li>
<li><b>Bilance:</b> 3 ATP (4 makroergní vazby); propojení s Krebsem přes fumarát/aspartát.</li>
<li><b>Význam:</b> detoxikace NH₃; recyklace u přežvýkavců.</li>
<li><b>Regulace:</b> N-acetylglutamát; indukce enzymů bílkovinnou stravou a hladem.</li>
<li><b>Praxe:</b> arginin u koček; urea ↑ ledviny, ↓ játra.</li></ol>`,
  cards: [
    ["Močovinový cyklus – 5 enzymů", R`CPS I, ornitintranskarbamoyláza (mitoch.), argininosukcinátsyntetáza, -lyáza, argináza (cytosol).`, 0],
    ["Regulace močovinového cyklu", R`N-acetylglutamát aktivuje CPS I; indukce bílkovinnou stravou a hladem.`, 1],
    ["Močovina v séru", R`↑ renální selhání (azotémie), dehydratace; ↓ selhání jater, PSS, nízkobílkovinná strava.`, 1]
  ]
});

BQ(1, {
  n: 40, kind: "Aminokyseliny", t: "Rozdělení aminokyselin; glycin, serin, alanin",
  task: "Rozdělení aminokyselin (4 skupiny podle postranního řetězce). Glycin, serin, alanin (vznik, využití).",
  idea: R`Aminokyseliny se třídí podle postranního řetězce na <b>nepolární, polární bez náboje, kyselé a zásadité</b>; podle potřeby na esenciální a neesenciální; podle rozkladu na glukogenní a ketogenní. <b>Glycin</b> staví kolagen, hem a puriny, <b>serin</b> fosfolipidy a sfingolipidy, <b>alanin</b> vozí dusík ze svalu do jater.`,
  learn: [
    ["Rozdělení", R`<table><tr><th>Skupina (postranní řetězec)</th><th>Aminokyseliny</th></tr>
<tr><td><b>nepolární (hydrofobní)</b></td><td>Gly, Ala, Val, Leu, Ile, Pro, Phe, Trp, Met</td></tr>
<tr><td><b>polární bez náboje</b></td><td>Ser, Thr, Cys, Tyr, Asn, Gln</td></tr>
<tr><td><b>kyselé</b> (−)</td><td>Asp, Glu</td></tr><tr><td><b>zásadité</b> (+)</td><td>Lys, Arg, His</td></tr></table>
<ul><li><b>Esenciální:</b> Val, Leu, Ile, Phe, Trp, Met, Thr, Lys, His; <b>Arg</b> u mláďat a u kočky. Podmíněně esenciální: Arg, Tyr (z Phe), Cys (z Met). Kočka potřebuje i <b>taurin</b>.</li>
<li><b>Glukogenní</b> (většina) × <b>ketogenní</b> (jen Leu, Lys) × <b>obojí</b> (Ile, Phe, Tyr, Trp, Thr).</li>
<li>Podle struktury: alifatické, rozvětvené (BCAA), aromatické, sirné, hydroxy-, dikarboxylové a amidy, iminokyselina prolin.</li></ul>`],
    ["Glycin, serin, alanin", R`<div class="cards">
<div class="card"><h4>Glycin</h4><p>Nejjednodušší, opticky neaktivní. Vzniká ze serinu (serinhydroxymethyltransferáza, THF); rozklad glycin-štěpicím komplexem.</p>
<p><b>Využití:</b> <b>kolagen</b> (každá 3. AK), <b>hem</b> (+ sukcinyl-CoA), <b>puriny</b>, <b>kreatin</b>, <b>glutathion</b>, konjugace (žlučové kyseliny, hippurová kys.), inhibiční neurotransmiter míchy (strychnin blokuje jeho receptor).</p></div>
<div class="card"><h4>Serin</h4><p>Vzniká z <b>3-fosfoglycerátu</b> (glykolýza). Rozklad serindehydratázou → pyruvát + NH₃, nebo → glycin + C1 na THF.</p>
<p><b>Využití:</b> fosfolipidy (fosfatidylserin, ethanolamin, cholin), <b>sfingolipidy</b> (+ palmitoyl-CoA), <b>cystein</b>, aktivní centrum serinových proteáz a <b>acetylcholinesterázy</b> (blokují organofosfáty), fosforylace enzymů.</p></div>
<div class="card"><h4>Alanin</h4><p>Vzniká z pyruvátu transaminací (<b>ALT</b>). Převáží N a C ze svalu do jater (<b>glukózo-alaninový cyklus</b>), zdroj glukózy při hladu. ALT – jaterní enzym psa a kočky.</p></div></div>`]
  ],
  quiz: [
    ["Které aminokyseliny jsou zásadité?", ["Lys, Arg, His", "Asp, Glu", "Ser, Thr, Tyr", "Gly, Ala, Val"], "Kladný náboj postranního řetězce."],
    ["Čistě ketogenní aminokyseliny jsou:", ["Leu a Lys", "Gly a Ala", "Phe a Tyr", "Asp a Glu"], "Dávají jen acetyl-CoA/acetoacetát."],
    ["Glycin je součástí:", ["kolagenu, hemu, purinů, kreatinu a glutathionu", "sfingosinu", "koenzymu A", "taurinu"], "Sfingosin je ze serinu."],
    ["Serin vzniká z:", ["3-fosfoglycerátu", "pyruvátu", "oxalacetátu", "2-oxoglutarátu"], "Odbočka z glykolýzy."],
    ["Která AK je pro kočku esenciální navíc oproti psovi?", ["arginin (a taurin)", "alanin", "glycin", "serin"], "Kočka neumí dost argininu ani taurinu."]
  ],
  exam: R`<ol><li><b>4 skupiny:</b> nepolární (Gly, Ala, Val, Leu, Ile, Pro, Phe, Trp, Met), polární (Ser, Thr, Cys, Tyr, Asn, Gln), kyselé (Asp, Glu), zásadité (Lys, Arg, His).</li>
<li>Esenciální/neesenciální; glukogenní/ketogenní (Leu, Lys)/obojí.</li>
<li><b>Glycin:</b> ze serinu (THF); kolagen, hem, puriny, kreatin, glutathion, konjugace, neurotransmiter.</li>
<li><b>Serin:</b> z 3-fosfoglycerátu; fosfolipidy, sfingolipidy, cystein, serinové proteázy, AChE.</li>
<li><b>Alanin:</b> z pyruvátu (ALT); glukózo-alaninový cyklus.</li></ol>`,
  cards: [
    ["4 skupiny aminokyselin", R`Nepolární, polární bez náboje, kyselé (Asp, Glu), zásadité (Lys, Arg, His).`, 0],
    ["Využití glycinu", R`Kolagen, hem, puriny, kreatin, glutathion, konjugace (hippurová kys., žlučové kys.), neurotransmiter míchy.`, 1]
  ]
});

BQ(1, {
  n: 41, kind: "Aminokyseliny", t: "Peptidická vazba, malát-aspartátový člunek, dikarboxylové kyseliny",
  task: "Peptidická vazba. Malát-aspartátový člunek. Dikarboxylové aminokyseliny (vznik, význam).",
  idea: R`<b>Peptidická vazba</b> je podání ruky: –COOH jedné a –NH₂ druhé aminokyseliny se spojí a pustí vodu; vazba je plochá a tuhá. <b>Dikarboxylové AK</b> (glutamát, aspartát a jejich amidy) jsou sběrné místo dusíku, dárce N pro močovinu a nukleotidy a pracují v <b>malát-aspartátovém člunku</b>.`,
  learn: [
    ["Peptidická vazba", R`<p>Amidová vazba <b>–CO–NH–</b> mezi α-karboxylem jedné a α-aminoskupinou druhé aminokyseliny; vzniká <b>kondenzací</b> (odštěpí se H₂O).</p>
<ul><li>V buňce na <b>ribozomu</b> (peptidyltransferáza); aminokyselina je aktivovaná jako aminoacyl-tRNA (ATP).</li>
<li>Vazba je <b>planární</b>, v konfiguraci <b>trans</b>, <b>bez volné rotace</b> (částečně dvojný charakter). Ohebnost řetězce je jen v „kloubech“ na α-uhlících.</li>
<li>Řetězec má směr <b>N-konec → C-konec</b>.</li>
<li>Štěpí se <b>hydrolýzou</b> (proteázy, kyselina). Důkaz: <b>biuretová reakce</b> (Cu²⁺ v zásaditém prostředí → fialová; stanovení celkové bílkoviny).</li></ul>`],
    ["Malát-aspartátový člunek (schéma)", R`${KR.cycle([["OAA (cytosol)", "+NADH → malát"], ["malát (cytosol)", "do matrix"], ["malát (matrix)", "→ NADH"], ["OAA (matrix)", "AST + Glu"], ["aspartát (matrix)", "ven"], ["aspartát (cytosol)", "AST"]], "", "Malát-aspartátový člunek (podrobně otázka 14)")}
<p>Převede redukční ekvivalenty z cytosolového NADH do mitochondrie beze ztráty (3 ATP); srdce, játra, ledviny.</p>`],
    ["Dikarboxylové aminokyseliny", R`<p>Aspartát a glutamát (+ amidy asparagin, glutamin); neesenciální, glukogenní.</p>
<ul><li><b>Glutamát</b> (z 2-oxoglutarátu): sběrné místo dusíku při transaminacích; oxidativní deaminace → NH₃; → glutamin (transport NH₃); → <b>GABA</b>; hlavní <b>excitační neurotransmiter</b>; → prolin, ornitin; součást glutathionu; N-acetylglutamát aktivuje močovinový cyklus.</li>
<li><b>Aspartát</b> (z oxalacetátu, AST): <b>2. dusík močoviny</b>; syntéza <b>purinů a pyrimidinů</b>; malát-aspartátový člunek; → asparagin.</li>
<li><b>Glutamin:</b> nejhojnější AK v plazmě; netoxický přenos NH₃; palivo enterocytů a lymfocytů; dárce N pro nukleotidy a aminocukry; v ledvinách zdroj NH₄⁺.</li>
<li><b>Asparagin:</b> místo pro <b>N-glykosylaci</b> bílkovin.</li></ul>`]
  ],
  quiz: [
    ["Peptidická vazba je:", ["planární, trans, bez volné rotace", "volně otáčivá jednoduchá vazba", "esterová vazba", "vodíkový můstek"], "Částečně dvojný charakter C–N."],
    ["Biuretová reakce dokazuje:", ["peptidové vazby", "volné aminoskupiny", "aromatické AK", "disulfidy"], "Cu²⁺ v zásaditém prostředí → fialová."],
    ["Který aminokyselina dodává druhý dusík močoviny?", ["aspartát", "glutamát", "glutamin", "alanin"], "Přes argininosukcinát."],
    ["Glutamát je prekurzor:", ["GABA", "serotoninu", "histaminu", "dopaminu"], "Glutamátdekarboxyláza."],
    ["Asparagin slouží jako místo pro:", ["N-glykosylaci bílkovin", "O-glykosylaci", "fosforylaci", "disulfidové můstky"], "Sekvence Asn-X-Ser/Thr."]
  ],
  exam: R`<ol><li><b>Peptidická vazba:</b> –CO–NH–, kondenzace (−H₂O); ribozom, aminoacyl-tRNA; planární, trans, bez rotace; N → C; hydrolýza; biuret.</li>
<li><b>Malát-aspartátový člunek:</b> OAA + NADH → malát → matrix → OAA + NADH; OAA → Asp (AST) → ven; 3 ATP.</li>
<li><b>Glutamát:</b> z 2-OG; sběr N, GDH → NH₃, → Gln, GABA, Pro; neurotransmiter; glutathion.</li>
<li><b>Aspartát:</b> z OAA; močovina, puriny, pyrimidiny, člunek.</li>
<li><b>Gln, Asn:</b> transport NH₃, palivo enterocytů; N-glykosylace.</li></ol>`,
  cards: [
    ["Vlastnosti peptidické vazby", R`Amidová –CO–NH–, planární, trans, bez volné rotace; kondenzace; biuretová reakce.`, 0],
    ["Glutamát – role", R`Sběr dusíku, GDH → NH₃, glutamin, GABA, excitační neurotransmiter, glutathion.`, 2]
  ]
});

BQ(1, {
  n: 42, kind: "Aminokyseliny", t: "Kreatin, kreatinin, kreatinfosfát, kreatin-fosfátový člunek, arginin",
  task: "Kreatin, kreatinin, kreatinfosfát (biosyntéza, význam), kreatin-fosfátový člunek. Arginin (význam a využití v metabolismu).",
  idea: R`<b>Kreatin</b> vzniká z argininu, glycinu a methioninu (ledviny → játra). Ve svalu ho <b>kreatinkináza</b> nabije na <b>kreatinfosfát</b> – powerbanku na první sekundy práce. <b>Kreatinin</b> je vybitá baterie, která se jen filtruje → <b>ukazatel glomerulární filtrace</b>. <b>Arginin</b> dává močovinu, kreatin, NO a polyaminy.`,
  learn: [
    ["Biosyntéza kreatinu a kreatinfosfát", R`${KR.chain([["arginin + glycin (ledviny)", "arginin:glycin-amidinotransferáza"], ["guanidinoacetát", "+ SAM (játra), methyltransferáza"], ["KREATIN", "krví do svalu a mozku; kreatinkináza + ATP", 0], ["KREATINFOSFÁT", "samovolně ~1–2 %/den", 1], ["KREATININ → moč", "", 2]], "Kreatin, kreatinfosfát, kreatinin")}
<p><b>Kreatinfosfát</b> je powerbanka svalu: na prvních několik sekund tvrdé práce obnovuje ATP rychleji než cokoli jiného (kreatin + ATP ⇄ kreatinfosfát + ADP, <b>kreatinkináza, CK</b>).</p>
<p><b>Kreatin-fosfátový člunek:</b> mitochondriální CK přenese fosfát z nového ATP na kreatin → kreatinfosfát difunduje k myofibrilám → cytosolová CK u myosinu obnoví ATP → kreatin zpět do mitochondrie. Kurýr energie z elektrárny ke spotřebiči.</p>`],
    ["Kreatinin a CK v diagnostice", R`<ul><li><b>Kreatinin</b> vzniká neenzymaticky (cyklizace) úměrně množství svalů, filtruje se v glomerulech a skoro se nevstřebává → <b>ukazatel glomerulární filtrace</b>.</li>
<li>Zvýšený: <b>prerenální</b> (dehydratace), <b>renální</b> (selhání ledvin), <b>postrenální</b> (obstrukce, ruptura měchýře). Snížený: kachexie, mláďata. Chrti mají fyziologicky vyšší.</li>
<li><b>CK</b> v séru = poškození svalu (myopatie, ležení, injekce, rabdomyolýza koní).</li></ul>`],
    ["Arginin", R`<p>Podmíněně esenciální (mláďata), <b>u kočky esenciální</b>; vzniká v močovinovém cyklu.</p>
<ul><li><b>močovinový cyklus</b> (argináza → močovina + ornitin)</li><li><b>kreatin</b></li>
<li><b>NO:</b> arginin + O₂ + NADPH → citrulin + NO (<b>NO-syntáza</b>, BH4); endotel → vazodilatace přes cGMP, makrofágy → zabíjení bakterií, neurony</li>
<li>ornitin → <b>polyaminy</b> (putrescin, spermidin, spermin – růst buněk), prolin, glutamát</li>
<li>methylované argininy v bílkovinách → <b>SDMA</b> (časný ukazatel funkce ledvin psů a koček)</li></ul>`]
  ],
  quiz: [
    ["Ze kterých aminokyselin vzniká kreatin?", ["arginin, glycin, methionin (SAM)", "lysin, glycin, serin", "arginin, ornitin, citrulin", "tyrosin, glycin, methionin"], "Ledviny + játra."],
    ["Kreatinin je ukazatel:", ["glomerulární filtrace", "poškození jater", "poškození svalu", "funkce pankreatu"], "Filtruje se a nevstřebává."],
    ["Který enzym tvoří kreatinfosfát?", ["kreatinkináza", "arginináza", "amidinotransferáza", "methyltransferáza"], "Vratná reakce s ATP."],
    ["Co vzniká z argininu NO-syntázou?", ["NO + citrulin", "močovina + ornitin", "kreatin", "putrescin"], "Vazodilatace přes cGMP."],
    ["SDMA je:", ["časný ukazatel funkce ledvin", "marker poškození svalu", "jaterní enzym", "prekurzor kreatinu"], "Symetrický dimethylarginin."]
  ],
  exam: R`<ol><li><b>Biosyntéza kreatinu:</b> ledviny Arg + Gly → guanidinoacetát + ornitin; játra + SAM → kreatin; krví do svalu a mozku.</li>
<li><b>Kreatinfosfát:</b> CK, kreatin + ATP ⇄ KrP + ADP; rychlá zásoba energie.</li>
<li><b>Člunek:</b> mitochondriální CK → KrP → cytosolová CK u myofibril → ATP; kreatin zpět.</li>
<li><b>Kreatinin:</b> neenzymaticky z KrP; GFR marker; azotémie pre-, renální, postrenální.</li>
<li><b>Arginin:</b> močovinový cyklus, kreatin, NO (NOS), polyaminy, SDMA; esenciální u koček.</li></ol>`,
  cards: [
    ["Kreatin-fosfátový člunek", R`Mitochondriální CK: ATP → KrP; cytosolová CK u myofibril: KrP → ATP.`, 0],
    ["Kreatinin – diagnostika", R`Marker GFR; ↑ pre-, renální, postrenální azotémie; ↓ kachexie, mláďata.`, 1],
    ["Využití argininu", R`Močovina, kreatin, NO, polyaminy (ornitin), SDMA.`, 2]
  ]
});

BQ(1, {
  n: 43, kind: "Aminokyseliny", t: "Peptidy vs. proteiny, příklady peptidů, BCAA",
  task: "Peptidy a proteiny (rozdíl, příklady biologicky aktivních peptidů). Aminokyseliny s rozvětveným řetězcem (BCAA).",
  idea: R`Peptid je krátký řetízek (do ~50 AK), protein dlouhý náhrdelník se stálým 3D tvarem. Peptidy bývají poslíčci (glutathion, inzulin, oxytocin, angiotenzin). <b>BCAA</b> (Val, Leu, Ile) jsou esenciální a odbourávají se hlavně <b>ve svalu</b>, ne v játrech.`,
  learn: [
    ["Peptidy vs. proteiny", R`<ul><li><b>Oligopeptid</b> 2–10 AK, <b>polypeptid</b> do ~50, <b>protein</b> nad ~50–100 AK (Mr nad ~10 000). Hranice je dohoda (inzulin s 51 AK se uvádí oboje).</li>
<li>Proteiny mají stabilní terciární (kvartérní) strukturu a funkce závisí na tvaru; peptidy bývají ohebné.</li></ul>
<p><b>Příklady peptidů (napiš aspoň 3):</b></p>
<ul><li><b>glutathion</b> (γ-Glu-Cys-Gly): hlavní antioxidant buněk, konjugace xenobiotik</li>
<li><b>inzulin</b> (51 AK, řetězce A a B spojené disulfidy); <b>glukagon</b> (29 AK)</li>
<li><b>oxytocin a vazopresin</b> (9 AK): ejekce mléka a kontrakce dělohy; zpětná resorpce vody</li>
<li><b>angiotenzin II</b> (8 AK): vazokonstrikce, aldosteron</li>
<li><b>karnosin</b> (β-alanin + histidin): pufr a antioxidant ve svalu</li>
<li>endorfiny, ACTH, natriuretické peptidy (<b>NT-proBNP</b> v kardiologii), defensiny</li></ul>`],
    ["BCAA – aminokyseliny pro svaly", R`<p><b>Valin, leucin, izoleucin</b> – esenciální. Játra je nechají projít a odbourávají se hlavně <b>ve svalu</b> (myokard, ledviny, mozek).</p>
${KR.chain([["Val / Leu / Ile", "transaminace (PLP)"], ["2-oxokyseliny s rozvětveným řetězcem", "dehydrogenáza BCKA (kofaktory jako PDH)", 0], ["acyl-CoA", "kroky jako β-oxidace"], ["Val → sukcinyl-CoA · Leu → acetyl-CoA + acetoacetát · Ile → obojí", "", 1]], "Odbourání BCAA")}
<p><b>Význam:</b> palivo a zdroj dusíku pro sval (NH₂ jde na alanin a glutamin); <b>leucin</b> spouští syntézu svalových bílkovin (mTOR); podávají se při jaterní encefalopatii.</p>
<p><b>Porucha:</b> <b>nemoc javorového sirupu</b> (defekt dehydrogenázy; popsaná i u skotu).</p>`]
  ],
  quiz: [
    ["Glutathion je tripeptid:", ["γ-Glu-Cys-Gly", "Gly-Cys-Glu", "Glu-Gly-Cys", "Cys-His-Gly"], "γ-vazba přes karboxyl postranního řetězce Glu."],
    ["Kde se hlavně odbourávají BCAA?", ["ve svalu", "v játrech", "v erytrocytech", "v tukové tkáni"], "Játra mají málo BCAA-aminotransferázy."],
    ["Který z BCAA je čistě ketogenní?", ["leucin", "valin", "izoleucin", "žádný"], "Valin glukogenní, izoleucin obojí."],
    ["Nemoc javorového sirupu je defekt:", ["dehydrogenázy 2-oxokyselin s rozvětveným řetězcem", "fenylalaninhydroxylázy", "argininosukcinátlyázy", "homogentisátoxidázy"], "Hromadí se BCAA a jejich ketokyseliny."],
    ["Který peptid stimuluje ejekci mléka?", ["oxytocin", "vazopresin", "angiotenzin II", "glukagon"], "9 AK, neurohypofýza."]
  ],
  exam: R`<ol><li><b>Peptid vs. protein:</b> délka (< ~50 vs. > ~50–100 AK), stabilní 3D struktura proteinů.</li>
<li><b>Příklady peptidů:</b> glutathion, inzulin, glukagon, oxytocin, vazopresin, angiotenzin II, karnosin, ACTH, NT-proBNP.</li>
<li><b>BCAA:</b> Val, Leu, Ile; esenciální; odbourání ve svalu: transaminace → dehydrogenáza BCKA → acyl-CoA; Val glukogenní, Leu ketogenní, Ile obojí.</li>
<li>Význam: palivo a N pro sval, leucin – mTOR; nemoc javorového sirupu.</li></ol>`,
  cards: [
    ["BCAA", R`Val, Leu, Ile; esenciální; odbourání ve svalu; Leu ketogenní, Val glukogenní, Ile obojí.`, 1],
    ["Příklady biologicky aktivních peptidů", R`Glutathion, inzulin, glukagon, oxytocin, vazopresin, angiotenzin II, karnosin, NT-proBNP.`, 0]
  ]
});

BQ(1, {
  n: 44, kind: "Aminokyseliny", t: "Biosyntéza adrenalinu, histamin, aromatické aminokyseliny",
  task: "Biosyntéza adrenalinu. Histamin. Aromatické aminokyseliny (metabolismus, význam).",
  idea: R`<b>Tyrosin</b> má mnoho kariér: katecholaminy (Tyr → DOPA → dopamin → noradrenalin → <b>adrenalin</b>), hormony štítné žlázy, melanin. <b>Histamin</b> vzniká dekarboxylací histidinu (zánět, HCl). <b>Tryptofan</b> dává serotonin, melatonin a niacin (kočka ne).`,
  learn: [
    ["Biosyntéza adrenalinu", R`${KR.chain([["fenylalanin", "fenylalaninhydroxyláza + BH4 (játra)"], ["tyrosin", "TYROSINHYDROXYLÁZA + BH4 (regulační)", 0], ["DOPA", "DOPA-dekarboxyláza (PLP)"], ["dopamin", "dopamin-β-hydroxyláza (vitamín C, Cu)"], ["noradrenalin", "N-methyltransferáza (SAM; indukuje kortizol)"], ["ADRENALIN", "", 1]], "Syntéza katecholaminů (dřeň nadledvin)")}
<p><b>Účinky adrenalinu:</b> ↑ glykémie (glykogenolýza, glukoneogeneze), ↑ lipolýza, ↑ srdeční frekvence a síla stahu, vazokonstrikce v kůži a střevě, vazodilatace ve svalech, bronchodilatace. Receptory β (cAMP) a α₁ (IP₃/DAG). Odbourání MAO a COMT → kyselina vanilmandlová.</p>`],
    ["Histamin", R`<p>histidin → <b>histamin</b> + CO₂ (histidindekarboxyláza, PLP); žírné buňky, bazofily, buňky žaludeční sliznice, neurony.</p>
<ul><li><b>H1:</b> zánět a alergie (vazodilatace, propustnost cév, bronchokonstrikce, svědění)</li>
<li><b>H2:</b> sekrece HCl v žaludku</li><li>neurotransmiter (bdělost)</li>
<li>odbourání: diaminooxidáza, methylace (SAM)</li></ul>`],
    ["Aromatické aminokyseliny", R`<p>Fenylalanin (esenciální), tyrosin (z Phe), tryptofan (esenciální); glukogenní i ketogenní.</p>
<ul><li>Phe → Tyr; rozklad Tyr → homogentisát → <b>fumarát + acetoacetát</b></li>
<li>Tyr → katecholaminy, <b>T4 a T3</b> (jodace tyrosinů v tyreoglobulinu), <b>melanin</b> (tyrosináza, Cu)</li>
<li>Trp → <b>serotonin → melatonin</b>; → <b>niacin (NAD)</b> – kočka to neumí, potřebuje niacin v krmivu</li></ul>
<p><b>Poruchy:</b> fenylketonurie, alkaptonurie (homogentisát; moč na vzduchu tmavne), albinismus (tyrosináza).</p>`]
  ],
  quiz: [
    ["Rychlost určující krok syntézy katecholaminů je:", ["tyrosinhydroxyláza", "DOPA-dekarboxyláza", "dopamin-β-hydroxyláza", "N-methyltransferáza"], "Kofaktor BH4."],
    ["Který vitamín potřebuje dopamin-β-hydroxyláza?", ["C", "B6", "B12", "K"], "A měď."],
    ["Co indukuje N-methyltransferázu (noradrenalin → adrenalin)?", ["kortizol", "inzulin", "glukagon", "tyroxin"], "Kůra nadledvin obklopuje dřeň."],
    ["H2 receptory pro histamin zprostředkují:", ["sekreci HCl v žaludku", "bronchokonstrikci", "svědění", "vazodilataci v kůži"], "Blokátory H2 se používají proti vředům."],
    ["Proč kočka potřebuje niacin v krmivu?", ["neumí ho dost vyrobit z tryptofanu", "nemá tryptofan", "nevstřebává ho", "rozkládá ho bakteriemi"], "Vysoká aktivita pikolinátkarboxylázy."]
  ],
  exam: R`<ol><li><b>Adrenalin:</b> Phe → Tyr (PAH, BH4) → DOPA (tyrosinhydroxyláza, BH4, regulační) → dopamin (dekarboxyláza, PLP) → noradrenalin (DβH, vit. C, Cu) → adrenalin (PNMT, SAM, kortizol); dřeň nadledvin.</li>
<li>Účinky: glykémie ↑, lipolýza, srdce, cévy, bronchy; α/β receptory; MAO, COMT → VMA.</li>
<li><b>Histamin:</b> His → histamin (PLP); H1 zánět, alergie; H2 HCl; diaminooxidáza.</li>
<li><b>Aromatické AK:</b> Phe, Tyr, Trp; Tyr → katecholaminy, T3/T4, melanin; Trp → serotonin, melatonin, niacin (ne kočka); poruchy PKU, alkaptonurie, albinismus.</li></ol>`,
  cards: [
    ["Syntéza adrenalinu", R`Tyr → DOPA (BH4) → dopamin (PLP) → noradrenalin (vit. C, Cu) → adrenalin (SAM).`, 0],
    ["Kariéry tyrosinu", R`Katecholaminy, T3/T4, melanin; rozklad → fumarát + acetoacetát.`, 2]
  ]
});

BQ(1, {
  n: 45, kind: "Aminokyseliny", t: "Struktura bílkovin, denaturace, sirné aminokyseliny",
  task: "Struktura bílkovin (primární až kvartérní, stabilizující vazby). Denaturace. Sirné aminokyseliny.",
  idea: R`Protein je šňůra korálků (<b>primární</b>), místy stočená do pružinky nebo harmoniky (<b>sekundární</b>), zmuchlaná do klubíčka (<b>terciární</b>) a spojená s dalšími klubíčky (<b>kvartérní</b>). <b>Denaturace</b> = rozmotání bez přetržení peptidových vazeb. <b>Methionin</b> dává SAM a cystein, <b>cystein</b> disulfidy, glutathion a taurin.`,
  learn: [
    ["Čtyři úrovně struktury", R`<table><tr><th>Struktura</th><th>Co to je</th><th>Co ji drží</th></tr>
<tr><td><b>primární</b></td><td>pořadí AK</td><td>peptidové vazby (kovalentní)</td></tr>
<tr><td><b>sekundární</b></td><td>α-helix, β-skládaný list, ohyby (kolagen – trojitá šroubovice)</td><td>vodíkové můstky mezi C=O a N–H páteře</td></tr>
<tr><td><b>terciární</b></td><td>3D tvar celého řetězce</td><td>hydrofobní interakce, H-můstky, iontové vazby, <b>disulfidové můstky</b>, van der Waals</td></tr>
<tr><td><b>kvartérní</b></td><td>více podjednotek (Hb α₂β₂, LDH, imunoglobuliny)</td><td>nekovalentní vazby, disulfidy</td></tr></table>
<p>Globulární (albumin, enzymy, Hb) × fibrilární (kolagen, keratin, elastin).</p>`],
    ["Denaturace", R`<p>Ztráta sekundární, terciární a kvartérní struktury <b>bez přerušení peptidových vazeb</b> → ztráta funkce, bílkovina se sráží.</p>
<ul><li><b>Příčiny:</b> teplo, extrémní pH, těžké kovy (Hg, Pb, Ag), organická rozpouštědla (ethanol), detergenty, močovina, mechanické působení, záření.</li>
<li><b>Vratná</b> (renaturace po odstranění močoviny) × <b>nevratná</b> (uvařený bílek).</li>
<li><b>Využití:</b> sterilizace, deproteinace vzorků, trávení (HCl v žaludku rozbalí bílkoviny pro pepsin).</li></ul>`],
    ["Sirné aminokyseliny", R`${KR.chain([["methionin", "+ ATP"], ["S-adenosylmethionin (SAM)", "→ methyl (kreatin, adrenalin, PC, DNA)", 0], ["S-adenosylhomocystein", ""], ["homocystein", "+ serin (B6) / nebo zpět na Met (B12, methyl-THF)"], ["cystathionin → CYSTEIN", "", 1]], "Methionin → cystein")}
<ul><li><b>Methionin</b> (esenciální): start kodon AUG; <b>SAM</b> = hlavní dárce methylů.</li>
<li><b>Cystein:</b> disulfidové můstky (keratin, inzulin, Ig), <b>glutathion</b>, <b>taurin</b> (žlučové kyseliny; nezbytný pro kočku), cysteamin → CoA, sulfát → <b>PAPS</b>, Fe-S proteiny.</li>
<li>Keratin vlny je bohatý na cystin → kvalita vlny ovcí závisí na síře a mědi.</li></ul>`]
  ],
  quiz: [
    ["Sekundární strukturu stabilizují:", ["vodíkové můstky mezi atomy páteře", "disulfidové můstky", "peptidové vazby", "hydrofobní interakce postranních řetězců"], "α-helix a β-list."],
    ["Denaturace přerušuje:", ["sekundární až kvartérní strukturu, ne peptidové vazby", "peptidové vazby", "jen kvartérní strukturu", "jen disulfidy"], "Primární struktura zůstane."],
    ["Hlavní dárce methylových skupin je:", ["S-adenosylmethionin", "THF", "acetyl-CoA", "B12"], "Vzniká z methioninu a ATP."],
    ["Cystein vzniká z:", ["methioninu (homocysteinu) a serinu", "glycinu a serinu", "taurinu", "aspartátu"], "Přes cystathionin, B6."],
    ["Který příklad má kvartérní strukturu?", ["hemoglobin", "myoglobin", "glukagon", "oxytocin"], "α₂β₂."]
  ],
  exam: R`<ol><li><b>Struktura:</b> primární (pořadí AK, peptidové vazby); sekundární (α-helix, β-list; H-můstky páteře); terciární (3D; hydrofobní, H-můstky, iontové, S–S, vdW); kvartérní (podjednotky).</li>
<li><b>Denaturace:</b> ztráta vyšších struktur bez přerušení peptidových vazeb; teplo, pH, kovy, rozpouštědla, močovina; vratná/nevratná; využití.</li>
<li><b>Methionin:</b> esenciální; SAM (methylace) → SAH → homocystein → Met (B12) nebo cystathionin → Cys (B6).</li>
<li><b>Cystein:</b> disulfidy, glutathion, taurin, CoA, PAPS, Fe-S.</li></ol>`,
  cards: [
    ["Vazby terciární struktury", R`Hydrofobní interakce, vodíkové můstky, iontové vazby, disulfidové můstky, van der Waals.`, 0],
    ["Využití cysteinu", R`Disulfidy, glutathion, taurin, CoA, PAPS (sulfatace), Fe-S proteiny.`, 2]
  ]
});

})();
