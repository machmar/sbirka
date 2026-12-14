/* II. část – orgánová biochemie: mozek, sval, nerv, hnědý a bílý tuk (otázky 92–99). */
(function () {
const R = String.raw;

BQ(2, {
  n: 92, kind: "Nervová tkáň", t: "Energetické zdroje mozku, neurotoxicita amoniaku, GABA",
  task: "Energetické zdroje pro činnost mozku, neurotoxicita amoniaku, GABA.",
  idea: R`Mozek je 2 % hmotnosti, ale bere ~20 % kyslíku a velkou část glukózy; žije z <b>glukózy</b> (při hladu i z <b>ketolátek</b>), zásoby skoro nemá. <b>Amoniak</b> mu škodí tím, že vysává 2-oxoglutarát a nafukuje astrocyty glutaminem. <b>GABA</b> (z glutamátu) je hlavní brzda mozku.`,
  learn: [
    ["Energie mozku", R`<ul><li>Energie jde hlavně na <b>Na⁺/K⁺-ATPázu</b> (iontové gradienty), syntézu neurotransmiterů, bílkovin.</li>
<li><b>Glukóza</b> přes HEB <b>GLUT1</b>, do neuronů <b>GLUT3</b>; glykogen jen malý (astrocyty).</li>
<li><b>Astrocyt–neuronový laktátový člunek:</b> astrocyty glykolýzou dělají <b>laktát</b> → neuron ho přes MCT převezme a spálí aerobně.</li>
<li><b>Ketolátky</b> přes MCT při hladovění (až ~2/3 energie) a u mláďat sajících mléko.</li>
<li><b>Mastné kyseliny</b> přes HEB skoro neprojdou; aminokyseliny jako palivo minimálně.</li>
<li>Bez O₂ neurony umírají během minut; hypoglykémie → křeče, kóma.</li></ul>`],
    ["Neurotoxicita amoniaku", R`${KR.chain([["↑ NH₃ v krvi (selhání jater, PSS, porucha močovinového cyklu)", "volně přes HEB"], ["astrocyt: NH₃ + 2-oxoglutarát → glutamát", "↓ 2-oxoglutarát → Krebs vázne → ↓ ATP", 0], ["glutamát + NH₃ → GLUTAMIN (glutaminsyntetáza)", "glutamin = osmolyt", 0], ["edém astrocytů, mozku („trojský kůň“ v mitochondriích)", "", 3], ["porucha glutamát/GABA → jaterní encefalopatie", ""]], "Proč je NH₃ toxický pro mozek")}
<p><b>Projevy jaterní encefalopatie:</b> apatie, kruhové chůze, tlačení hlavou o zeď, slepota, záchvaty, kóma; zhoršení po bílkovinném jídle. Léčba: laktulóza, antibiotika (méně NH₃ ze střeva), dieta.</p>`],
    ["GABA", R`${KR.chain([["glutamát", "glutamátdekarboxyláza (PLP)", 0], ["GABA", "GABA-transamináza → sukcinátsemialdehyd → sukcinát → Krebs", 1]], "GABA shunt (GABA zkrat)")}
<ul><li>Hlavní <b>inhibiční neurotransmiter</b> mozku. Receptor <b>GABA-A</b> = Cl⁻ kanál → hyperpolarizace; GABA-B = metabotropní (G-protein, K⁺).</li>
<li>Na GABA-A působí benzodiazepiny, barbituráty, propofol; ivermektin (u kolií s MDR1 projde HEB).</li>
<li><b>Glutamát–glutaminový cyklus:</b> neuron uvolní glutamát/GABA → astrocyt je vychytá, udělá glutamin → vrátí neuronu.</li>
<li>Deficit B6 → méně GABA → křeče.</li></ul>`]
  ],
  quiz: [
    ["Hlavní palivo mozku je:", ["glukóza", "mastné kyseliny", "aminokyseliny", "glykogen mozku"], "Při hladu i ketolátky."],
    ["Proč NH₃ snižuje tvorbu ATP v mozku?", ["spotřebuje 2-oxoglutarát z Krebsova cyklu", "inhibuje glykolýzu", "blokuje komplex IV", "rozkládá ATP"], "Tvorba glutamátu."],
    ["Co způsobí otok astrocytů při hyperamonémii?", ["hromadění glutaminu", "hromadění laktátu", "nedostatek Na⁺", "glykogen"], "Osmolyt."],
    ["GABA vzniká z:", ["glutamátu dekarboxylací", "glutaminu", "glycinu", "aspartátu"], "PLP."],
    ["GABA-A receptor je:", ["chloridový kanál", "Na⁺ kanál", "G-protein receptor", "Ca²⁺ kanál"], "Hyperpolarizace."]
  ],
  exam: R`<ol><li><b>Energie:</b> ~20 % O₂; glukóza (GLUT1, GLUT3), laktátový člunek astrocyt–neuron, ketolátky při hladu; MK ne; malé zásoby.</li>
<li><b>NH₃:</b> přes HEB; NH₃ + 2-OG → Glu → + NH₃ → Gln (glutaminsyntetáza); ↓ 2-OG, ↓ ATP; glutamin osmoticky → edém; změny Glu/GABA → jaterní encefalopatie (PSS, selhání jater, defekt UC).</li>
<li><b>GABA:</b> glutamátdekarboxyláza (PLP); GABA-transamináza → sukcinát (GABA shunt); GABA-A Cl⁻ kanál, GABA-B; benzodiazepiny.</li></ol>`,
  cards: [
    ["Neurotoxicita amoniaku", R`Vysává 2-oxoglutarát (↓ ATP), glutamin nafukuje astrocyty, mění Glu/GABA → jaterní encefalopatie.`, 1],
    ["GABA", R`Z glutamátu (glutamátdekarboxyláza, PLP); hlavní inhibiční neurotransmiter; GABA-A = Cl⁻ kanál.`, 2]
  ]
});

BQ(2, {
  n: 93, kind: "Sval", t: "Energetický metabolismus a typy svalové tkáně",
  task: "Energetický metabolismus a specifika jednotlivých typů svalové tkáně.",
  idea: R`Sval má ATP na ~1 sekundu. Pak ho dobíjí <b>kreatinfosfát</b> (sekundy), <b>anaerobní glykolýza</b> ze svalového glykogenu (desítky sekund, laktát) a <b>aerobní oxidace</b> glukózy a mastných kyselin (vytrvalost). <b>Červená</b> vlákna (I) jsou vytrvalci na tuk, <b>bílá</b> (IIb) sprinteři na glykogen. Srdce je „všežravec“ s aerobním metabolismem.`,
  learn: [
    ["Zdroje energie", R`<table><tr><th>Zdroj</th><th>Jak dlouho</th><th>Jak</th></tr>
<tr><td>ATP</td><td>~1–2 s</td><td>hotová zásoba</td></tr>
<tr><td><b>kreatinfosfát</b></td><td>~10 s</td><td>kreatinkináza: KrP + ADP → ATP + kreatin; adenylátkináza: 2 ADP → ATP + AMP</td></tr>
<tr><td><b>anaerobní glykolýza</b></td><td>desítky s – minuty</td><td>svalový glykogen → laktát (Coriho cyklus); rychlé, ale málo ATP</td></tr>
<tr><td><b>aerobní oxidace</b></td><td>hodiny</td><td>glukóza (GLUT4), <b>MK</b> (β-oxidace), ketolátky, BCAA</td></tr></table>
<ul><li>Svalový glykogen slouží jen svalu (<b>nemá glukóza-6-fosfatázu</b>).</li>
<li>Glykogenolýzu spouští <b>adrenalin</b> a <b>Ca²⁺</b> při kontrakci a <b>AMP</b>; glukagon na sval nepůsobí.</li>
<li>Únava: laktát, ↓ pH, vyčerpání glykogenu, Pi.</li>
<li>Po jídle inzulin → GLUT4, glykogen, syntéza bílkovin; při hladu a stresu kortizol → rozklad bílkovin (alanin, glutamin do jater).</li></ul>`],
    ["Typy svalové tkáně", R`<table><tr><th></th><th>Červená (typ I, pomalá)</th><th>Bílá (typ IIb/x, rychlá)</th></tr>
<tr><td>metabolismus</td><td><b>aerobní</b>, β-oxidace MK</td><td><b>anaerobní glykolýza</b>, glykogen</td></tr>
<tr><td>mitochondrie, kapiláry, myoglobin</td><td>hodně</td><td>málo</td></tr><tr><td>únava</td><td>pomalá</td><td>rychlá</td></tr>
<tr><td>příklad</td><td>posturální svaly, vytrvalci (kůň dostihový, pes saňový)</td><td>sprint, prsní sval kura</td></tr></table>
<ul><li><b>Typ IIa</b> – přechodný (oxidativně-glykolytický).</li>
<li><b>Srdeční sval:</b> pouze aerobní, hodně mitochondrií; palivo hlavně <b>MK</b> (60–90 %), dále glukóza, laktát, ketolátky; CK-MB, troponiny jako markery poškození.</li>
<li><b>Hladký sval:</b> pomalá, úsporná kontrakce (kalmodulin, MLCK), aerobní i glykolýza.</li></ul>
<p><b>Praxe:</b> rabdomyolýza koní („azoturie“ – myoglobinurie, ↑ CK, AST), PSSM (ukládání polysacharidů), kapturní myopatie divokých zvířat (laktátová acidóza).</p>`]
  ],
  quiz: [
    ["Co nejrychleji dobíjí ATP ve svalu?", ["kreatinfosfát", "β-oxidace", "aerobní glykolýza", "ketolýza"], "Kreatinkináza."],
    ["Červená svalová vlákna:", ["jsou aerobní, mají hodně myoglobinu a mitochondrií", "jsou anaerobní", "rychle se unaví", "nemají myoglobin"], "Vytrvalost."],
    ["Hlavní palivo srdečního svalu je:", ["mastné kyseliny", "glykogen anaerobně", "aminokyseliny", "laktóza"], "Aerobní orgán."],
    ["Proč svalový glykogen nezvýší glykémii?", ["sval nemá glukóza-6-fosfatázu", "sval nemá fosforylázu", "glukagon ho štěpí jen v játrech", "glykogen svalu je moc malý"], "Glukóza zůstane ve svalu."],
    ["Na který hormon sval nereaguje (glykogenolýza)?", ["glukagon", "adrenalin", "inzulin", "kortizol"], "Nemá receptor."]
  ],
  exam: R`<ol><li><b>Zdroje:</b> ATP, kreatinfosfát (CK), adenylátkináza, anaerobní glykolýza (glykogen → laktát), aerobní oxidace (glukóza GLUT4, MK, ketolátky, BCAA).</li>
<li><b>Regulace:</b> adrenalin, Ca²⁺, AMP → glykogenolýza; inzulin → glykogen, proteosyntéza; kortizol → proteolýza; sval bez G6-fosfatázy.</li>
<li><b>Typy vláken:</b> I červená (aerobní, MK, myoglobin), IIa, IIb bílá (glykolytická).</li>
<li><b>Srdce:</b> aerobní, MK; <b>hladký sval</b>.</li>
<li><b>Praxe:</b> rabdomyolýza, PSSM, únava (laktát).</li></ol>`,
  cards: [
    ["Pořadí zdrojů energie svalu", R`ATP (1 s) → kreatinfosfát (~10 s) → anaerobní glykolýza → aerobní oxidace glukózy a MK.`, 0],
    ["Červená × bílá vlákna", R`Červená (I): aerobní, MK, myoglobin, vytrvalost. Bílá (IIb): glykolytická, glykogen, sprint.`, 1]
  ]
});

BQ(2, {
  n: 94, kind: "Sval", t: "Biochemie svalové kontrakce a relaxace, tetanus",
  task: "Biochemie svalové kontrakce a relaxace. Tetanus.",
  idea: R`Kontrakce: nervový vzruch → <b>Ca²⁺ ze sarkoplazmatického retikula</b> → Ca²⁺ na <b>troponin C</b> → tropomyosin uvolní aktin → <b>myosinové hlavy</b> veslují za spotřeby ATP. Relaxace: <b>SERCA</b> pumpuje Ca²⁺ zpět a ATP odtrhne myosin od aktinu (bez ATP → <b>rigor</b>). Tetanus = trvalá kontrakce (fyziologický souhrn stahů, nebo nemoc z tetanospasminu).`,
  learn: [
    ["Kontrakce krok za krokem", R`${KR.chain([["akční potenciál na motorické ploténce (ACh)", "T-tubuly, DHP receptor"], ["ryanodinový receptor SR otevře → Ca²⁺ do cytosolu", "", 0], ["Ca²⁺ + troponin C", "tropomyosin odhalí vazebná místa na aktinu"], ["myosin-ADP-Pi se váže na aktin", "uvolní Pi → POHYB (power stroke)", 0], ["nové ATP odtrhne myosin", "hydrolýza ATP natáhne hlavu → znovu", 1]], "Cyklus příčných můstků")}
<p><b>Složení:</b> tlusté filamenty – <b>myosin</b> (hlavy s ATPázovou aktivitou); tenké – <b>aktin, tropomyosin, troponin</b> (TnC váže Ca²⁺, TnI inhibuje, TnT váže tropomyosin). Sarkomera se zkracuje klouzáním filament.</p>`],
    ["Relaxace a tetanus", R`<ul><li><b>Relaxace:</b> konec vzruchu → <b>SERCA</b> (Ca²⁺-ATPáza SR) pumpuje Ca²⁺ zpět (spotřeba ATP; kalsekvestrin ho drží v SR) → troponin bez Ca²⁺ → tropomyosin zakryje aktin. Acetylcholinesteráza rozloží ACh.</li>
<li><b>ATP je potřeba pro kontrakci i relaxaci</b>: bez ATP myosin zůstane přilepený na aktin → <b>rigor mortis</b> (otázka 130).</li>
<li><b>Hladký sval:</b> Ca²⁺ + <b>kalmodulin</b> → kináza lehkých řetězců myosinu (MLCK) → fosforylace myosinu → kontrakce.</li></ul>
<p><b>Tetanus:</b></p>
<ul><li><b>fyziologický</b> (tetanický stah): rychle po sobě jdoucí vzruchy → Ca²⁺ se nestihne odčerpat → souvislá maximální kontrakce</li>
<li><b>nemoc tetanus</b> (Clostridium tetani): <b>tetanospasmin</b> blokuje uvolňování <b>GABA a glycinu</b> z inhibičních interneuronů míchy → křeče (kůň a člověk citliví, psi a kočky odolnější)</li>
<li><b>hypokalcemická tetanie</b> (eklampsie fen) a <b>hypomagnesemická</b> (pastevní tetanie) – zvýšená nervosvalová dráždivost</li>
<li>Opak: <b>botulotoxin</b> blokuje uvolnění ACh → chabá obrna; strychnin blokuje glycinové receptory → křeče.</li></ul>`]
  ],
  quiz: [
    ["Na co se váže Ca²⁺ při kontrakci kosterního svalu?", ["troponin C", "tropomyosin", "myosin", "aktin"], "Hladký sval – kalmodulin."],
    ["Co způsobí odtržení myosinu od aktinu?", ["navázání ATP", "hydrolýza ATP", "Ca²⁺", "uvolnění Pi"], "Bez ATP rigor."],
    ["Co pumpuje Ca²⁺ zpět do SR?", ["SERCA (Ca²⁺-ATPáza)", "Na⁺/K⁺-ATPáza", "ryanodinový receptor", "kalmodulin"], "Relaxace stojí ATP."],
    ["Tetanospasmin blokuje:", ["uvolňování GABA a glycinu", "uvolňování ACh", "SERCA", "Na⁺ kanály"], "Ztráta inhibice → křeče."],
    ["Odkud se uvolní Ca²⁺ pro kontrakci kosterního svalu?", ["ze sarkoplazmatického retikula (ryanodinový receptor)", "z mitochondrií", "z extracelulární tekutiny hlavně", "z troponinu"], "DHP receptor ↔ RyR."]
  ],
  exam: R`<ol><li><b>Složení:</b> myosin (ATPáza), aktin, tropomyosin, troponin (C, I, T).</li>
<li><b>Kontrakce:</b> ACh → AP → T-tubuly → DHP/RyR → Ca²⁺ ze SR → TnC → odkrytí aktinu → myosin-ADP-Pi → power stroke → ATP odtrhne → hydrolýza.</li>
<li><b>Relaxace:</b> SERCA (ATP), Ca²⁺ do SR, tropomyosin zakryje; AChE.</li>
<li><b>ATP:</b> kontrakce i relaxace; rigor.</li>
<li><b>Tetanus:</b> fyziologický souhrn; tetanospasmin (GABA, glycin); tetanie hypokalcemická, hypomagnesemická; botulotoxin, strychnin.</li></ol>`,
  cards: [
    ["Kontrakce kosterního svalu", R`Ca²⁺ ze SR → troponin C → tropomyosin odhalí aktin → myosin vesluje (ATP).`, 0],
    ["Proč je ATP nutné pro relaxaci", R`ATP odtrhne myosin od aktinu a pohání SERCA (Ca²⁺ zpět do SR). Bez ATP → rigor.`, 1]
  ]
});

BQ(2, {
  n: 95, kind: "Nervová tkáň", t: "Biochemie přenosu nervového vzruchu",
  task: "Biochemie přenosu nervového vzruchu – úloha Na⁺/K⁺ATPázy, sodných a draselných kanálů, depolarizace, repolarizace, hyperpolarizace membrány.",
  idea: R`Neuron je nabitá baterie: <b>Na⁺/K⁺-ATPáza</b> drží K⁺ uvnitř a Na⁺ venku → <b>klidový potenciál ~−70 mV</b>. Podnět otevře <b>Na⁺ kanály</b> → Na⁺ dovnitř → <b>depolarizace</b>; pak se zavřou a otevřou <b>K⁺ kanály</b> → K⁺ ven → <b>repolarizace</b>, krátce až <b>hyperpolarizace</b>. Na synapsi to převezme neurotransmiter.`,
  learn: [
    ["Klidový potenciál", R`<ul><li>Uvnitř hodně <b>K⁺</b> a záporných bílkovin, venku hodně <b>Na⁺ a Cl⁻</b>.</li>
<li><b>Na⁺/K⁺-ATPáza</b>: 3 Na⁺ ven, 2 K⁺ dovnitř, 1 ATP; elektrogenní; v mozku spotřebuje velkou část energie.</li>
<li>Membrána v klidu propouští hlavně K⁺ (K⁺ „leak“ kanály) → K⁺ uniká ven → uvnitř záporně: <b>−70 mV</b> (blízko rovnovážného potenciálu K⁺).</li></ul>`],
    ["Akční potenciál", R`${KR.chain([["klid −70 mV", "podnět → práh ~−55 mV"], ["DEPOLARIZACE", "napěťově řízené Na⁺ kanály: Na⁺ dovnitř → až +30 mV", 0], ["REPOLARIZACE", "Na⁺ kanály se inaktivují, K⁺ kanály: K⁺ ven", 1], ["HYPERPOLARIZACE", "K⁺ kanály se zavírají pomalu → pod −70 mV", 2], ["návrat ke klidu", "Na⁺/K⁺-ATPáza obnoví gradienty"]], "Akční potenciál")}
<ul><li><b>Vše nebo nic</b>; <b>refrakterní fáze</b> (inaktivované Na⁺ kanály) – vzruch jde jen jedním směrem.</li>
<li><b>Šíření:</b> po nemyelinizovaném vláknu souvisle, po <b>myelinizovaném saltatorně</b> (Ranvierovy zářezy) – rychleji.</li>
<li><b>Synapse:</b> AP → napěťové <b>Ca²⁺ kanály</b> → Ca²⁺ dovnitř → exocytóza vezikul s neurotransmiterem → receptory <b>ionotropní</b> (kanály: nikotinový ACh, GABA-A, NMDA) nebo <b>metabotropní</b> (G-proteiny) → EPSP (Na⁺ dovnitř) nebo IPSP (Cl⁻ dovnitř, K⁺ ven).</li>
<li><b>Jedy:</b> tetrodotoxin, lokální anestetika blokují Na⁺ kanály; ouabain/digoxin Na⁺/K⁺-ATPázu; hyperkalémie snižuje klidový potenciál (srdce!).</li></ul>`]
  ],
  quiz: [
    ["Klidový membránový potenciál je určen hlavně:", ["únikem K⁺ ven a Na⁺/K⁺-ATPázou", "vstupem Na⁺", "vstupem Ca²⁺", "Cl⁻ kanály"], "~−70 mV."],
    ["Depolarizaci způsobí:", ["otevření Na⁺ kanálů a vstup Na⁺", "otevření K⁺ kanálů", "Na⁺/K⁺-ATPáza", "vstup Cl⁻"], "Až +30 mV."],
    ["Hyperpolarizace vzniká, protože:", ["K⁺ kanály se zavírají pomalu", "Na⁺ kanály zůstávají otevřené", "Ca²⁺ vstupuje", "ATPáza se zastaví"], "Membrána klesne pod klid."],
    ["Co spustí uvolnění neurotransmiteru?", ["vstup Ca²⁺ do zakončení", "výstup K⁺", "Na⁺/K⁺-ATPáza", "Cl⁻"], "Exocytóza vezikul."],
    ["Tetrodotoxin blokuje:", ["napěťově řízené Na⁺ kanály", "K⁺ kanály", "Na⁺/K⁺-ATPázu", "ACh receptory"], "Žádný akční potenciál."]
  ],
  exam: R`<ol><li><b>Klidový potenciál:</b> −70 mV; K⁺ uvnitř, Na⁺ venku; Na⁺/K⁺-ATPáza (3 Na⁺/2 K⁺/ATP, elektrogenní); K⁺ leak.</li>
<li><b>Depolarizace:</b> práh, napěťové Na⁺ kanály, Na⁺ dovnitř, +30 mV.</li>
<li><b>Repolarizace:</b> inaktivace Na⁺, otevření K⁺ kanálů, K⁺ ven.</li>
<li><b>Hyperpolarizace:</b> pomalé zavírání K⁺ kanálů; refrakterní fáze; obnova ATPázou.</li>
<li><b>Šíření a synapse:</b> saltatorní vedení; Ca²⁺ → exocytóza; ionotropní/metabotropní receptory; EPSP/IPSP; jedy (TTX, digoxin).</li></ol>`,
  cards: [
    ["Fáze akčního potenciálu", R`Depolarizace (Na⁺ dovnitř) → repolarizace (K⁺ ven) → hyperpolarizace (pomalé K⁺ kanály) → klid (Na⁺/K⁺-ATPáza).`, 1],
    ["Na⁺/K⁺-ATPáza v neuronu", R`3 Na⁺ ven, 2 K⁺ dovnitř, 1 ATP; udržuje gradienty pro klidový potenciál.`, 0]
  ]
});

BQ(2, {
  n: 96, kind: "Nervová tkáň", t: "Neurotransmitery a neurohormony",
  task: "Neurotransmitery a neurohormony v biochemii nervové tkáně.",
  idea: R`<b>Neurotransmiter</b> předá signál přes synapsi (acetylcholin, glutamát, GABA, glycin, katecholaminy, serotonin, NO), <b>neurohormon</b> vyloučí neuron do krve (oxytocin, vazopresin, liberiny hypotalamu). Každý má svou syntézu, receptor a způsob „úklidu“ (enzym nebo zpětné vychytání).`,
  learn: [
    ["Neurotransmitery", R`<table><tr><th>Látka</th><th>Vznik</th><th>Receptor, účinek</th><th>Odstranění</th></tr>
<tr><td><b>acetylcholin</b></td><td>cholin + acetyl-CoA (cholinacetyltransferáza)</td><td>nikotinové (iontový kanál – nervosvalová ploténka), muskarinové (G-protein – parasympatikus)</td><td><b>acetylcholinesteráza</b> (blokují organofosfáty, karbamáty)</td></tr>
<tr><td><b>glutamát</b></td><td>z 2-oxoglutarátu, glutaminu</td><td>hlavní excitační; NMDA, AMPA, kainátové, metabotropní</td><td>vychytání astrocyty → glutamin</td></tr>
<tr><td><b>GABA</b></td><td>glutamát (glutamátdekarboxyláza, PLP)</td><td>hlavní inhibiční mozku; GABA-A (Cl⁻), GABA-B</td><td>GABA-transamináza</td></tr>
<tr><td><b>glycin</b></td><td>ze serinu</td><td>inhibiční v míše (Cl⁻); strychnin blokuje</td><td>vychytání</td></tr>
<tr><td><b>dopamin, noradrenalin</b></td><td>tyrosin → DOPA → …</td><td>α, β, D receptory</td><td>vychytání, MAO, COMT</td></tr>
<tr><td><b>serotonin</b></td><td>tryptofan → 5-OH-Trp</td><td>5-HT receptory; nálada, spánek, GIT</td><td>vychytání, MAO</td></tr>
<tr><td><b>histamin</b></td><td>histidin</td><td>bdělost</td><td>methylace</td></tr>
<tr><td><b>NO</b> (plyn)</td><td>arginin (NO-syntáza)</td><td>difunduje, guanylátcykláza → cGMP</td><td>krátký poločas</td></tr>
<tr><td>neuropeptidy</td><td>z prekurzorů (POMC)</td><td>endorfiny, enkefaliny (opioidní), substance P (bolest)</td><td>peptidázy</td></tr></table>`],
    ["Neurohormony", R`<ul><li><b>Neurohypofýza</b> (tvoří hypotalamus, uvolní zadní lalok): <b>oxytocin</b> (ejekce mléka, kontrakce dělohy; mateřské chování) a <b>vazopresin/ADH</b> (resorpce vody – akvaporiny V₂; vazokonstrikce V₁). Oba nonapeptidy.</li>
<li><b>Hypotalamické liberiny a statiny</b> do portálního oběhu hypofýzy: TRH, CRH, GnRH, GHRH; somatostatin, dopamin (tlumí prolaktin).</li>
<li><b>Melatonin</b> (epifýza, ze serotoninu) – denní a sezónní rytmus (sezónní rozmnožování ovcí, koní).</li>
<li><b>Katecholaminy dřeně nadledvin</b> – dřeň je vlastně modifikovaný sympatický ganglion.</li></ul>
<p><b>Rozdíl:</b> neurotransmiter působí lokálně na synapsi (ms), neurohormon krví na vzdálené cíle (sekundy–minuty).</p>`]
  ],
  quiz: [
    ["Co odstraní acetylcholin ze synapse?", ["acetylcholinesteráza", "MAO", "COMT", "zpětné vychytání"], "Organofosfáty ji blokují."],
    ["Hlavní excitační neurotransmiter mozku je:", ["glutamát", "GABA", "glycin", "dopamin"], "NMDA, AMPA."],
    ["Inhibiční neurotransmiter míchy, jehož receptor blokuje strychnin:", ["glycin", "GABA", "acetylcholin", "serotonin"], "Křeče."],
    ["Oxytocin a vazopresin jsou:", ["neurohormony z hypotalamu uvolňované neurohypofýzou", "hormony adenohypofýzy", "steroidy", "neurotransmitery míchy"], "Nonapeptidy."],
    ["NO působí přes:", ["guanylátcyklázu a cGMP", "adenylátcyklázu", "Gq a IP₃", "jaderný receptor"], "Plynný přenašeč."]
  ],
  exam: R`<ol><li><b>Definice:</b> neurotransmiter (synapse, lokálně) × neurohormon (do krve).</li>
<li><b>Neurotransmitery:</b> ACh (cholin + acetyl-CoA; nikotinové, muskarinové; AChE), glutamát (excitační), GABA (inhibiční; Glu dekarboxyláza), glycin (mícha), katecholaminy, serotonin, histamin, NO (cGMP), neuropeptidy.</li>
<li><b>Odstranění:</b> enzymy (AChE, MAO, COMT), vychytání.</li>
<li><b>Neurohormony:</b> oxytocin, ADH (neurohypofýza), liberiny/statiny, melatonin, katecholaminy dřeně.</li></ol>`,
  cards: [
    ["Acetylcholin", R`Cholin + acetyl-CoA; nikotinové (ploténka) a muskarinové receptory; odbourání AChE (organofosfáty ji blokují).`, 0],
    ["Neurohormony neurohypofýzy", R`Oxytocin (mléko, děloha) a vazopresin/ADH (voda, cévy).`, 1]
  ]
});

BQ(2, {
  n: 97, kind: "Tuková tkáň", t: "Netřesová termogeneze, hnědá tuková tkáň",
  task: "Netřesová termogeneze (princip, význam u hibernujících zvířat). Hnědá tuková tkáň a její zvláštnosti.",
  idea: R`Hnědý tuk je „kamna“: jeho mitochondrie mají <b>termogenin (UCP1)</b>, který pouští protony zpět do matrix mimo ATP-syntázu → energie z oxidace mastných kyselin odejde jako <b>teplo</b>. Spouští ho <b>noradrenalin</b> (β₃) při chladu. Důležitý pro novorozence a hibernující zvířata (probouzení).`,
  learn: [
    ["Princip", R`${KR.chain([["chlad → hypotalamus → sympatikus", "noradrenalin na β₃ receptor"], ["Gs → cAMP → PKA", "hormonsenzitivní lipáza"], ["lipolýza → mastné kyseliny", "β-oxidace → NADH, FADH₂ → dýchací řetězec", 0], ["H⁺ do mezimembránového prostoru", "zpět přes UCP1 místo ATP-syntázy", 0], ["energie jako TEPLO", "", 3]], "Netřesová termogeneze")}
<p>MK zároveň UCP1 přímo aktivují; purinové nukleotidy (ATP, GDP) ho brzdí. Hormony štítné žlázy zvyšují expresi UCP1 a dejodaci T4 → T3 v hnědém tuku.</p>`],
    ["Hnědý tuk a jeho význam", R`<table><tr><th></th><th>Hnědý tuk</th><th>Bílý tuk</th></tr>
<tr><td>adipocyt</td><td>mnoho malých kapének (multilokulární)</td><td>jedna velká kapka</td></tr>
<tr><td>mitochondrie</td><td>hodně, s <b>UCP1</b> (hnědá barva – cytochromy)</td><td>málo</td></tr>
<tr><td>cévy, nervy</td><td>bohaté sympatické zásobení</td><td>méně</td></tr><tr><td>funkce</td><td>teplo</td><td>zásoba energie, hormony</td></tr></table>
<ul><li><b>Kde:</b> mezi lopatkami, kolem ledvin, krku, srdce.</li>
<li><b>Novorozenci</b> (jehňata, telata, hříbata, štěňata) – rychlé zahřátí po porodu; <b>selata</b> hnědý tuk prakticky nemají (chybí funkční UCP1) → citlivá na chlad, třesová termogeneze, potřebují vyhřívání.</li>
<li><b>Hibernující zvířata</b> (sysli, ježci, netopýři, medvěd): při <b>probouzení</b> rychle zahřejí tělo z ~5 °C na 37 °C; zásoby se doplňují na podzim.</li>
<li>Bílý tuk se při chladu může „zhnědnout“ (béžové adipocyty).</li>
<li><b>Třesová termogeneze</b> = svalový třes (ATP → teplo) – rychlá, ale méně účinná.</li></ul>`]
  ],
  quiz: [
    ["Co je termogenin?", ["UCP1 – odpřahovací protein vnitřní membrány mitochondrií", "enzym štěpící tuk", "hormon štítné žlázy", "receptor pro noradrenalin"], "Protonový kanál mimo ATP-syntázu."],
    ["Který hormon/neurotransmiter spouští netřesovou termogenezi?", ["noradrenalin přes β₃", "inzulin", "kortizol", "glukagon"], "Sympatikus."],
    ["Proč je hnědý tuk hnědý?", ["hodně mitochondrií s cytochromy", "obsahuje melanin", "obsahuje karoteny", "obsahuje bilirubin"], "Hem cytochromů."],
    ["Které mládě nemá funkční hnědý tuk?", ["sele", "jehně", "tele", "štěně"], "Citlivé na podchlazení."],
    ["Význam hnědého tuku u hibernantů:", ["rychlé zahřátí při probouzení", "zásoba glukózy", "tvorba ketolátek pro mozek", "zásoba vody"], "Z ~5 °C na 37 °C."]
  ],
  exam: R`<ol><li><b>Princip:</b> chlad → sympatikus → noradrenalin (β₃) → cAMP → PKA → lipolýza → MK → β-oxidace → dýchací řetězec → H⁺ zpět přes <b>UCP1</b> (odpřažení) → teplo místo ATP.</li>
<li><b>Hnědý tuk:</b> multilokulární, hodně mitochondrií, UCP1, bohatá inervace; mezi lopatkami, kolem ledvin.</li>
<li><b>Význam:</b> novorozenci (ne selata), hibernace (probouzení), adaptace na chlad; T3.</li>
<li>Srovnání s bílým tukem; třesová termogeneze.</li></ol>`,
  cards: [
    ["UCP1 (termogenin)", R`Vnitřní membrána mitochondrií hnědého tuku; H⁺ zpět mimo ATP-syntázu → teplo.`, 0],
    ["Hnědý × bílý tuk", R`Hnědý: mnoho kapének, mitochondrie, UCP1, teplo. Bílý: 1 kapka, zásoba, leptin.`, 1]
  ]
});

BQ(2, {
  n: 98, kind: "Tuková tkáň", t: "Lipogeneze, lipolýza a esterifikace v tukové tkáni",
  task: "Lipogeneze, lipolýza a esterifikace v depotní tukové tkáni – metabolické dráhy a význam.",
  idea: R`Bílá tuková tkáň je „spořitelna“: po jídle (<b>inzulin</b>) přijímá MK z lipoproteinů (LPL) a <b>esterifikuje</b> je na TAG s glycerol-3-P z glukózy; nalačno a ve stresu (<b>adrenalin, glukagon</b>) <b>lipolýzou</b> uvolní MK a glycerol. U přežvýkavců je tuková tkáň i hlavní místo <b>lipogeneze</b> (z acetátu).`,
  learn: [
    ["Lipogeneze a esterifikace (po jídle)", R`<ul><li><b>Příjem MK:</b> <b>lipoproteinová lipáza</b> (inzulin ji zvyšuje) štěpí TAG chylomikronů a VLDL → MK do adipocytu.</li>
<li><b>Lipogeneze de novo:</b> z glukózy (monogastři; u lidí a psů hlavně játra) nebo z <b>acetátu</b> (přežvýkavci – tuková tkáň je hlavní místo lipogeneze). Acetyl-CoA → ACC → malonyl-CoA → syntáza MK (NADPH z pentózového cyklu, u přežvýkavců z isocitrát-DH).</li>
<li><b>Esterifikace:</b> adipocyt <b>nemá glycerolkinázu</b> → glycerol-3-P dělá z <b>glukózy</b> (DHAP; glycerol-3-P-dehydrogenáza) nebo glyceroneogenezí; glycerol-3-P + 3 acyl-CoA → kyselina fosfatidová → DAG → <b>TAG</b>.</li>
<li>Inzulin: GLUT4 (glukóza na glycerol-3-P), LPL ↑, ACC ↑, HSL ↓.</li></ul>`],
    ["Lipolýza (hlad, stres)", R`${KR.chain([["adrenalin, noradrenalin (β), glukagon, ACTH, GH", "Gs → cAMP → PKA"], ["fosforylace HSL a perilipinu", "", 0], ["TAG → DAG", "ATGL (adipocytová TAG-lipáza)"], ["DAG → MAG", "hormonsenzitivní lipáza (HSL)", 0], ["MAG → glycerol + MK", "MAG-lipáza", 1]], "Lipolýza v adipocytu")}
<ul><li><b>MK</b> → krev na <b>albuminu</b> (NEFA) → sval, srdce, játra (β-oxidace, ketogeneze, TAG).</li>
<li><b>Glycerol</b> → játra (glycerolkináza) → glukoneogeneze.</li>
<li><b>Brzdí:</b> inzulin (fosfodiesteráza ↓ cAMP), α₂-adrenergní receptory.</li>
<li>Část MK se v adipocytu hned znovu esterifikuje (<b>TAG–MK cyklus</b>).</li></ul>
<p><b>Význam:</b> zásoba energie (9 kcal/g), tepelná izolace, mechanická ochrana; <b>endokrinní orgán</b> (leptin, adiponektin, rezistin). <b>Praxe:</b> nadměrná lipolýza → ketóza, lipomobilizační syndrom dojnic, lipidóza koček, hyperlipémie poníků; vysoké NEFA = negativní energetická bilance.</p>`]
  ],
  quiz: [
    ["Proč adipocyt potřebuje glukózu pro esterifikaci?", ["nemá glycerolkinázu, glycerol-3-P dělá z DHAP", "glukóza je substrát LPL", "glukóza tvoří MK vždy", "aby vznikl acetát"], "Proto inzulin a GLUT4."],
    ["Hlavní substrát lipogeneze v tukové tkáni přežvýkavců:", ["acetát", "glukóza", "propionát", "laktát"], "Glukózu šetří."],
    ["Co aktivuje hormonsenzitivní lipázu?", ["fosforylace přes cAMP a PKA (adrenalin, glukagon)", "inzulin", "glukóza", "defosforylace"], "Inzulin ji vypíná."],
    ["Kam jde glycerol z lipolýzy?", ["do jater na glukoneogenezi", "zpět do adipocytu", "do svalu na β-oxidaci", "do ledvin na vylučování"], "Glycerolkináza v játrech."],
    ["Jak se MK z lipolýzy přenášejí krví?", ["na albuminu", "v chylomikronech", "volně rozpuštěné", "na transferinu"], "NEFA."]
  ],
  exam: R`<ol><li><b>Lipogeneze:</b> z glukózy (monogastři) / acetátu (přežvýkavci); ACC, syntáza MK, NADPH.</li>
<li><b>Esterifikace:</b> MK z LPL (chylomikrony, VLDL); glycerol-3-P z glukózy (DHAP; adipocyt nemá glycerolkinázu) → TAG; inzulin (GLUT4, LPL).</li>
<li><b>Lipolýza:</b> adrenalin, glukagon → cAMP → PKA → ATGL, HSL, MAG-lipáza → glycerol + 3 MK; inzulin brzdí.</li>
<li><b>Osud:</b> MK (albumin) → tkáně, játra; glycerol → glukoneogeneze.</li>
<li><b>Význam:</b> zásoba, izolace, hormony (leptin); ketóza, lipomobilizace, NEFA.</li></ol>`,
  cards: [
    ["Lipolýza – enzymy a hormony", R`ATGL → HSL → MAG-lipáza; zapíná adrenalin, glukagon (cAMP, PKA); vypíná inzulin.`, 1],
    ["Esterifikace v adipocytu", R`Glycerol-3-P z glukózy (bez glycerolkinázy) + 3 acyl-CoA → TAG.`, 0]
  ]
});

BQ(2, {
  n: 99, kind: "Tuková tkáň", t: "Metabolismus glukózy v tukové tkáni",
  task: "Metabolismus glukosy a jejích intermediátů v tukové tkáni (podrobně rozeberte).",
  idea: R`Adipocyt bere glukózu přes <b>GLUT4</b> (inzulin) a používá ji jako stavebnici: <b>glycerol-3-P</b> (kostra TAG), <b>acetyl-CoA</b> pro MK (u monogastrů), <b>NADPH</b> z pentózového cyklu pro syntézu MK, a trochu na energii. Bez inzulinu glukózu nepřijme a TAG nedrží.`,
  learn: [
    ["Kam jde glukóza v adipocytu", R`${KR.chain([["glukóza (GLUT4 + inzulin)", "hexokináza"], ["glukóza-6-P", "→ pentózový cyklus → NADPH (syntéza MK)", 0], ["glykolýza → DHAP", "glycerol-3-P-dehydrogenáza → GLYCEROL-3-P (kostra TAG)", 0], ["pyruvát → acetyl-CoA (mitochondrie)", "citrát → cytosol → ATP-citrátlyáza"], ["acetyl-CoA → malonyl-CoA → MK", "+ glycerol-3-P → TAG", 1]], "Osud glukózy v tukové tkáni")}
<ul><li>Část glukózy → <b>laktát</b> (adipocyty uvolňují laktát) a trochu glykogenu.</li>
<li><b>Jablečný enzym</b> (malát → pyruvát) dodává další NADPH.</li>
<li><b>Glyceroneogeneze</b> (PEP-karboxykináza) – glycerol-3-P z pyruvátu/laktátu, když je glukózy málo (hladovění) → část MK se znovu esterifikuje a nejde do krve.</li></ul>`],
    ["Regulace a druhové rozdíly", R`<ul><li><b>Inzulin:</b> GLUT4 do membrány, ↑ glykolýza, PDH, ACC, LPL, syntéza TAG; ↓ HSL.</li>
<li><b>Glukagon, adrenalin:</b> ↓ příjem glukózy, ↑ lipolýza.</li>
<li><b>Přežvýkavci:</b> glukózu šetří – MK staví z <b>acetátu</b> (málo ATP-citrátlyázy); glukózu používají hlavně na <b>glycerol-3-P a NADPH</b>.</li>
<li><b>Inzulinová rezistence</b> tukové tkáně (obezita, kočky, koně s EMS) → hyperglykémie, víc volných MK v krvi.</li>
<li>Tuková tkáň vyrábí <b>leptin</b> (sytost) a adiponektin (citlivost na inzulin).</li></ul>`]
  ],
  quiz: [
    ["Jak glukóza vstupuje do adipocytu?", ["GLUT4 po inzulinu", "GLUT2", "SGLT1", "GLUT1 nezávisle"], "Inzulin-dependentní."],
    ["Hlavní význam glukózy pro esterifikaci je tvorba:", ["glycerol-3-fosfátu", "kyseliny močové", "ketolátek", "glykogenu"], "Adipocyt nemá glycerolkinázu."],
    ["NADPH pro syntézu MK v adipocytu pochází z:", ["pentózového cyklu a jablečného enzymu", "β-oxidace", "Krebsova cyklu", "glykolýzy"], "U přežvýkavců i isocitrát-DH."],
    ["Glyceroneogeneze je:", ["tvorba glycerol-3-P z pyruvátu/laktátu přes PEPCK", "rozklad glycerolu", "syntéza glycerolu z MK", "glykolýza v tuku"], "Při hladu."],
    ["Přežvýkavci staví MK v tuku hlavně z:", ["acetátu", "glukózy", "propionátu", "laktátu"], "Glukózu šetří."]
  ],
  exam: R`<ol><li><b>Vstup:</b> GLUT4, inzulin.</li>
<li><b>Osud:</b> G6P → pentózový cyklus (NADPH); glykolýza → DHAP → glycerol-3-P (kostra TAG); pyruvát → acetyl-CoA → citrát → cytosol → MK; laktát; malý glykogen; jablečný enzym (NADPH).</li>
<li><b>Glyceroneogeneze:</b> PEPCK, reesterifikace při hladu.</li>
<li><b>Regulace:</b> inzulin + (GLUT4, ACC, LPL), glukagon/adrenalin −.</li>
<li><b>Druhy:</b> přežvýkavci – acetát pro MK, glukóza pro glycerol-3-P a NADPH; inzulinová rezistence.</li></ol>`,
  cards: [
    ["Glukóza v adipocytu – k čemu", R`Glycerol-3-P (kostra TAG), NADPH (pentózový cyklus), acetyl-CoA pro MK (monogastři), laktát.`, 0]
  ]
});

})();
