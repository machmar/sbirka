/* II. část – orgánová biochemie: krev, acidobazická rovnováha, ledviny, moč (otázky 67–81). */
(function () {
const R = String.raw;

BQ(2, {
  n: 67, kind: "Krev", t: "Složení a funkce krve",
  task: "Složení a funkce krve (jednotlivé složky podrobně).",
  idea: R`Krev je „kurýrní služba“ těla: suspenze <b>plazmy</b> (voda, bílkoviny, ionty, živiny, hormony) a <b>krevních elementů</b> (erytrocyty, leukocyty, trombocyty). Přenáší plyny, živiny a odpad, drží stálé vnitřní prostředí, brání a sráží se.`,
  learn: [
    ["Příběh: kurýrní firma", R`<p>Krev je firma se třemi odděleními a jednou velkou řekou:</p>
<ul><li><b>Erytrocyty</b> – rozvážejí kyslík a CO₂ (hemoglobin), pufrují, tvoří 2,3-BPG.</li>
<li><b>Leukocyty</b> – ochranka (granulocyty, monocyty/makrofágy, lymfocyty).</li>
<li><b>Trombocyty</b> – opraváři děr: adheze, agregace, uvolnění granul (α-granula: fibrinogen, vWF, PDGF; denzní granula: <b>serotonin, ADP/ATP, Ca²⁺</b>, histamin), podpora koagulace.</li>
<li><b>Plazma</b> – řeka, která všechno nese: ~91 % voda, <b>bílkoviny 60–80 g/l</b>, ionty, živiny, metabolity, hormony, vitamíny, enzymy. Sérum = plazma bez fibrinogenu (po sražení).</li></ul>
<p>Hematokrit (podíl erytrocytů) je u většiny zvířat ~0,35–0,45 l/l.</p>`],
    ["Funkce a plazmatické bílkoviny", R`<p><b>Funkce krve:</b> respirační (O₂, CO₂), transportní (živiny, metabolity, hormony, léky, odpad k ledvinám), <b>homeostáza</b> (pH, osmotický a onkotický tlak, teplota), obranná (imunita, komplement), <b>hemostáza</b> (srážení i jeho regulace).</p>
<table><tr><th>Bílkovina</th><th>Funkce</th></tr>
<tr><td><b>albumin</b></td><td>onkotický tlak, transport (MK, bilirubin, Ca²⁺, léky), rezerva AK</td></tr>
<tr><td><b>α₁-globuliny</b></td><td>α₁-antitrypsin, α₁-kyselý glykoprotein, transkortin, TBG, HDL</td></tr>
<tr><td><b>α₂-globuliny</b></td><td>haptoglobin, ceruloplasmin, α₂-makroglobulin</td></tr>
<tr><td><b>β-globuliny</b></td><td>transferin, hemopexin, LDL, komplement C3, (CRP)</td></tr>
<tr><td><b>γ-globuliny</b></td><td>imunoglobuliny</td></tr>
<tr><td><b>fibrinogen</b></td><td>srážení (faktor I)</td></tr></table>
<p>Většinu plazmatických bílkovin tvoří <b>játra</b> (kromě imunoglobulinů z plazmatických buněk). Podrobně otázky 68–75.</p>`]
  ],
  quiz: [
    ["Čím se liší sérum od plazmy?", ["sérum nemá fibrinogen (a srážecí faktory)", "sérum nemá albumin", "sérum obsahuje erytrocyty", "plazma nemá imunoglobuliny"], "Sérum vznikne po sražení krve."],
    ["Která bílkovina nejvíc udržuje onkotický tlak?", ["albumin", "fibrinogen", "IgG", "haptoglobin"], "Malá a početná, záporně nabitá."],
    ["Co obsahují denzní granula trombocytů?", ["serotonin, ADP, Ca²⁺", "fibrinogen a vWF", "lysozomální enzymy", "hemoglobin"], "Zesilují agregaci."],
    ["Kde vzniká většina plazmatických bílkovin?", ["v játrech", "v ledvinách", "ve slezině", "v kostní dřeni"], "Kromě imunoglobulinů."]
  ],
  exam: R`<ol><li><b>Složení:</b> plazma (voda, bílkoviny 60–80 g/l, ionty, živiny, metabolity, hormony) + elementy (erytrocyty, leukocyty, trombocyty); hematokrit.</li>
<li><b>Erytrocyty:</b> O₂, CO₂, pufr, 2,3-BPG. <b>Leukocyty:</b> imunita. <b>Trombocyty:</b> hemostáza, granula (serotonin, ADP, Ca²⁺, fibrinogen, vWF).</li>
<li><b>Plazmatické bílkoviny:</b> albumin, α₁-, α₂-, β-, γ-globuliny, fibrinogen (játra).</li>
<li><b>Funkce krve:</b> respirační, transportní, homeostáza (pH, osmotický tlak, teplota), obranná, hemostáza, exkreční.</li></ol>`,
  cards: [
    ["Funkce krve", R`Respirační, transportní, homeostáza (pH, tlaky, teplota), obranná, hemostáza, exkreční.`, 1],
    ["Sérum vs. plazma", R`Plazma = tekutá část nesrážlivé krve; sérum = po sražení, bez fibrinogenu.`, 0]
  ]
});

BQ(2, {
  n: 68, kind: "Krev", t: "Plazmatické proteiny",
  task: "Plazmatické proteiny (elektroforetické rozdělení, příklady, význam).",
  idea: R`Plazmatické bílkoviny (60–80 g/l, většinou z jater) se na <b>elektroforéze</b> rozdělí podle náboje na <b>albumin, α₁-, α₂-, β- a γ-globuliny</b>. Albumin drží onkotický tlak a nosí látky, globuliny transportují, brání a sráží.`,
  learn: [
    ["Elektroforéza: závod v elektrickém poli", R`<p>Na elektroforéze běží bílkoviny v elektrickém poli k anodě. Nejrychlejší je malý, silně záporný <b>albumin</b>, nejpomalejší velké <b>γ-globuliny</b>. Vznikne typický elektroforeogram:</p>
<table><tr><th>Frakce</th><th>Příklady</th><th>Zvýšení / snížení</th></tr>
<tr><td><b>albumin</b> (35–60 %)</td><td>albumin (prealbumin – transtyretin)</td><td>↓ játra, ztráty ledvinami/střevem, zánět; ↑ dehydratace</td></tr>
<tr><td><b>α₁</b></td><td>α₁-antitrypsin, α₁-kyselý glykoprotein, transkortin, TBG, HDL</td><td>↑ akutní zánět</td></tr>
<tr><td><b>α₂</b></td><td>haptoglobin, ceruloplasmin, α₂-makroglobulin</td><td>↑ akutní zánět, nefrotický syndrom</td></tr>
<tr><td><b>β</b></td><td>transferin, hemopexin, LDL, C3, (CRP)</td><td>↑ jaterní choroby, nefrotický syndrom</td></tr>
<tr><td><b>γ</b></td><td>imunoglobuliny</td><td>↑ chronický zánět (polyklonální), myelom, FIP (monoklonální/polyklonální); ↓ selhání pasivního přenosu u mláďat</td></tr></table>
<p>Vyšetřuje se celková bílkovina (biuret), albumin (bromkresolová zeleň) a globuliny dopočtem; poměr A/G.</p>`],
    ["Význam", R`<ul><li><b>onkotický (koloidně-osmotický) tlak</b> – hlavně albumin; při hypoalbuminémii (< ~15 g/l) otoky, ascites</li>
<li><b>transport:</b> albumin (MK, bilirubin, Ca²⁺, léky), transferin (Fe), ceruloplasmin (Cu), haptoglobin (Hb), hemopexin (hem), transkortin (kortizol), TBG (T4), lipoproteiny</li>
<li><b>obrana:</b> imunoglobuliny, komplement, proteiny akutní fáze</li>
<li><b>srážení a fibrinolýza:</b> fibrinogen, protrombin, antitrombin, plazminogen</li>
<li><b>inhibice proteáz:</b> α₁-antitrypsin, α₂-makroglobulin</li>
<li>pufr, rezerva aminokyselin, enzymy</li></ul>
<p><b>Mláďata</b> mají po narození málo γ-globulinů – dostanou je z <b>kolostra</b> (epitheliochoriální placenta přežvýkavců, koní a prasat nepropustí Ig).</p>`]
  ],
  quiz: [
    ["Která frakce putuje na elektroforéze nejrychleji?", ["albumin", "γ-globuliny", "β-globuliny", "fibrinogen"], "Nejmenší a nejvíc záporně nabitý."],
    ["Do které frakce patří haptoglobin?", ["α₂", "α₁", "β", "γ"], "S ceruloplasminem a α₂-makroglobulinem."],
    ["Transferin je ve frakci:", ["β", "α₁", "α₂", "γ"], "S hemopexinem a C3."],
    ["Polyklonální vzestup γ-globulinů znamená:", ["chronický zánět / antigenní stimulaci", "akutní zánět", "selhání jater", "dehydrataci"], "Monoklonální – myelom."],
    ["Proč hříbě potřebuje kolostrum?", ["placenta nepropustí imunoglobuliny", "potřebuje albumin", "chybí mu játra", "kvůli železu"], "Epitheliochoriální placenta."]
  ],
  exam: R`<ol><li><b>Množství, vznik:</b> 60–80 g/l; játra (Ig z plazmatických buněk).</li>
<li><b>Elektroforéza:</b> albumin – α₁ (α₁-antitrypsin, AGP, transkortin, HDL) – α₂ (haptoglobin, ceruloplasmin, α₂-makroglobulin) – β (transferin, hemopexin, LDL, C3) – γ (Ig).</li>
<li><b>Význam:</b> onkotický tlak, transport, obrana, srážení, inhibice proteáz, pufr, rezerva AK.</li>
<li><b>Změny:</b> hypoalbuminémie (játra, ztráty), akutní zánět ↑ α, chronický ↑ γ; mláďata – kolostrum.</li></ol>`,
  cards: [
    ["Frakce elektroforézy", R`Albumin · α₁ (α₁-antitrypsin, AGP) · α₂ (haptoglobin, ceruloplasmin) · β (transferin, C3, LDL) · γ (Ig).`, 0],
    ["Funkce albuminu", R`Onkotický tlak, transport (MK, bilirubin, Ca, léky), rezerva AK, antioxidant, negativní protein akutní fáze.`, 1]
  ]
});

BQ(2, {
  n: 69, kind: "Krev", t: "Proteiny akutní fáze zánětu",
  task: "Proteiny akutní fáze zánětu – funkce, typy, konkrétní příklady.",
  idea: R`Při zánětu makrofágy vyšlou cytokiny (<b>IL-1, IL-6, TNF-α</b>) a játra přestaví výrobu: <b>pozitivních</b> proteinů akutní fáze přibude (CRP, SAA, haptoglobin, fibrinogen, ceruloplasmin), <b>negativních</b> ubude (albumin, transferin). Druhově se liší: pes CRP, kočka SAA a AGP, skot haptoglobin a SAA, kůň SAA.`,
  learn: [
    ["Příběh: játra přestaví výrobu", R`<p>Rána, infekce nebo nádor → v místě se hromadí neutrofily a makrofágy → vylučují <b>prozánětlivé cytokiny</b> (IL-1, IL-6, TNF-α) → <b>hepatocyty</b> změní, co vyrábějí. Během 24–48 h:</p>
<div class="cards"><div class="card"><h4>Pozitivní (↑)</h4><ul>
<li><b>CRP</b> – opsonizace (váže fosfocholin bakterií a odumřelých buněk), aktivace komplementu; hlavní marker u <b>psa</b></li>
<li><b>SAA</b> (sérový amyloid A) – kočka, kůň, skot; dlouhodobě → amyloidóza</li>
<li><b>haptoglobin</b> – váže volný Hb (šetří Fe, chrání ledviny); <b>skot</b></li>
<li><b>α₁-kyselý glykoprotein</b> – kočka (FIP), transport léků</li>
<li><b>fibrinogen</b> – srážení, skot, kůň</li>
<li>ceruloplasmin, α₁-antitrypsin, hemopexin, C3</li></ul></div>
<div class="card"><h4>Negativní (↓)</h4><ul><li><b>albumin</b> (játra šetří AK pro pozitivní RAF)</li><li><b>transferin</b> (bakteriím se „schová“ železo)</li><li>transtyretin, RBP, paraoxonasa</li></ul></div></div>`],
    ["Funkce a druhové rozdíly", R`<p><b>Funkce:</b> opsonizace a aktivace komplementu (CRP), <b>vazba železa a hemu</b> (haptoglobin, hemopexin – bakterie nedostanou Fe), <b>inhibice proteáz</b> z neutrofilů (α₁-antitrypsin, α₂-makroglobulin), antioxidace (ceruloplasmin), srážení (fibrinogen), modulace imunity.</p>
<table><tr><th>Druh</th><th>Hlavní (velké) RAF</th></tr>
<tr><td>pes</td><td>CRP, SAA</td></tr><tr><td>kočka</td><td>SAA, α₁-kyselý glykoprotein</td></tr>
<tr><td>skot</td><td>haptoglobin, SAA (fibrinogen)</td></tr><tr><td>kůň</td><td>SAA, fibrinogen</td></tr><tr><td>prase</td><td>haptoglobin, CRP, pig-MAP</td></tr></table>
<p><b>Využití:</b> časný, citlivý, ale nespecifický ukazatel zánětu; sledování léčby (CRP rychle klesá při zlepšení).</p>`]
  ],
  quiz: [
    ["Které cytokiny spouštějí tvorbu proteinů akutní fáze?", ["IL-1, IL-6, TNF-α", "IL-4, IL-10", "interferon α", "erytropoetin"], "IL-6 hlavně."],
    ["Hlavní protein akutní fáze u psa je:", ["CRP", "SAA", "haptoglobin", "fibrinogen"], "U koček SAA a AGP."],
    ["Který je negativní protein akutní fáze?", ["albumin", "haptoglobin", "fibrinogen", "CRP"], "Také transferin."],
    ["Co dělá haptoglobin?", ["váže volný hemoglobin", "váže volný hem", "přenáší železo", "inhibuje trypsin"], "Hemopexin váže hem."],
    ["Kde se proteiny akutní fáze tvoří?", ["v hepatocytech", "v neutrofilech", "v ledvinách", "v kostní dřeni"], "Na podnět cytokinů."]
  ],
  exam: R`<ol><li><b>Definice:</b> plazmatické bílkoviny, jejichž koncentrace se mění při zánětu/poškození; tvoří je játra po IL-1, IL-6, TNF-α (24–48 h).</li>
<li><b>Pozitivní:</b> CRP (opsonizace, komplement; pes), SAA (kočka, kůň, skot), haptoglobin (Hb; skot), AGP (kočka), fibrinogen, ceruloplasmin, α₁-antitrypsin, hemopexin, C3.</li>
<li><b>Negativní:</b> albumin, transferin, transtyretin.</li>
<li><b>Funkce:</b> obrana, vazba Fe/hemu, inhibice proteáz, antioxidace, srážení.</li>
<li><b>Využití:</b> časný nespecifický marker zánětu, monitoring léčby.</li></ol>`,
  cards: [
    ["Hlavní RAF podle druhu", R`Pes CRP; kočka SAA, AGP; skot haptoglobin, SAA; kůň SAA, fibrinogen.`, 1],
    ["Pozitivní vs. negativní RAF", R`↑ CRP, SAA, haptoglobin, AGP, fibrinogen, ceruloplasmin · ↓ albumin, transferin.`, 0]
  ]
});

BQ(2, {
  n: 70, kind: "Krev", t: "Imunoglobuliny",
  task: "Imunoglobuliny – charakteristika, struktura (podrobně IgG), třídy a jejich význam.",
  idea: R`Imunoglobuliny (protilátky) jsou <b>glykoproteiny</b> z plazmatických buněk ve tvaru <b>Y</b>: 2 těžké + 2 lehké řetězce spojené disulfidy. Ramena (<b>Fab</b>) vážou antigen, noha (<b>Fc</b>) mluví s buňkami a komplementem. Třídy: <b>IgG, IgM, IgA, IgE, IgD</b>.`,
  learn: [
    ["Struktura IgG", R`<ul><li><b>2 těžké (H) a 2 lehké (L) řetězce</b> spojené <b>disulfidovými můstky</b>; lehké typu κ nebo λ; těžký řetězec určuje třídu (γ, μ, α, ε, δ).</li>
<li>Každý řetězec má <b>variabilní (V)</b> doménu na N-konci (váže antigen – „klíč“) a <b>konstantní (C)</b> domény. IgG: L = V + C, H = V + 3 C.</li>
<li><b>Pantová oblast</b> dává ramenům ohebnost.</li>
<li><b>Papain</b> rozštěpí IgG na 2 <b>Fab</b> (vazba antigenu) a 1 <b>Fc</b> (vazba na Fc receptory fagocytů, komplement, přenos).</li>
<li>Glykosylace na Fc.</li></ul>
<p><b>Funkce:</b> <b>neutralizace</b> toxinů a virů, <b>opsonizace</b> (usnadní fagocytózu), <b>aktivace komplementu</b>, aglutinace, ADCC; diagnostika (sérologie).</p>`],
    ["Třídy", R`<table><tr><th>Třída</th><th>Tvar</th><th>Význam</th></tr>
<tr><td><b>IgG</b></td><td>monomer</td><td>nejvíc v séru (~75 %), <b>sekundární odpověď</b>, opsonizace, komplement; u člověka a šelem částečně placentou, <b>u přežvýkavců, koní, prasat jen kolostrem</b></td></tr>
<tr><td><b>IgM</b></td><td>pentamer</td><td><b>primární odpověď</b> (první), nejsilnější aktivátor komplementu, aglutinace</td></tr>
<tr><td><b>IgA</b></td><td>dimer (sekreční, s J-řetězcem a sekreční komponentou)</td><td><b>slizniční imunita</b> (sliny, slzy, mléko, střevo)</td></tr>
<tr><td><b>IgE</b></td><td>monomer</td><td>alergie (váže se na žírné buňky a bazofily → histamin), obrana proti <b>helmintům</b></td></tr>
<tr><td><b>IgD</b></td><td>monomer</td><td>receptor na povrchu B-lymfocytů</td></tr></table>
<p><b>Praxe:</b> <b>selhání pasivního přenosu</b> u telat a hříbat (málo kolostra) → měří se IgG, celkový protein, GGT; enterocyty novorozence přijímají Ig jen prvních ~24 h.</p>`]
  ],
  quiz: [
    ["Která část protilátky váže antigen?", ["Fab (variabilní domény)", "Fc", "pantová oblast", "J-řetězec"], "Fc váže receptory a komplement."],
    ["Která třída je pentamer a objeví se jako první?", ["IgM", "IgG", "IgA", "IgE"], "Primární odpověď."],
    ["Slizniční imunitu zajišťuje hlavně:", ["IgA", "IgG", "IgM", "IgD"], "Sekreční dimer."],
    ["IgE se uplatní při:", ["alergii a parazitózách", "slizniční imunitě", "primární odpovědi", "přenosu přes placentu u skotu"], "Žírné buňky, histamin."],
    ["Jak dostane tele imunoglobuliny?", ["kolostrem v prvních hodinách", "placentou", "samo je tvoří od narození", "z mléka po 1 týdnu"], "Epitheliochoriální placenta."]
  ],
  exam: R`<ol><li><b>Charakteristika:</b> glykoproteiny, γ-globuliny, z plazmatických buněk; specifická humorální imunita.</li>
<li><b>Struktura IgG:</b> 2 H + 2 L řetězce, disulfidy; V a C domény; Fab (antigen) a Fc (receptory, komplement); pant; κ/λ.</li>
<li><b>Funkce:</b> neutralizace, opsonizace, komplement, aglutinace, ADCC.</li>
<li><b>Třídy:</b> IgG (sekundární, nejhojnější), IgM (pentamer, primární), IgA (slizniční), IgE (alergie, helminti), IgD (B-buňky).</li>
<li><b>Praxe:</b> kolostrum, selhání pasivního přenosu.</li></ol>`,
  cards: [
    ["Třídy imunoglobulinů", R`IgG – sekundární, nejvíc; IgM – pentamer, první; IgA – sliznice; IgE – alergie, helminti; IgD – B-buňky.`, 1],
    ["Fab × Fc", R`Fab váže antigen (variabilní domény). Fc váže Fc-receptory fagocytů a komplement.`, 0]
  ]
});

BQ(2, {
  n: 71, kind: "Krev", t: "Erytrocyty",
  task: "Erytrocyty – funkce, metabolické dráhy, specifika metabolismu, antioxidační enzymy.",
  idea: R`Savčí erytrocyt je „taška s hemoglobinem“ bez jádra a <b>bez mitochondrií</b>: energii má jen z <b>anaerobní glykolýzy</b> (→ laktát), z odbočky dělá <b>2,3-BPG</b> a z <b>pentózového cyklu NADPH</b> na obnovu glutathionu. Chrání ho SOD, kataláza, glutathionperoxidáza a methemoglobinreduktáza.`,
  learn: [
    ["Funkce a specifika", R`<p><b>Funkce:</b> transport O₂ (98 % na Hb) a CO₂ (karbaminohemoglobin, HCO₃⁻ přes <b>karboanhydrázu</b>), pufr (Hb), 2,3-BPG, iontová rovnováha (Na⁺/K⁺-ATPáza, <b>Cl⁻/HCO₃⁻ výměník</b> – chloridový posun).</p>
<p><b>Specifika:</b> savčí zralý erytrocyt <b>nemá jádro ani mitochondrie</b> (ptáci, plazi, ryby mají jádro) → nemůže syntetizovat bílkoviny, nemá Krebsův cyklus ani β-oxidaci. Retikulocyt ještě mitochondrie má a dělá hem. Žije ~120 dní (pes ~110, kočka ~70, kůň ~145, skot ~160).</p>
<p>Glukózu přijímá přes <b>GLUT1</b> nezávisle na inzulinu.</p>`],
    ["Metabolické dráhy", R`${KR.chain([["glukóza (GLUT1)", "hexokináza"], ["glukóza-6-P", "→ 10 % pentózový cyklus → NADPH", 0], ["… glykolýza …", ""], ["1,3-BPG", "odbočka: BPG-mutáza → 2,3-BPG", 0], ["pyruvát → LAKTÁT", "LDH, obnova NAD⁺", 1]], "Energetika erytrocytu")}
<ul><li><b>anaerobní glykolýza</b> (~90 %) → 2 ATP (pumpy, tvar) + NADH (methemoglobinreduktáza)</li>
<li><b>Rapoport-Lueberingův zkrat</b> → <b>2,3-BPG</b> (snižuje afinitu Hb k O₂)</li>
<li><b>pentózový cyklus</b> → <b>NADPH</b> → glutathionreduktáza → redukovaný glutathion</li></ul>`],
    ["Antioxidační enzymy", R`<p>Erytrocyt je plný kyslíku a železa → velké riziko oxidace. Obrana:</p>
<ul><li><b>SOD</b> (Cu/Zn): superoxid → H₂O₂</li><li><b>kataláza</b>: H₂O₂ → H₂O + O₂</li>
<li><b>glutathionperoxidáza</b> (Se) + <b>glutathionreduktáza</b> (NADPH)</li>
<li><b>methemoglobinreduktáza</b> (NADH-cytochrom-b₅-reduktáza): Fe³⁺ → Fe²⁺</li></ul>
<p><b>Praxe:</b> když obrana nestačí → <b>Heinzova tělíska</b> (sražený oxidovaný Hb), methemoglobinémie, hemolýza: cibule a česnek (psi, kočky), paracetamol (kočky – mají Hb s 8 –SH skupinami, citlivé), zinek, měď (ovce), javor (koně), deficit G6PD.</p>`]
  ],
  quiz: [
    ["Jak získává zralý savčí erytrocyt ATP?", ["anaerobní glykolýzou", "oxidační fosforylací", "β-oxidací", "Krebsovým cyklem"], "Nemá mitochondrie."],
    ["Zdroj NADPH v erytrocytu je:", ["pentózový cyklus", "jablečný enzym", "isocitrát-DH", "glykolýza"], "Pro obnovu glutathionu."],
    ["Co jsou Heinzova tělíska?", ["sražený oxidovaný hemoglobin", "zbytky jádra", "železité inkluze", "parazité"], "Cibule, paracetamol."],
    ["Který enzym vrací Fe³⁺ methemoglobinu na Fe²⁺?", ["methemoglobinreduktáza (cyt-b₅-reduktáza)", "kataláza", "SOD", "karboanhydráza"], "Potřebuje NADH z glykolýzy."],
    ["Glukóza vstupuje do erytrocytu přes:", ["GLUT1 nezávisle na inzulinu", "GLUT4 s inzulinem", "SGLT1", "difuzí"], "Erytrocyt nezávisí na inzulinu."]
  ],
  exam: R`<ol><li><b>Funkce:</b> O₂, CO₂ (karboanhydráza, chloridový posun), pufr, 2,3-BPG, iontová rovnováha.</li>
<li><b>Specifika:</b> bez jádra a mitochondrií (savci), GLUT1, 120 dní.</li>
<li><b>Dráhy:</b> anaerobní glykolýza → laktát, ATP, NADH; 2,3-BPG zkrat; pentózový cyklus → NADPH.</li>
<li><b>Antioxidační enzymy:</b> SOD, kataláza, GPx (Se), glutathionreduktáza (NADPH), methemoglobinreduktáza (NADH).</li>
<li><b>Praxe:</b> Heinzova tělíska, methemoglobinémie, hemolýza (cibule, paracetamol u koček).</li></ol>`,
  cards: [
    ["Metabolismus erytrocytu", R`Anaerobní glykolýza (ATP, laktát), 2,3-BPG zkrat, pentózový cyklus (NADPH → glutathion).`, 1],
    ["Antioxidační enzymy erytrocytu", R`SOD, kataláza, glutathionperoxidáza, glutathionreduktáza, methemoglobinreduktáza.`, 2]
  ]
});

BQ(2, {
  n: 72, kind: "Krev", t: "Hemoproteiny, syntéza hemu",
  task: "Hemoproteiny – význam, funkce. Syntéza hemu (regulace).",
  idea: R`Hem = <b>porfyrinový kruh se železem</b>; hemoproteiny s ním nesou kyslík (Hb, Mb), přenášejí elektrony (cytochromy) a rozkládají peroxidy (kataláza, peroxidázy). Hem se staví ze <b>sukcinyl-CoA a glycinu</b>; klíčový enzym <b>ALA-syntáza</b> brzdí sám hem. Poruchy = porfyrie.`,
  learn: [
    ["Hemoproteiny", R`<table><tr><th>Hemoprotein</th><th>Funkce</th></tr>
<tr><td>hemoglobin, myoglobin, neuroglobin</td><td>transport a zásoba O₂</td></tr>
<tr><td>cytochromy a, b, c</td><td>přenos e⁻ v dýchacím řetězci</td></tr>
<tr><td>cytochrom P450, b₅</td><td>hydroxylace, detoxikace, steroidy</td></tr>
<tr><td>kataláza, peroxidázy, myeloperoxidáza</td><td>rozklad H₂O₂; HOCl v neutrofilech</td></tr>
<tr><td>NO-syntáza, guanylátcykláza</td><td>NO, signalizace</td></tr></table>`],
    ["Syntéza hemu", R`<p><b>Kde:</b> 70–80 % <b>erytroidní buňky kostní dřeně</b>, ~15 % játra (cytochromy); začátek a konec v <b>mitochondrii</b>, střed v cytosolu.</p>
${KR.chain([["sukcinyl-CoA + glycin", "ALA-SYNTÁZA (PLP, mitochondrie) – regulační", 0], ["δ-aminolevulová kyselina (ALA)", "ALA-dehydratáza (Zn; olovo ji inhibuje)"], ["porfobilinogen (2 ALA)", "4× → hydroxymethylbilan → uroporfyrinogen III"], ["koproporfyrinogen III", "mitochondrie: → protoporfyrin IX"], ["protoporfyrin IX + Fe²⁺", "ferochelatáza (olovo inhibuje)", 0], ["HEM", "", 1]], "Syntéza hemu (8 enzymů)")}
<p><b>Regulace:</b> <b>hem</b> (a hemin) zpětnovazebně brzdí ALA-syntázu (v játrech represí, v erytroidních buňkách řídí Fe a erytropoetin). Léky indukující P450 zvyšují ALA-syntázu v játrech.</p>
<p><b>Poruchy:</b> <b>porfyrie</b> (hromadění porfyrinů – fotosenzitivita, červené zuby a kosti u skotu: kongenitální erytropoetická porfyrie); <b>otrava olovem</b> (blokuje ALA-dehydratázu a ferochelatázu → anémie, bazofilní tečkování); deficit B6 nebo Fe → anémie.</p>`]
  ],
  quiz: [
    ["Ze kterých látek začíná syntéza hemu?", ["sukcinyl-CoA a glycin", "acetyl-CoA a glycin", "glutamát a sukcinyl-CoA", "serin a palmitoyl-CoA"], "ALA-syntáza."],
    ["Regulační enzym syntézy hemu je:", ["ALA-syntáza", "ferochelatáza", "ALA-dehydratáza", "hemoxygenáza"], "Kofaktor PLP; brzdí ho hem."],
    ["Které enzymy inhibuje olovo?", ["ALA-dehydratázu a ferochelatázu", "ALA-syntázu", "hemoxygenázu", "katalázu"], "Anémie, bazofilní tečkování."],
    ["Kde probíhá poslední krok (vložení Fe)?", ["v mitochondrii", "v cytosolu", "v ER", "v lysozomu"], "Ferochelatáza."],
    ["Který hemoprotein tvoří HOCl?", ["myeloperoxidáza", "kataláza", "cytochrom c", "myoglobin"], "Respirační vzplanutí neutrofilů."]
  ],
  exam: R`<ol><li><b>Hem:</b> protoporfyrin IX + Fe²⁺.</li>
<li><b>Hemoproteiny:</b> Hb, Mb, neuroglobin (O₂); cytochromy (e⁻); P450; kataláza, peroxidázy, MPO; NOS.</li>
<li><b>Syntéza:</b> kostní dřeň, játra; mitochondrie + cytosol; sukcinyl-CoA + Gly → ALA (ALA-syntáza, PLP) → porfobilinogen (ALA-dehydratáza) → hydroxymethylbilan → uroporfyrinogen III → koproporfyrinogen III → protoporfyrin IX → + Fe²⁺ (ferochelatáza) → hem.</li>
<li><b>Regulace:</b> hem brzdí ALA-syntázu.</li>
<li><b>Poruchy:</b> porfyrie, olovo.</li></ol>`,
  cards: [
    ["Syntéza hemu – začátek a konec", R`Sukcinyl-CoA + glycin → ALA (ALA-syntáza, PLP, mitochondrie) … protoporfyrin IX + Fe²⁺ → hem (ferochelatáza).`, 1],
    ["Olovo a hem", R`Inhibuje ALA-dehydratázu a ferochelatázu → anémie.`, 1]
  ]
});

BQ(2, {
  n: 73, kind: "Krev", t: "Hemoglobin, myoglobin, neuroglobin",
  task: "Hemoglobin (funkce, struktura, typy), myoglobin, neuroglobin.",
  idea: R`<b>Hemoglobin</b> je tetramer (α₂β₂, 4 hemy) s <b>kooperativní</b> vazbou O₂ → <b>sigmoidní</b> disociační křivka; afinitu snižuje H⁺, CO₂, 2,3-BPG a teplota (<b>Bohrův efekt</b>). <b>Myoglobin</b> je monomer ve svalu s vyšší afinitou (hyperbola) – zásobárna O₂. <b>Neuroglobin</b> chrání neurony.`,
  learn: [
    ["Hemoglobin: tým čtyř", R`<ul><li><b>Struktura:</b> tetramer <b>2α + 2β</b>, každý řetězec s jedním <b>hemem</b> (Fe²⁺) v hydrofobní kapse → váže 4 O₂.</li>
<li><b>Kooperativita:</b> navázání prvního O₂ změní tvar (T „napjatý“ → R „uvolněný“) a další se váží snáz → <b>sigmoidní křivka</b>. V plicích se naplní, v tkáních ochotně vydá.</li>
<li><b>Bohrův efekt:</b> v tkáních víc H⁺ a CO₂ → nižší afinita → Hb pustí O₂. Totéž dělá <b>2,3-BPG</b> a teplota.</li>
<li><b>Transport CO₂</b> (~23 %) jako karbaminohemoglobin (na aminoskupinách, ne na Fe) a <b>pufr</b> (histidiny).</li></ul>
<p><b>Typy:</b> embryonální, <b>fetální HbF</b> (α₂γ₂ – vyšší afinita, „přetáhne“ O₂ od matky), dospělý HbA. Patologické: <b>karboxyhemoglobin</b> (CO, ~200× pevněji), <b>methemoglobin</b> (Fe³⁺ – dusitany, chlorečnany; léčba methylenová modř), <b>glykovaný Hb</b> (dlouhodobá glykémie).</p>`],
    ["Myoglobin a neuroglobin", R`<div class="cards"><div class="card"><h4>Myoglobin</h4><p><b>Monomer</b>, 1 hem, v kosterním a srdečním svalu. <b>Vyšší afinita</b> k O₂ → <b>hyperbolická</b> křivka; přebírá O₂ od Hb a uvolní ho, až když je v buňce opravdu málo kyslíku → zásobárna. Hodně ho mají potápějící se savci a koně. Při rabdomyolýze → <b>myoglobinurie</b> (hnědá moč, poškozuje ledviny).</p></div>
<div class="card"><h4>Neuroglobin</h4><p>Monomer v <b>neuronech</b> a sítnici; vysoká afinita; chrání před hypoxií a oxidačním stresem (lapač NO a ROS).</p></div></div>
<p>Pomůcka: <b>Hb = kamion</b> (rozváží, pustí tam, kde je potřeba), <b>Mb = sklad</b> (drží, pustí až v nouzi).</p>`]
  ],
  quiz: [
    ["Proč má Hb sigmoidní disociační křivku?", ["kooperativní vazba O₂ mezi podjednotkami", "má jen jeden hem", "váže CO₂ na Fe", "je to monomer"], "T → R přechod."],
    ["Bohrův efekt znamená:", ["pokles afinity Hb k O₂ při poklesu pH a vzestupu CO₂", "vzestup afinity při acidóze", "vazbu CO na Hb", "vazbu 2,3-BPG na myoglobin"], "V tkáních Hb pustí O₂."],
    ["Myoglobin má oproti Hb:", ["vyšší afinitu a hyperbolickou křivku", "nižší afinitu a sigmoidní křivku", "4 hemy", "vazbu 2,3-BPG"], "Zásobárna O₂ ve svalu."],
    ["Methemoglobin obsahuje:", ["Fe³⁺ a neváže O₂", "Fe²⁺ s CO", "glukózu na globinu", "dva hemy navíc"], "Dusitany, chlorečnany."],
    ["Fetální hemoglobin má:", ["vyšší afinitu k O₂ (α₂γ₂)", "nižší afinitu", "β-řetězce místo α", "žádný hem"], "Slabě váže 2,3-BPG."]
  ],
  exam: R`<ol><li><b>Hb struktura:</b> α₂β₂, 4 hemy (Fe²⁺), kapsa.</li>
<li><b>Funkce:</b> O₂ (kooperativita, T/R, sigmoidní křivka), CO₂ (karbamino), pufr; Bohrův efekt, 2,3-BPG, teplota.</li>
<li><b>Typy:</b> embryonální, HbF (α₂γ₂, vyšší afinita), HbA; COHb, metHb (Fe³⁺), glykovaný Hb.</li>
<li><b>Myoglobin:</b> monomer, sval, vyšší afinita, hyperbola, zásoba O₂; myoglobinurie.</li>
<li><b>Neuroglobin:</b> neurony, ochrana při hypoxii.</li></ol>`,
  cards: [
    ["Hemoglobin vs. myoglobin", R`Hb: tetramer, sigmoidní křivka, transport. Mb: monomer, hyperbola, vyšší afinita, zásoba ve svalu.`, 1],
    ["Co snižuje afinitu Hb k O₂", R`↓ pH (H⁺), ↑ CO₂ (Bohrův efekt), ↑ 2,3-BPG, ↑ teplota.`, 0]
  ]
});

BQ(2, {
  n: 74, kind: "Krev", t: "Katabolismus hemoglobinu, bilirubin",
  task: "Katabolismus hemoglobinu, metabolismus a diagnostický význam bilirubinu.",
  idea: R`Starý erytrocyt sní makrofág: globin → aminokyseliny, železo → recyklace, hem → <b>biliverdin → bilirubin</b>. Nekonjugovaný (nepřímý) bilirubin jede na <b>albuminu</b> do jater, tam se <b>glukuronidací</b> stane konjugovaným (přímým) a odchází žlučí; ve střevě z něj bakterie udělají <b>urobilinogen a sterkobilin</b>.`,
  learn: [
    ["Cesta bilirubinu", R`${KR.chain([["hem (z Hb starých erytrocytů)", "HEMOXYGENÁZA (makrofágy, slezina) → Fe, CO", 0], ["biliverdin (zelený)", "biliverdinreduktáza (NADPH)"], ["NEKONJUGOVANÝ bilirubin", "krev, na albuminu → hepatocyt (ligandin)"], ["KONJUGOVANÝ bilirubin (diglukuronid)", "UDP-glukuronosyltransferáza (ER) → žluč", 1], ["střevo: urobilinogen", "→ sterkobilin (stolice), část zpět krví → moč", 2]], "Katabolismus hemu")}
<table><tr><th></th><th>Nekonjugovaný (nepřímý)</th><th>Konjugovaný (přímý)</th></tr>
<tr><td>rozpustnost</td><td>v tucích, ne ve vodě</td><td>ve vodě</td></tr><tr><td>v krvi</td><td>na albuminu</td><td>volně</td></tr>
<tr><td>do moči</td><td>ne</td><td>ano (bilirubinurie)</td></tr><tr><td>toxicita</td><td>prochází HEB (jádrový ikterus novorozenců)</td><td>netoxický</td></tr></table>`],
    ["Ikterus a diagnostika", R`<p><b>Hyperbilirubinémie</b> → <b>ikterus</b> (žluté sliznice, skléry; viditelný od ~35 µmol/l).</p>
<table><tr><th>Typ</th><th>Příčina</th><th>Co převládá</th></tr>
<tr><td><b>prehepatální</b></td><td>hemolýza (IMHA, babezióza, leptospiróza, otravy Cu, cibule)</td><td>nekonjugovaný; anémie</td></tr>
<tr><td><b>hepatální</b></td><td>hepatitida, cirhóza, lipidóza koček</td><td>obojí; ↑ ALT</td></tr>
<tr><td><b>posthepatální</b></td><td>obstrukce žlučovodu (kámen, nádor, pankreatitida)</td><td>konjugovaný; ↑ ALP, GGT; acholická stolice, v moči není urobilinogen</td></tr></table>
<p><b>Druhové zvláštnosti:</b> psi mají nízký ledvinný práh → <b>malá bilirubinurie je u psů normální</b> (u koček vždy patologická). <b>Koně</b> mají při hladovění fyziologicky vyšší nekonjugovaný bilirubin. Ptáci a plazi tvoří hlavně <b>biliverdin</b> (zelené urany).</p>`]
  ],
  quiz: [
    ["Enzym, který otevírá hemový kruh:", ["hemoxygenáza", "biliverdinreduktáza", "UDP-glukuronosyltransferáza", "ferochelatáza"], "Uvolní Fe a CO."],
    ["Nekonjugovaný bilirubin je v krvi vázán na:", ["albumin", "haptoglobin", "transferin", "hemopexin"], "Nerozpustný ve vodě."],
    ["Který bilirubin se objeví v moči?", ["konjugovaný", "nekonjugovaný", "oba", "žádný"], "Je rozpustný ve vodě."],
    ["Hemolytická anémie způsobí hlavně:", ["prehepatální ikterus s nekonjugovaným bilirubinem", "posthepatální ikterus", "acholickou stolici", "pokles bilirubinu"], "Játra nestíhají konjugovat."],
    ["U kterého druhu je malá bilirubinurie fyziologická?", ["pes", "kočka", "kůň", "skot"], "U koček vždy patologická."]
  ],
  exam: R`<ol><li><b>Katabolismus Hb:</b> makrofágy (slezina, játra, dřeň); globin → AK, Fe → feritin/transferin, hem → hemoxygenáza → biliverdin + CO → biliverdinreduktáza → bilirubin.</li>
<li><b>Transport:</b> nekonjugovaný na albuminu → hepatocyt → glukuronidace (UGT, ER) → konjugovaný → žluč.</li>
<li><b>Střevo:</b> urobilinogen → sterkobilin; enterohepatální oběh, moč.</li>
<li><b>Diagnostika:</b> pre-, intra-, posthepatální ikterus; frakce; druhové rozdíly (pes bilirubinurie, kůň, ptáci biliverdin).</li></ol>`,
  cards: [
    ["Nepřímý vs. přímý bilirubin", R`Nepřímý: nekonjugovaný, na albuminu, ne v moči. Přímý: konjugovaný (glukuronid), ve vodě rozpustný, do moči.`, 0],
    ["Typy ikteru", R`Prehepatální (hemolýza), hepatální (hepatitida), posthepatální (obstrukce, ↑ ALP/GGT).`, 1]
  ]
});

BQ(2, {
  n: 75, kind: "Krev", t: "Leukocyty",
  task: "Leukocyty – funkce, metabolické dráhy, specifika (fagocytóza, respirační vzplanutí).",
  idea: R`Leukocyty jsou ochranka: <b>neutrofily</b> (první linie proti bakteriím), eozinofily (paraziti, alergie), bazofily (histamin), monocyty/<b>makrofágy</b>, lymfocyty. Fagocyty zabíjí <b>respiračním vzplanutím</b>: <b>NADPH-oxidáza</b> dělá superoxid, <b>myeloperoxidáza</b> HOCl. Energii berou hlavně z glykolýzy, NADPH z pentózového cyklu.`,
  learn: [
    ["Typy a odchylky", R`<table><tr><th>Buňka</th><th>Funkce</th><th>↑ / ↓</th></tr>
<tr><td><b>neutrofil</b> (pes, kočka, kůň nejvíc)</td><td>fagocytóza bakterií, první linie</td><td>↑ akutní bakteriální zánět, stres, kortikoidy; ↓ sepse, parvoviróza</td></tr>
<tr><td><b>eozinofil</b></td><td>paraziti, alergie (peroxidáza, MBP)</td><td>↑ parazitóza, alergie; ↓ stres, kortikoidy</td></tr>
<tr><td><b>bazofil</b></td><td>histamin, heparin, receptor IgE</td><td>↑ parazitóza, hypersenzitivita</td></tr>
<tr><td><b>monocyt → makrofág</b></td><td>fagocytóza, prezentace antigenu, cytokiny</td><td>↑ chronický zánět, kortikoidy</td></tr>
<tr><td><b>lymfocyty</b> (T, B, NK)</td><td>specifická imunita; u skotu nejpočetnější</td><td>↑ chronické infekce, leukémie; ↓ stres, virózy</td></tr></table>
<p><b>Stresový leukogram</b> (kortizol): neutrofilie, lymfopenie, eozinopenie, monocytóza.</p>`],
    ["Fagocytóza a respirační vzplanutí", R`${KR.chain([["rozpoznání (opsoniny: IgG, C3b)", "pohlcení"], ["fagozom + lysozom = fagolyzozom", "spotřeba O₂ prudce ↑"], ["NADPH-oxidáza: O₂ + NADPH → O₂•⁻", "SOD", 0], ["H₂O₂", "myeloperoxidáza + Cl⁻", 0], ["HOCl (chlornan) – zabije bakterii", "", 3]], "Respirační vzplanutí neutrofilu")}
<ul><li><b>Metabolismus:</b> neutrofil má málo mitochondrií → energie z <b>glykolýzy</b> (i v kyselém, hypoxickém zánětu); <b>pentózový cyklus</b> dodává NADPH pro NADPH-oxidázu; glykogen jako zásoba.</li>
<li>Kromě ROS zabíjejí <b>lysozomální enzymy</b> (proteázy, lysozym, elastáza), laktoferin, defensiny, NET (extracelulární pasti z DNA).</li>
<li>Proteázy z neutrofilů tlumí <b>antiproteázy</b> plazmy (α₁-antitrypsin) – poměr určuje míru poškození tkáně.</li>
<li><b>Porucha:</b> chronická granulomatózní nemoc (defekt NADPH-oxidázy), leukocytární adhezní deficit (irští setři, holštýnský skot – BLAD).</li></ul>`]
  ],
  quiz: [
    ["Který enzym spouští respirační vzplanutí?", ["NADPH-oxidáza", "kataláza", "SOD", "xantinoxidáza"], "O₂ → superoxid."],
    ["Co tvoří myeloperoxidáza?", ["HOCl z H₂O₂ a Cl⁻", "superoxid", "NO", "H₂O₂ ze superoxidu"], "Hlavní baktericidní oxidant."],
    ["Odkud má neutrofil NADPH?", ["z pentózového cyklu", "z β-oxidace", "z Krebsova cyklu", "z glukoneogeneze"], "Glykolýza dá ATP."],
    ["Stresový leukogram zahrnuje:", ["neutrofilii, lymfopenii, eozinopenii", "neutropenii a lymfocytózu", "eozinofilii", "bazofilii"], "Účinek kortizolu."],
    ["Eozinofilie typicky provází:", ["parazitózy a alergie", "akutní bakteriální zánět", "stres", "parvovirózu"], "IgE, helminti."]
  ],
  exam: R`<ol><li><b>Typy a funkce:</b> neutrofily, eozinofily, bazofily, monocyty/makrofágy, lymfocyty (T, B, NK); odchylky.</li>
<li><b>Metabolismus:</b> glykolýza (málo mitochondrií), pentózový cyklus (NADPH), glykogen.</li>
<li><b>Fagocytóza:</b> opsonizace, pohlcení, fagolyzozom, lysozomální enzymy.</li>
<li><b>Respirační vzplanutí:</b> NADPH-oxidáza → O₂•⁻ → SOD → H₂O₂ → MPO → HOCl.</li>
<li>Antiproteázy (α₁-antitrypsin); stresový leukogram; defekty (BLAD).</li></ol>`,
  cards: [
    ["Respirační vzplanutí", R`NADPH-oxidáza (O₂ → O₂•⁻) → SOD (H₂O₂) → myeloperoxidáza (HOCl). NADPH z pentózového cyklu.`, 1],
    ["Stresový leukogram", R`Neutrofilie, lymfopenie, eozinopenie, monocytóza (kortizol).`, 0]
  ]
});

BQ(2, {
  n: 76, kind: "Acidobazická rovnováha", t: "Acidobazická rovnováha – princip, nárazníkové systémy",
  task: "Acidobazická rovnováha – princip, nárazníkové systémy.",
  idea: R`Krev drží <b>pH 7,35–7,45</b>. Okamžitě pomáhají <b>pufry</b> (hydrogenuhličitanový – nejdůležitější, hemoglobinový, fosfátový, bílkovinný), za minuty <b>plíce</b> (CO₂), za hodiny až dny <b>ledviny</b> (H⁺, HCO₃⁻). Poruchy jsou metabolické (HCO₃⁻) nebo respirační (pCO₂).`,
  learn: [
    ["Princip a tři obranné linie", R`<p>Pufr = slabá kyselina a její sůl, které „spolknou“ přidaný H⁺ nebo OH⁻ a pH se změní jen málo.</p>
<p class="mono">pH = 6,1 + log ( [HCO₃⁻] / 0,03 · pCO₂ )   (Hendersonova–Hasselbalchova rovnice)</p>
<p>Čitatel (HCO₃⁻) řídí <b>ledviny</b> = metabolická složka; jmenovatel (pCO₂) řídí <b>plíce</b> = respirační složka. Normálně je poměr HCO₃⁻ : H₂CO₃ = <b>20 : 1</b>.</p>
<ol><li><b>pufry</b> – okamžitě</li><li><b>plíce</b> – minuty (ventilace, vydýchání CO₂)</li><li><b>ledviny</b> – hodiny až dny (vylučování H⁺, resorpce/tvorba HCO₃⁻)</li></ol>`],
    ["Nárazníkové systémy", R`<table><tr><th>Pufr</th><th>Reakce</th><th>Kde je důležitý</th></tr>
<tr><td><b>hydrogenuhličitanový</b></td><td>CO₂ + H₂O ⇄ H₂CO₃ ⇄ H⁺ + HCO₃⁻ (karboanhydráza)</td><td>plazma, ECT – <b>nejdůležitější</b> (otevřený systém: CO₂ vydýcháme)</td></tr>
<tr><td><b>hemoglobinový</b></td><td>histidiny Hb vážou H⁺; deoxyHb lepší pufr</td><td>erytrocyty</td></tr>
<tr><td><b>fosfátový</b></td><td>H₂PO₄⁻ ⇄ H⁺ + HPO₄²⁻</td><td>intracelulárně, <b>moč</b></td></tr>
<tr><td><b>bílkovinný</b></td><td>–COOH, –NH₂, His</td><td>intracelulárně, plazma (albumin)</td></tr></table>
<p><b>Poruchy:</b></p>
<table><tr><th></th><th>Primární změna</th><th>Kompenzace</th><th>Příklad</th></tr>
<tr><td>metabolická acidóza</td><td>↓ HCO₃⁻</td><td>hyperventilace ↓ pCO₂</td><td>ketoacidóza, laktát, průjem, CKD, bachorová acidóza</td></tr>
<tr><td>metabolická alkalóza</td><td>↑ HCO₃⁻</td><td>hypoventilace</td><td>zvracení, dislokace slezu (hypochloremická)</td></tr>
<tr><td>respirační acidóza</td><td>↑ pCO₂</td><td>ledviny ↑ HCO₃⁻</td><td>hypoventilace, anestezie</td></tr>
<tr><td>respirační alkalóza</td><td>↓ pCO₂</td><td>ledviny ↓ HCO₃⁻</td><td>hyperventilace, horko, bolest</td></tr></table>
<p><b>Parametry:</b> pH, pCO₂, HCO₃⁻, BE (přebytek bazí), <b>aniontové okénko</b> AG = (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) – zvýšené při laktátové a ketoacidóze.</p>`]
  ],
  quiz: [
    ["Nejdůležitější pufr plazmy je:", ["hydrogenuhličitanový", "fosfátový", "hemoglobinový", "amonný"], "Otevřený systém – CO₂ se vydýchá."],
    ["Normální poměr HCO₃⁻ : H₂CO₃ je:", ["20 : 1", "1 : 1", "10 : 1", "1 : 20"], "Při pH 7,4."],
    ["Zvracení obsahu žaludku vede k:", ["metabolické alkalóze", "metabolické acidóze", "respirační acidóze", "respirační alkalóze"], "Ztráta HCl."],
    ["Zvýšené aniontové okénko svědčí o:", ["přítomnosti neměřených aniontů (laktát, ketolátky)", "ztrátě HCO₃⁻ průjmem", "respirační acidóze", "alkalóze"], "Průjem dává normální AG."],
    ["Kde je fosfátový pufr nejvýznamnější?", ["v moči a uvnitř buněk", "v plazmě", "v žaludku", "v žluči"], "Titrovatelná acidita."]
  ],
  exam: R`<ol><li><b>Princip:</b> pH krve 7,35–7,45; Hendersonova–Hasselbalchova rovnice; metabolická (HCO₃⁻) a respirační (pCO₂) složka; 20 : 1.</li>
<li><b>Mechanismy:</b> pufry (okamžitě), plíce (minuty), ledviny (hodiny–dny).</li>
<li><b>Pufry:</b> hydrogenuhličitanový (karboanhydráza, otevřený), hemoglobinový, fosfátový (moč), bílkovinný.</li>
<li><b>Poruchy:</b> metabolická acidóza/alkalóza, respirační acidóza/alkalóza + kompenzace; BE, AG.</li></ol>`,
  cards: [
    ["Nárazníkové systémy krve", R`Hydrogenuhličitanový (hlavní), hemoglobinový, fosfátový, bílkovinný.`, 1],
    ["4 poruchy ABR", R`Metabolická acidóza (↓HCO₃⁻), alkalóza (↑HCO₃⁻); respirační acidóza (↑pCO₂), alkalóza (↓pCO₂).`, 1]
  ]
});

BQ(2, {
  n: 77, kind: "Acidobazická rovnováha", t: "Acidobazická rovnováha – funkce orgánů, surfaktant",
  task: "Acidobazická rovnováha – funkce jednotlivých orgánů v regulaci. Význam a složení surfaktantu.",
  idea: R`ABR hlídají orgány: <b>plíce</b> vydýchají CO₂ (těkavá kyselina), <b>ledviny</b> vylučují H⁺ (jako NH₄⁺ a H₂PO₄⁻) a tvoří HCO₃⁻, <b>játra</b> volí mezi močovinou (spotřebuje HCO₃⁻) a glutaminem, krev pufruje. <b>Surfaktant</b> (hlavně dipalmitoylfosfatidylcholin) brání kolapsu alveolů.`,
  learn: [
    ["Orgány", R`<div class="cards">
<div class="card"><h4>Plíce</h4><p>Odstraňují <b>CO₂</b> (těkavá kyselina). ↓ ventilace → ↑ pCO₂ → acidóza; ↑ ventilace → alkalóza. Rychlá kompenzace metabolických poruch.</p></div>
<div class="card"><h4>Ledviny</h4><ul><li><b>resorpce HCO₃⁻</b> (proximální tubulus, Na⁺/H⁺ antiport, karboanhydráza)</li>
<li><b>vylučování H⁺</b>: navázané na <b>NH₃</b> (glutamináza: glutamin → glutamát + NH₃; NH₃ + H⁺ → NH₄⁺) a na <b>HPO₄²⁻</b> (→ H₂PO₄⁻, titrovatelná acidita); pH moči nesmí pod ~4,5</li>
<li>za každý vyloučený H⁺ vznikne nový HCO₃⁻ do krve</li></ul></div>
<div class="card"><h4>Játra</h4><p><b>Močovinový cyklus</b> spotřebovává HCO₃⁻ (uvolňuje H⁺). Při acidóze játra syntézu močoviny tlumí a dusík posílají jako <b>glutamin</b> → ledviny z něj udělají NH₄⁺ a vyloučí H⁺. Dále laktát → glukoneogeneze, ketolátky.</p></div>
<div class="card"><h4>Krev, kosti, GIT</h4><p>Pufry krve (HCO₃⁻, Hb), kost (uvolní uhličitan při chronické acidóze), žaludek (HCl – zvracení → alkalóza), střevo (HCO₃⁻ – průjem → acidóza); u přežvýkavců sliny (HCO₃⁻) pufrují bachor.</p></div></div>`],
    ["Surfaktant", R`<p>Povrchově aktivní směs vystýlající alveoly; tvoří ho <b>pneumocyty II. typu</b> (lamelární tělíska), stále se vylučuje a recykluje.</p>
<ul><li><b>Složení:</b> ~90 % lipidy – hlavně <b>dipalmitoylfosfatidylcholin</b> (DPPC, lecitin), fosfatidylglycerol, cholesterol; ~10 % <b>surfaktantové proteiny SP-A, B, C, D</b> (SP-A, D – imunita; SP-B, C – rozprostření filmu).</li>
<li><b>Význam:</b> <b>snižuje povrchové napětí</b> → alveoly při výdechu nekolabují (atelektáza), menší práce dýchání, brání edému, imunitní ochrana.</li>
<li>Tvorbu podporují <b>glukokortikoidy</b> (zrání plic na konci březosti); nedostatek u <b>předčasně narozených</b> mláďat → syndrom respirační tísně.</li></ul>`]
  ],
  quiz: [
    ["Jak ledviny vylučují H⁺?", ["jako NH₄⁺ a H₂PO₄⁻", "jako volné H⁺ v neutrální moči", "jako HCO₃⁻", "jako močovinu"], "Amoniak z glutaminu, fosfátový pufr."],
    ["Co udělají játra při acidóze?", ["omezí močovinu a víc dusíku pošlou jako glutamin", "zvýší tvorbu močoviny", "vylučují HCO₃⁻ žlučí", "tvoří víc laktátu"], "Glutamin → ledviny → NH₄⁺."],
    ["Hlavní složka surfaktantu je:", ["dipalmitoylfosfatidylcholin", "sfingomyelin", "cholesterol", "albumin"], "Lecitin."],
    ["Které buňky tvoří surfaktant?", ["pneumocyty II. typu", "pneumocyty I. typu", "alveolární makrofágy", "pohárkové buňky"], "Lamelární tělíska."],
    ["Co urychlí zrání surfaktantu u plodu?", ["glukokortikoidy", "inzulin", "tyroxin v nadbytku", "adrenalin"], "Proto kortikoidy při hrozícím předčasném porodu."]
  ],
  exam: R`<ol><li><b>Plíce:</b> CO₂, ventilace; rychlá kompenzace.</li>
<li><b>Ledviny:</b> resorpce HCO₃⁻ (karboanhydráza, Na⁺/H⁺), vylučování H⁺ jako NH₄⁺ (glutamináza) a H₂PO₄⁻; tvorba nového HCO₃⁻.</li>
<li><b>Játra:</b> močovina (spotřeba HCO₃⁻) × glutamin (při acidóze); laktát, ketolátky.</li>
<li><b>Další:</b> krev (pufry), kost, GIT (zvracení, průjem), sliny přežvýkavců.</li>
<li><b>Surfaktant:</b> pneumocyty II; DPPC, PG, cholesterol, SP-A–D; snižuje povrchové napětí, brání kolapsu; glukokortikoidy; RDS u předčasně narozených.</li></ol>`,
  cards: [
    ["Ledviny a ABR", R`Resorpce HCO₃⁻, vylučování H⁺ jako NH₄⁺ (z glutaminu) a H₂PO₄⁻; nový HCO₃⁻ do krve.`, 0],
    ["Surfaktant", R`Pneumocyty II; DPPC + SP proteiny; snižuje povrchové napětí, brání kolapsu alveolů.`, 1]
  ]
});

BQ(2, {
  n: 78, kind: "Ledviny", t: "Nefron – části, funkce, hormonální regulace",
  task: "Nefron – jednotlivé části a jejich funkce, hormonální regulace.",
  idea: R`Nefron je čistička: <b>glomerulus</b> přefiltruje plazmu (malé molekuly ano, albumin ne), <b>proximální tubulus</b> vrátí většinu (65 % vody, 100 % glukózy a AK), <b>Henleova klička</b> vytvoří koncentrační gradient, <b>distální tubulus a sběrný kanálek</b> dolaďují podle hormonů (ADH, aldosteron, ANP, PTH).`,
  learn: [
    ["Části nefronu", R`${KR.chain([["GLOMERULUS", "filtrace: < ~70 kDa, kladné a neutrální projdou", 0], ["PROXIMÁLNÍ TUBULUS", "resorpce 65 % Na⁺ a vody, 100 % glukózy (práh ~10 mmol/l), AK, HCO₃⁻"], ["HENLEOVA KLIČKA", "sestupná: voda ven; vzestupná: NaCl ven, voda ne"], ["DISTÁLNÍ TUBULUS", "aldosteron, PTH (Ca²⁺)"], ["SBĚRNÝ KANÁLEK", "ADH (akvaporiny), aldosteron", 1]], "Nefron")}
<ul><li><b>Glomerulární filtrace:</b> endotel s póry + bazální membrána (kolagen IV, heparansulfát – záporný náboj) + podocyty. Pasivní, závisí na hydrostatickém a onkotickém tlaku. Albumin (69 kDa, záporný) neprojde → <b>proteinurie</b> = poškození glomerulu.</li>
<li><b>Proximální tubulus:</b> Na⁺/K⁺-ATPáza bazolaterálně táhne Na⁺; s ním kotransport glukózy (SGLT), AK, fosfátu; Na⁺/H⁺ antiport → resorpce HCO₃⁻; secernuje léky; <b>glukoneogeneze</b> a amoniogeneze.</li>
<li><b>Henleova klička:</b> protiproudový multiplikátor → hypertonická dřeň (koncentrace moči). Tlustá vzestupná část: Na⁺-K⁺-2Cl⁻ kotransport (cíl furosemidu).</li>
<li><b>Distální tubulus a sběrný kanálek:</b> fakultativní resorpce podle hormonů.</li></ul>`],
    ["Hormonální regulace", R`<table><tr><th>Hormon</th><th>Odkud</th><th>Účinek v nefronu</th></tr>
<tr><td><b>ADH (vazopresin)</b></td><td>hypotalamus → neurohypofýza</td><td>vkládá <b>akvaporiny</b> do sběrného kanálku → resorpce vody (koncentrovaná moč); i močovina</td></tr>
<tr><td><b>aldosteron</b></td><td>kůra nadledvin (RAAS, K⁺)</td><td>resorpce Na⁺ (a vody), sekrece K⁺ a H⁺</td></tr>
<tr><td><b>ANP, BNP</b></td><td>srdeční síně/komory</td><td>↓ resorpce Na⁺ a vody, ↑ GFR</td></tr>
<tr><td><b>PTH</b></td><td>příštítná tělíska</td><td>↑ resorpce Ca²⁺, ↓ resorpce fosfátu, 1α-hydroxyláza</td></tr>
<tr><td>angiotenzin II</td><td>RAAS</td><td>vazokonstrikce eferentní arterioly (udrží GFR), resorpce Na⁺</td></tr></table>
<p><b>Praxe:</b> centrální diabetes insipidus (chybí ADH) × nefrogenní (ledviny nereagují) → polyurie, hypostenurie; glukosurie nad prahem (diabetes; u koček stresová).</p>`]
  ],
  quiz: [
    ["Proč albumin normálně neprojde glomerulem?", ["je velký (69 kDa) a záporně nabitý", "je kladně nabitý", "je malý", "váže se na podocyty"], "Proteinurie = poškození filtru."],
    ["Kde se resorbuje 100 % glukózy?", ["v proximálním tubulu", "v Henleově kličce", "v distálním tubulu", "ve sběrném kanálku"], "SGLT; práh ~10 mmol/l (pes)."],
    ["Co dělá ADH?", ["vkládá akvaporiny do sběrného kanálku", "zvyšuje resorpci Na⁺", "zvyšuje vylučování K⁺", "snižuje GFR"], "Koncentrace moči."],
    ["Vzestupné raménko Henleovy kličky je:", ["nepropustné pro vodu, resorbuje NaCl", "propustné pro vodu", "místem působení ADH", "místem resorpce glukózy"], "Tvorba osmotického gradientu."],
    ["Aldosteron v distálním nefronu:", ["resorbuje Na⁺ a secernuje K⁺", "resorbuje K⁺", "secernuje Na⁺", "resorbuje Ca²⁺"], "Hyperkalémie při Addisonu."]
  ],
  exam: R`<ol><li><b>Glomerulus:</b> filtrace (endotel, BM, podocyty); velikost a náboj; GFR ovlivňují AT II, ANP, dopamin.</li>
<li><b>Proximální tubulus:</b> 65 % Na⁺/vody, 100 % glukózy a AK, HCO₃⁻, fosfát; Na⁺/K⁺-ATPáza; glukoneogeneze, amoniogeneze.</li>
<li><b>Henleova klička:</b> sestupná propustná pro vodu, vzestupná NaCl (NKCC2); protiproudový multiplikátor.</li>
<li><b>Distální tubulus, sběrný kanálek:</b> fakultativní resorpce; ADH (akvaporiny), aldosteron (Na⁺/K⁺), ANP, PTH (Ca, P).</li></ol>`,
  cards: [
    ["Hormony působící na nefron", R`ADH (voda, akvaporiny), aldosteron (Na⁺ zpět, K⁺ ven), ANP (natriuréza), PTH (Ca zpět, P ven).`, 1],
    ["Proximální tubulus", R`Resorpce 65 % Na⁺ a vody, 100 % glukózy a AK, HCO₃⁻; glukoneogeneze, NH₃.`, 0]
  ]
});

BQ(2, {
  n: 79, kind: "Ledviny", t: "Metabolismus ledvin",
  task: "Metabolismus ledvin (funkce, produkce hormonů, hlavní metabolické dráhy).",
  idea: R`Ledviny nejsou jen filtr: udržují vodu, ionty a ABR, vylučují odpad, vyrábějí hormony (<b>renin, erytropoetin, kalcitriol</b>) a mají vlastní metabolismus – <b>glukoneogenezi</b> (hlavně z glutaminu), <b>amoniogenezi</b>, syntézu argininu a kreatinu (začátek). Kůra žije aerobně z MK a ketolátek, dřeň anaerobně z glukózy.`,
  learn: [
    ["Funkce a hormony", R`<ul><li>tvorba moči, vylučování odpadu (močovina, kreatinin, urát, léky)</li><li>voda, elektrolyty, osmolalita</li><li>ABR (H⁺, HCO₃⁻, NH₄⁺)</li><li>krevní tlak (Na⁺, RAAS)</li></ul>
<table><tr><th>Hormon</th><th>Kde</th><th>Kdy, co dělá</th></tr>
<tr><td><b>renin</b></td><td>juxtaglomerulární buňky</td><td>↓ tlak, ↓ NaCl → angiotenzin → aldosteron</td></tr>
<tr><td><b>erytropoetin</b></td><td>peritubulární intersticiální buňky kůry</td><td>hypoxie → erytropoéza v kostní dřeni (CKD → anémie)</td></tr>
<tr><td><b>kalcitriol</b></td><td>proximální tubulus (1α-hydroxyláza)</td><td>PTH, ↓ P → ↑ Ca a P</td></tr>
<tr><td>prostaglandiny, kininy</td><td>dřeň</td><td>průtok krve ledvinou</td></tr></table>`],
    ["Metabolické dráhy", R`<ul><li><b>Energie:</b> ledviny spotřebují ~10 % O₂ těla (hlavně na Na⁺/K⁺-ATPázu). <b>Kůra</b> – oxidační metabolismus (MK, ketolátky, laktát, glutamin); <b>dřeň</b> (málo O₂) – anaerobní glykolýza.</li>
<li><b>Glukoneogeneze</b> (proximální tubulus): z <b>glutaminu</b> (→ 2-oxoglutarát), laktátu, glycerolu; při hladovění a acidóze až ~40 % glukózy. Ledviny mají glukóza-6-fosfatázu.</li>
<li><b>Amoniogeneze:</b> glutamin → (glutamináza) glutamát + NH₃ → (GDH) 2-oxoglutarát + NH₃; NH₃ + H⁺ → NH₄⁺ do moči. Při acidóze roste.</li>
<li><b>Aminokyseliny:</b> citrulin (ze střeva) → <b>arginin</b>; arginin + glycin → guanidinoacetát (první krok <b>kreatinu</b>); serin, glycin; rozklad peptidů (resorbované malé bílkoviny se štěpí v lysozomech tubulů).</li>
<li><b>Karnitin</b> – syntéza (lysin, SAM, vit. C).</li>
<li>Degradace peptidových hormonů (inzulin, PTH) a <b>aktivace vitamínu D</b>.</li></ul>`]
  ],
  quiz: [
    ["Hlavní substrát renální glukoneogeneze je:", ["glutamin", "alanin", "propionát", "laktóza"], "Spojeno s amoniogenezí."],
    ["Které hormony tvoří ledviny?", ["renin, erytropoetin, kalcitriol", "aldosteron, kortizol", "inzulin, glukagon", "ADH, oxytocin"], "Aldosteron je z nadledvin."],
    ["Proč mají pacienti s CKD anémii?", ["málo erytropoetinu", "nadbytek reninu", "nedostatek kalcitriolu přímo", "ztráta železa močí"], "EPO z intersticiálních buněk kůry."],
    ["Dřeň ledviny získává energii hlavně:", ["anaerobní glykolýzou", "β-oxidací", "ketolýzou", "oxidací glutaminu"], "Málo kyslíku."],
    ["Kterou aminokyselinu tvoří ledviny z citrulinu?", ["arginin", "glutamin", "glycin", "alanin"], "Mezioběh střevo–ledviny."]
  ],
  exam: R`<ol><li><b>Funkce:</b> moč, odpad, voda/ionty, ABR, tlak.</li>
<li><b>Hormony:</b> renin (JG buňky), erytropoetin (hypoxie), kalcitriol (1α-hydroxyláza); prostaglandiny.</li>
<li><b>Energie:</b> kůra aerobně (MK, ketolátky), dřeň glykolýza; Na⁺/K⁺-ATPáza.</li>
<li><b>Dráhy:</b> glukoneogeneze (glutamin, laktát, glycerol), amoniogeneze (glutamináza, GDH → NH₄⁺), arginin z citrulinu, guanidinoacetát (kreatin), karnitin, degradace peptidů, aktivace vit. D.</li></ol>`,
  cards: [
    ["Hormony ledvin", R`Renin (tlak), erytropoetin (hypoxie → erytrocyty), kalcitriol (Ca, P).`, 0],
    ["Metabolismus ledvin", R`Glukoneogeneze z glutaminu, amoniogeneze, arginin z citrulinu, guanidinoacetát, kalcitriol.`, 1]
  ]
});

BQ(2, {
  n: 80, kind: "Ledviny", t: "Biochemické vyšetření krve a renální funkce",
  task: "Využití biochemického vyšetření krve ke zhodnocení renálních funkcí (uveďte konkrétní parametry).",
  idea: R`Funkci ledvin odhadujeme z látek, které by ledviny měly vyloučit: <b>močovina</b>, <b>kreatinin</b>, <b>SDMA</b> (+ fosfor, K⁺, Ca, ABR, albumin). Jejich vzestup = <b>azotémie</b> – prerenální, renální nebo postrenální. Vždy hodnotit spolu s <b>hustotou moči</b>.`,
  learn: [
    ["Parametry", R`<table><tr><th>Parametr</th><th>Co o něm vědět</th></tr>
<tr><td><b>močovina</b></td><td>z jater (močovinový cyklus), filtruje se a částečně resorbuje; <b>málo citlivá a nespecifická</b>: ↑ i po bílkovinném jídle, krvácení do GIT, katabolismu, dehydrataci; ↓ při selhání jater, PSS, nízkobílkovinné dietě</td></tr>
<tr><td><b>kreatinin</b></td><td>ze svalového kreatinfosfátu, jen filtrace → <b>marker GFR</b>; roste až při ztrátě ~75 % funkce; závisí na svalovině (chrti vyšší, kachexie nižší)</td></tr>
<tr><td><b>SDMA</b></td><td>symetrický dimethylarginin; jen filtrace, <b>nezávisí na svalech</b>, roste dřív (při ztrátě ~25–40 % funkce) → časná diagnostika CKD u psů a koček (IRIS)</td></tr>
<tr><td>cystatin C</td><td>málo používaný</td></tr>
<tr><td><b>fosfor</b></td><td>↑ při poklesu GFR (sekundární renální hyperparatyreóza)</td></tr>
<tr><td><b>K⁺</b></td><td>↑ u akutního selhání a obstrukce (ucpaný kocour), ↓ u CKD koček</td></tr>
<tr><td>Ca, ABR</td><td>metabolická acidóza (↓ HCO₃⁻); Ca různě</td></tr>
<tr><td>albumin, bílkovina</td><td>↓ při proteinurii (glomerulopatie, nefrotický syndrom)</td></tr>
<tr><td>hematokrit</td><td>anémie při CKD (málo EPO)</td></tr></table>`],
    ["Azotémie", R`<table><tr><th>Typ</th><th>Příčina</th><th>Hustota moči</th></tr>
<tr><td><b>prerenální</b></td><td>dehydratace, hypovolémie, šok, srdce</td><td><b>koncentrovaná</b> (pes > 1,030, kočka > 1,035)</td></tr>
<tr><td><b>renální</b></td><td>akutní poškození (AKI: ethylenglykol, leptospiróza, lilie u koček) nebo CKD</td><td><b>izostenurie</b> 1,008–1,012</td></tr>
<tr><td><b>postrenální</b></td><td>obstrukce uretry (kameny, ucpaný kocour), ruptura měchýře</td><td>různá; hyperkalémie</td></tr></table>
<p><b>Urémie</b> = azotémie + klinické příznaky (zvracení, vředy, uremický dech, anémie). Doplnit vyšetření moči (hustota, sediment, <b>UPC</b>) a krevní tlak; léčba CKD – dieta s méně P a bílkovinami.</p>`]
  ],
  quiz: [
    ["Který marker renální funkce nezávisí na svalové hmotě?", ["SDMA", "kreatinin", "močovina", "fosfor"], "Časnější než kreatinin."],
    ["Azotémie s koncentrovanou močí svědčí o:", ["prerenální příčině", "renální příčině", "postrenální ruptuře", "CKD"], "Ledviny umí koncentrovat."],
    ["Proč je močovina horší marker než kreatinin?", ["ovlivňuje ji strava, GIT krvácení, játra", "nefiltruje se", "tvoří ji ledviny", "je toxická"], "Nespecifická."],
    ["Izostenurie (1,008–1,012) s azotémií znamená:", ["renální azotémii", "prerenální azotémii", "zdravé ledviny", "diabetes insipidus bez azotémie"], "Ledvina neumí koncentrovat ani ředit."],
    ["Ucpaný kocour má typicky:", ["postrenální azotémii a hyperkalémii", "prerenální azotémii", "hypokalémii", "nízký kreatinin"], "Obstrukce uretry."]
  ],
  exam: R`<ol><li><b>Parametry:</b> močovina (nespecifická), kreatinin (GFR, sval), SDMA (časný, nezávislý na svalu), fosfor, K⁺, Ca, HCO₃⁻, albumin, Ht.</li>
<li><b>Azotémie:</b> prerenální (dehydratace; hustota moči vysoká), renální (AKI, CKD; izostenurie), postrenální (obstrukce, ruptura; K⁺ ↑).</li>
<li><b>Urémie:</b> klinický syndrom.</li>
<li>Doplnit: hustota moči, sediment, UPC, krevní tlak; IRIS staging.</li></ol>`,
  cards: [
    ["Markery GFR", R`Kreatinin (závisí na svalech), SDMA (časný, nezávislý), močovina (nespecifická).`, 0],
    ["Typy azotémie", R`Prerenální (koncentrovaná moč), renální (izostenurie), postrenální (obstrukce, hyperkalémie).`, 1]
  ]
});

BQ(2, {
  n: 81, kind: "Ledviny", t: "Fyzikální a chemické vyšetření moči",
  task: "Význam fyzikálního a chemického vyšetření moči v diagnostice.",
  idea: R`Moč je „výpis z účtu“ ledvin i celého metabolismu. <b>Fyzikálně</b>: barva, zákal, zápach, <b>hustota</b> (schopnost koncentrovat). <b>Chemicky</b> (proužek): pH, bílkovina, glukóza, ketolátky, bilirubin, urobilinogen, krev/Hb/myoglobin. Pak <b>sediment</b> a UPC.`,
  learn: [
    ["Fyzikální vyšetření", R`<ul><li><b>Odběr:</b> spontánně, katetrem, <b>cystocentézou</b> (pro kultivaci); vyšetřit do 30–60 min (jinak bakterie, rozpad buněk, změna pH).</li>
<li><b>Barva:</b> slámově žlutá (urochromy); tmavá = koncentrovaná, bilirubin; červená = krev, Hb, myoglobin; bezbarvá = polyurie.</li>
<li><b>Zákal:</b> buňky, krystaly, bakterie; <b>kůň</b> má fyziologicky zakalenou, hlenovitou moč (uhličitan vápenatý).</li>
<li><b>Hustota (specifická hmotnost, refraktometr):</b> koncentrační schopnost ledvin. <b>Hypostenurie</b> < 1,008 (diabetes insipidus, psychogenní polydipsie), <b>izostenurie</b> 1,008–1,012 (ledviny nepracují), <b>hyperstenurie</b> > 1,030 (pes) / 1,035 (kočka) – dehydratace.</li></ul>`],
    ["Chemické vyšetření (proužek)", R`<table><tr><th>Parametr</th><th>Význam</th></tr>
<tr><td><b>pH</b></td><td>masožravci kyselá (~5,5–7), býložravci zásaditá (7–8,5); ↓ acidóza, hladovění, bílkovinná strava; ↑ infekce ureázovými bakteriemi, rostlinná strava, alkalóza. <b>Paradoxní acidurie</b> při hypochloremické alkalóze skotu</td></tr>
<tr><td><b>bílkovina</b></td><td>proteinurie prerenální (Hb, myoglobin, Bence-Jones), renální (glomerulární – albumin; tubulární), postrenální (zánět, krev); kvantifikace <b>UPC</b></td></tr>
<tr><td><b>glukóza</b></td><td>glukosurie nad ledvinným prahem (pes ~10, kočka ~14–16 mmol/l): diabetes, stres u koček; při normoglykémii – tubulární porucha (Fanconi)</td></tr>
<tr><td><b>ketolátky</b></td><td>acetacetát, aceton: ketóza dojnic, diabetická ketoacidóza, hladovění</td></tr>
<tr><td><b>bilirubin</b></td><td>konjugovaný; u psa malé množství normální, u kočky vždy patologické</td></tr>
<tr><td><b>urobilinogen</b></td><td>chybí při úplné obstrukci žlučovodu</td></tr>
<tr><td><b>krev</b></td><td>hematurie (erytrocyty v sedimentu) × hemoglobinurie (hemolýza) × myoglobinurie (rabdomyolýza) – odliší sediment a barva plazmy</td></tr></table>
<p><b>Sediment:</b> erytrocyty, leukocyty, epitelie, <b>válce</b> (renální původ), krystaly (struvit, oxalát Ca – ethylenglykol, urát – dalmatini, PSS; cystin), bakterie.</p>`]
  ],
  quiz: [
    ["Izostenurie znamená hustotu moči:", ["1,008–1,012", "< 1,008", "> 1,030", "1,050"], "Stejná jako glomerulární filtrát."],
    ["Jaké pH moči má typicky skot?", ["zásadité", "silně kyselé", "neutrální vždy", "pH 3"], "Býložravci."],
    ["Glukosurie při normální glykémii svědčí o:", ["tubulární poruše", "diabetu mellitu", "stresu u koček", "ketóze"], "Fanconiho syndrom."],
    ["Jak odlišit hematurii od hemoglobinurie?", ["sediment (erytrocyty) a barva plazmy", "proužkem samotným", "hustotou", "pH"], "Proužek reaguje na obojí."],
    ["Oxalátové krystaly v moči psa mohou znamenat:", ["otravu ethylenglykolem", "ketózu", "dnu", "hypotyreózu"], "Monohydrát oxalátu vápenatého."]
  ],
  exam: R`<ol><li><b>Odběr a uchování:</b> cystocentéza, katetr, spontánně; do 1 h.</li>
<li><b>Fyzikálně:</b> barva, zákal (kůň), zápach, hustota (hypo-, izo-, hyperstenurie).</li>
<li><b>Chemicky:</b> pH (masožravci kyselá, býložravci zásaditá), bílkovina (UPC), glukóza (práh), ketolátky, bilirubin (pes × kočka), urobilinogen, krev/Hb/Mb.</li>
<li><b>Sediment:</b> buňky, válce, krystaly (struvit, oxalát, urát), bakterie.</li>
<li><b>Význam:</b> ledviny, diabetes, ketóza, hemolýza, játra, záněty, otravy.</li></ol>`,
  cards: [
    ["Hustota moči", R`Hypostenurie < 1,008; izostenurie 1,008–1,012; koncentrovaná > 1,030 (pes), > 1,035 (kočka).`, 0],
    ["Proužek – co měří", R`pH, bílkovina, glukóza, ketolátky, bilirubin, urobilinogen, krev (Hb, Mb).`, 1]
  ]
});

})();
